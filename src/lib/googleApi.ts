import { Criterion, Evidence } from '../types';

export interface SpreadsheetInfo {
  id: string;
  url: string;
}

/**
 * Find or create our Google Sheet named "Quản lý Chất lượng Bệnh viện - Dữ liệu"
 */
export async function getOrCreateSpreadsheet(accessToken: string, initialCriteria: Criterion[]): Promise<SpreadsheetInfo> {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  };

  // 1. Search for the spreadsheet in Drive
  const searchUrl = `https://www.googleapis.com/drive/v3/files?q=name='Quản lý Chất lượng Bệnh viện - Dữ liệu' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false&fields=files(id,name,webViewLink)`;
  const searchRes = await fetch(searchUrl, { headers });
  
  if (!searchRes.ok) {
    const errText = await searchRes.text();
    throw new Error(`Failed to search Drive: ${errText}`);
  }

  const searchData = await searchRes.json();
  if (searchData.files && searchData.files.length > 0) {
    const file = searchData.files[0];
    return {
      id: file.id,
      url: file.webViewLink || `https://docs.google.com/spreadsheets/d/${file.id}`,
    };
  }

  // 2. If not found, create a new spreadsheet
  const createUrl = 'https://www.googleapis.com/drive/v3/files';
  const createRes = await fetch(createUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: 'Quản lý Chất lượng Bệnh viện - Dữ liệu',
      mimeType: 'application/vnd.google-apps.spreadsheet',
    }),
  });

  if (!createRes.ok) {
    const errText = await createRes.text();
    throw new Error(`Failed to create Spreadsheet in Drive: ${errText}`);
  }

  const newSheet = await createRes.json();
  const spreadsheetId = newSheet.id;

  // 3. Set up sheet tabs and headers
  // By default, Google spreadsheets have one tab named "Sheet1" or similar.
  // We will rename the first sheet to "TieuChi" and create another one named "MinhChung".
  const metaUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}`;
  const metaRes = await fetch(metaUrl, { headers });
  const metaData = await metaRes.json();
  const firstSheetId = metaData.sheets?.[0]?.properties?.sheetId || 0;
  const firstSheetTitle = metaData.sheets?.[0]?.properties?.title || 'Sheet1';

  // Batch update to rename and add
  const batchUpdateUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`;
  const batchUpdateRes = await fetch(batchUpdateUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      requests: [
        {
          updateSheetProperties: {
            properties: {
              sheetId: firstSheetId,
              title: 'TieuChi',
            },
            fields: 'title',
          },
        },
        {
          addSheet: {
            properties: {
              title: 'MinhChung',
            },
          },
        },
      ],
    }),
  });

  if (!batchUpdateRes.ok) {
    console.error('Failed batch update tabs, continuing with what we have');
  }

  // 4. Populate Headers and initial criteria values
  await saveCriteriaToSheets(accessToken, spreadsheetId, initialCriteria);

  return {
    id: spreadsheetId,
    url: `https://docs.google.com/spreadsheets/d/${spreadsheetId}`,
  };
}

/**
 * Save all criteria and evidence data to the spreadsheet
 */
export async function saveCriteriaToSheets(accessToken: string, spreadsheetId: string, criteria: Criterion[]) {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  };

  // Convert criteria to row format
  // Headers: ID, Section, SectionName, Code, Name, Description, Department, TargetLevel, CurrentLevel, Status, Deadline, Evaluator, ImprovementPlan
  const criteriaHeader = [
    'ID', 'Section', 'SectionName', 'Code', 'Name', 'Description', 'Department', 'TargetLevel', 'CurrentLevel', 'Status', 'Deadline', 'Evaluator', 'ImprovementPlan'
  ];
  const criteriaRows = [criteriaHeader];

  // Convert evidence to row format
  // Headers: CriterionID, ID, Name, Description, Type, URL, Date, Uploader
  const evidenceHeader = [
    'CriterionID', 'ID', 'Name', 'Description', 'Type', 'URL', 'Date', 'Uploader'
  ];
  const evidenceRows = [evidenceHeader];

  criteria.forEach(c => {
    criteriaRows.push([
      c.id,
      c.section,
      c.sectionName,
      c.code,
      c.name,
      c.description,
      c.department,
      c.targetLevel.toString(),
      c.currentLevel.toString(),
      c.status,
      c.deadline,
      c.evaluator,
      c.improvementPlan
    ]);

    c.evidence.forEach(ev => {
      evidenceRows.push([
        c.id,
        ev.id,
        ev.name,
        ev.description,
        ev.type,
        ev.url,
        ev.date,
        ev.uploader
      ]);
    });
  });

  // Clear existing and write to "TieuChi"
  // Let's do a batch update value to clear first, then write
  const writeTieuChiUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/TieuChi!A1:M100?valueInputOption=USER_ENTERED`;
  await fetch(writeTieuChiUrl, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      range: 'TieuChi!A1:M100',
      majorDimension: 'ROWS',
      values: criteriaRows,
    }),
  });

  // Write to "MinChung"
  const writeMinhChungUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/MinhChung!A1:H1000?valueInputOption=USER_ENTERED`;
  await fetch(writeMinhChungUrl, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      range: 'MinhChung!A1:H1000',
      majorDimension: 'ROWS',
      values: evidenceRows,
    }),
  });
}

/**
 * Load all criteria and evidence data from the spreadsheet
 */
export async function loadCriteriaFromSheets(accessToken: string, spreadsheetId: string): Promise<Criterion[]> {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
  };

  // Fetch TieuChi
  const resTieuChi = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/TieuChi!A2:M200`, { headers });
  if (!resTieuChi.ok) {
    throw new Error('Failed to load criteria sheet values');
  }
  const dataTieuChi = await resTieuChi.json();
  const rowsTieuChi = dataTieuChi.values || [];

  // Fetch MinhChung
  const resMinhChung = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/MinhChung!A2:H2000`, { headers });
  const dataMinhChung = resMinhChung.ok ? await resMinhChung.json() : { values: [] };
  const rowsMinhChung = dataMinhChung.values || [];

  // Group evidence by CriterionID
  const evidenceMap: { [criterionId: string]: Evidence[] } = {};
  rowsMinhChung.forEach((row: string[]) => {
    if (row.length < 8) return;
    const [criterionId, id, name, description, type, url, date, uploader] = row;
    if (!evidenceMap[criterionId]) {
      evidenceMap[criterionId] = [];
    }
    evidenceMap[criterionId].push({
      id,
      name,
      description,
      type: type as 'image' | 'document',
      url,
      date,
      uploader,
    });
  });

  // Rebuild Criterion objects
  const criteria: Criterion[] = [];
  rowsTieuChi.forEach((row: string[]) => {
    if (row.length < 11) return;
    const [
      id, section, sectionName, code, name, description, department,
      targetLevelStr, currentLevelStr, status, deadline, evaluator = '', improvementPlan = ''
    ] = row;

    criteria.push({
      id,
      section: section as 'A' | 'B' | 'C' | 'D' | 'E',
      sectionName,
      code,
      name,
      description,
      department,
      targetLevel: parseInt(targetLevelStr) || 1,
      currentLevel: parseInt(currentLevelStr) || 1,
      status: status as any,
      deadline,
      evaluator,
      improvementPlan,
      evidence: evidenceMap[id] || [],
    });
  });

  return criteria;
}
