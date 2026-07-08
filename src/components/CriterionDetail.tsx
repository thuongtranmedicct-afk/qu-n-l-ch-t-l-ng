import React, { useState, useRef } from 'react';
import { Criterion, Evidence, CriterionStatus, UserRole, SubItem } from '../types';
import { 
  X, Calendar, User, FileText, CheckCircle2, ChevronRight, UploadCloud, 
  Image, FileCode, Check, AlertCircle, Info, ShieldAlert, TrendingUp,
  FileUp, RefreshCw
} from 'lucide-react';
import { DEPARTMENTS } from '../data';
import { parseExcelFile, parseWordFile, mapRowsToSubItems, extractEvidenceFromRows } from '../utils/importParser';

interface CriterionDetailProps {
  criterion: Criterion;
  userRole: UserRole;
  userDepartment: string;
  onClose: () => void;
  onUpdateCriterion: (updated: Criterion) => void;
}

// MoH Level calculation rules
function calculateMoHScore(items: SubItem[]): number {
  // Check Mức 1 (level 1): if any level 1 violation is "Có" (item isMet = false), return 1
  const level1Violations = items.filter(item => item.level === 1 && !item.isMet);
  if (level1Violations.length > 0) return 1;

  // To reach Mức 2: must meet all Mức 2 items
  const level2Items = items.filter(item => item.level === 2);
  const level2AllMet = level2Items.length > 0 && level2Items.every(item => item.isMet);
  if (!level2AllMet) return 1;

  // To reach Mức 3: must meet all Mức 2 AND all Mức 3 items
  const level3Items = items.filter(item => item.level === 3);
  const level3AllMet = level3Items.length > 0 && level3Items.every(item => item.isMet);
  if (!level3AllMet) return 2;

  // To reach Mức 4: must meet all Mức 3 AND all Mức 4 items
  const level4Items = items.filter(item => item.level === 4);
  const level4AllMet = level4Items.length > 0 && level4Items.every(item => item.isMet);
  if (!level4AllMet) return 3;

  // To reach Mức 5: must meet all Mức 4 AND all Mức 5 items
  const level5Items = items.filter(item => item.level === 5);
  const level5AllMet = level5Items.length > 0 && level5Items.every(item => item.isMet);
  if (!level5AllMet) return 4;

  return 5;
}

// Generate sub-items for 83 Ministry of Health criteria
function generateSubItemsForCriterion(criterion: Criterion): SubItem[] {
  const code = criterion.code;
  const name = criterion.name;
  const items: SubItem[] = [];

  if (code === 'A1.1') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Thiếu biển hiệu bệnh viện hoặc biển hiệu bị mất chữ, mất nét, méo, xệ.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Chưa có bàn/quầy và nhân viên đón tiếp, hướng dẫn người bệnh.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Giá tiền trông xe ghi không rõ ràng hoặc có dấu hiệu tẩy xóa, thay đổi liên tục.', level: 1, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Giá tiền trông xe thu cao hơn các quy định hiện hành.', level: 1, isMet: true },
      
      { id: `${code}-5`, code: '5', content: 'Biển hiệu bệnh viện tại cổng chính và cổng đón người bệnh đầy đủ, rõ ràng, không bị mất chữ hoặc mất nét, méo, xệ.', level: 2, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Trong phạm vi từ 50 - 500m có biển báo bệnh viện tại trục đường chính hướng đến cổng chính (cổng số 1).', level: 2, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Trước các lối rẽ từ đường chính vào đường nhỏ có biển báo bệnh viện (nếu bệnh viện không nằm ở đường lớn).', level: 2, isMet: true },
      { id: `${code}-8`, code: '8', content: 'Cổng bệnh viện được đánh số rõ ràng (Cổng số 1, Cổng số 2...) thống nhất và khoa học.', level: 2, isMet: true },
      { id: `${code}-9`, code: '9', content: 'Có bàn hoặc quầy đón tiếp, hướng dẫn người bệnh đặt ở vị trí dễ tiếp cận.', level: 2, isMet: true },
      { id: `${code}-10`, code: '10', content: 'Bàn tiếp đón có nhân viên y tế trực thường xuyên trong giờ hành chính để chỉ dẫn.', level: 2, isMet: true },

      { id: `${code}-11`, code: '11', content: 'Địa điểm trông giữ xe máy, xe đạp trong khuôn viên có ranh giới phân khu riêng bằng hàng rào, dây chắn.', level: 3, isMet: true },
      { id: `${code}-12`, code: '12', content: 'Sơ đồ bệnh viện cụ thể, chú thích rõ ràng dễ quan sát ở cổng chính và khoa khám bệnh ở khoảng cách 3m.', level: 3, isMet: true },
      { id: `${code}-13`, code: '13', content: 'Các tòa nhà được đánh dấu theo ký tự hoa (A, B, C...) hoặc số (1, 2, 3...) rõ ràng.', level: 3, isMet: true },
      { id: `${code}-14`, code: '14', content: 'Trước lối vào mỗi khoa/phòng có biển tên khoa rõ ràng và sơ đồ vị trí phòng trong khoa.', level: 3, isMet: true },

      { id: `${code}-15`, code: '15', content: 'Ô tô, xe máy, xe đạp được đỗ đúng nơi quy định, có biển báo giá gửi xe công khai, không tẩy xóa.', level: 4, isMet: false },
      { id: `${code}-16`, code: '16', content: 'Cầu thang bộ và thang máy (nếu có) được đánh số rõ ràng theo trình tự nhất quán.', level: 4, isMet: false },
      { id: `${code}-17`, code: '17', content: 'Khoa khám bệnh có vạch màu hoặc dấu hiệu chỉ dẫn dán hoặc sơn dưới sàn nhà hướng dẫn đến phòng xét nghiệm, chụp X-quang, viện phí.', level: 4, isMet: false },

      { id: `${code}-18`, code: '18', content: 'Có đầy đủ sơ đồ bệnh viện tại các điểm giao cắt chính; có dấu chỉ vị trí "Bạn đang ở đây".', level: 5, isMet: false },
      { id: `${code}-19`, code: '19', content: 'Biển tên khoa/phòng được viết bằng tối thiểu hai thứ tiếng Việt và tiếng Anh trên toàn bộ bệnh viện.', level: 5, isMet: false },
      { id: `${code}-20`, code: '20', content: 'Áp dụng thẻ điện tử và máy tính giá tiền tự động trông xe, hoặc trông giữ xe hoàn toàn miễn phí cho bệnh nhân.', level: 5, isMet: false }
    );
  } else if (code === 'A1.2') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Không có phòng hoặc sảnh chờ cho người bệnh và người nhà tại khu khám bệnh.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Ghế hỏng hoặc thiếu ghế nghiêm trọng tại phòng/sảnh chờ khu khám bệnh.', level: 1, isMet: true },
      
      { id: `${code}-3`, code: '3', content: 'Có phòng hoặc sảnh chờ thoáng mát, sạch sẽ cho người bệnh và người nhà người bệnh.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Mái nhà khu chờ bảo đảm cách nhiệt tốt, mái tôn có từ 2 lớp trở lên để chống nóng.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Sẵn có ít nhất một cáng hoặc giường di động có bánh xe tại khu vực tiếp đón để vận chuyển.', level: 2, isMet: true },

      { id: `${code}-6`, code: '6', content: 'Phòng chờ bảo đảm thoáng mát vào mùa hè, kín gió và ấm áp vào mùa đông.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Phòng chờ có đủ ghế ngồi cho tối thiểu 10% lượt khám trung bình trong một ngày của bệnh viện.', level: 3, isMet: true },
      { id: `${code}-8`, code: '8', content: 'Có ti-vi hoạt động tốt phục vụ người bệnh xem giải trí tại phòng chờ.', level: 3, isMet: true },
      { id: `${code}-9`, code: '9', content: 'Người bệnh nặng được vận chuyển bằng cáng/xe lăn chuyên dụng và có nhân viên y tế đưa đi làm cận lâm sàng.', level: 3, isMet: true },

      { id: `${code}-10`, code: '10', content: 'Có tiến hành khảo sát và mua sắm bổ sung, sửa chữa ghế chờ định kỳ hàng năm.', level: 4, isMet: false },
      { id: `${code}-11`, code: '11', content: 'Phòng chờ sảnh khám có đủ ghế ngồi cho tối thiểu 20% lượt khám trung bình hàng ngày.', level: 4, isMet: false },
      { id: `${code}-12`, code: '12', content: 'Toàn bộ lối đi liên thông giữa các khối nhà trong bệnh viện có mái hiên che mưa, che nắng.', level: 4, isMet: false },

      { id: `${code}-13`, code: '13', content: 'Phòng chờ khu khám bệnh có điều hòa hoạt động thường xuyên, giữ nhiệt độ 22 - 28 độ C.', level: 5, isMet: false },
      { id: `${code}-14`, code: '14', content: 'Toàn bộ lối đi liên thông không gồ ghề, có đường dốc thoải và tay vịn cho xe lăn di chuyển an toàn.', level: 5, isMet: false }
    );
  } else if (code === 'A1.3') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Không tiến hành đánh giá thực trạng, phân tích các điểm hạn chế trong công tác khám bệnh.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Quy trình khám bệnh lộn xộn, rườm rà gây bức xúc, không cải tiến.', level: 1, isMet: true },

      { id: `${code}-3`, code: '3', content: 'Có đánh giá thực trạng, phân tích những điểm còn hạn chế trong công tác khám bệnh.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Có bản kế hoạch nâng cao chất lượng phục vụ tại khoa khám bệnh dựa trên đánh giá thực trạng.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Có sơ đồ chỉ dẫn các quy trình khám, chữa bệnh rõ ràng và dễ hiểu tại phòng khám.', level: 2, isMet: true },

      { id: `${code}-6`, code: '6', content: 'Có niêm yết giờ khám, lịch làm việc của các buồng khám và cận lâm sàng rõ ràng.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Có máy photocopy hoặc scan phục vụ người bệnh miễn phí đặt tại sảnh đăng ký khám.', level: 3, isMet: true },
      { id: `${code}-8`, code: '8', content: 'Có phương án bố trí nhân sự và phòng khám dự phòng tăng cường trong giờ cao điểm.', level: 3, isMet: true },
      { id: `${code}-9`, code: '9', content: 'Người bệnh có thẻ bảo hiểm y tế chi trả 100% không phải tạm ứng tiền khi đăng ký khám.', level: 3, isMet: true },

      { id: `${code}-10`, code: '10', content: 'Có đánh giá định kỳ (ít nhất 6 tháng/lần) thời gian chờ đợi của người bệnh và tìm giải pháp rút ngắn.', level: 4, isMet: false },
      { id: `${code}-11`, code: '11', content: 'Công khai cam kết thời gian chờ theo từng phân đoạn trong quy trình khám bệnh.', level: 4, isMet: false },
      { id: `${code}-12`, code: '12', content: 'Có phương án bố trí thêm quầy thanh toán viện phí, quầy phát thuốc bảo hiểm y tế trong giờ cao điểm.', level: 4, isMet: false },

      { id: `${code}-13`, code: '13', content: 'Bệnh viện áp dụng hệ thống công nghệ thông tin tự động tính toán thời gian trung bình một lượt khám bệnh theo ngày.', level: 5, isMet: false },
      { id: `${code}-14`, code: '14', content: 'Có biểu đồ theo dõi trực quan về thời gian chờ đợi khám được in và công khai tại khu khám bệnh.', level: 5, isMet: false },
      { id: `${code}-15`, code: '15', content: 'Kết quả đo lường thực tế thời gian chờ khám không vượt quá cam kết đã công bố của bệnh viện.', level: 5, isMet: false }
    );
  } else if (code === 'A1.4') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Phát hiện có người bệnh cấp cứu nhưng không được cấp cứu kịp thời gây tai biến nặng hoặc tử vong.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Bệnh viện không có giường cấp cứu hoặc giường cấp cứu không sẵn sàng tiếp nhận.', level: 1, isMet: true },

      { id: `${code}-3`, code: '3', content: 'Có quy định rõ ràng về thứ tự ưu tiên khám và xử trí cấp cứu cho bệnh nhân nặng.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Có quy định khẩn cấp: cứu chữa trước, đóng viện phí sau, hỗ trợ bệnh nhân không có người nhà.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Có đầy đủ danh mục thuốc cấp cứu và trang thiết bị cấp cứu thiết yếu theo quy định Bộ Y tế.', level: 2, isMet: true },

      { id: `${code}-6`, code: '6', content: 'Bảo đảm đầy đủ cơ số thuốc cấp cứu tủ trực, các bình oxy, máy hút đờm luôn hoạt động tốt.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Bảo đảm nhân viên y tế, bác sĩ trực cấp cứu thường trực liên tục 24/24 giờ.', level: 3, isMet: true },
      { id: `${code}-8`, code: '8', content: 'Có quy định và triển khai hội chẩn nhanh các ca bệnh nặng cấp cứu tại khoa.', level: 3, isMet: true },

      { id: `${code}-9`, code: '9', content: 'Trang bị máy theo dõi liên tục (monitor) và máy thở hoạt động tốt cho bệnh nhân cấp cứu nặng.', level: 4, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Có hệ thống cung cấp ô-xy hóa lỏng trung tâm và khí nén dẫn trực tiếp đến đầu giường cấp cứu.', level: 4, isMet: false },

      { id: `${code}-11`, code: '11', content: 'Xây dựng quy trình và triển khai thực hành quy trình "Báo động đỏ nội viện" huy động lực lượng nhanh chóng.', level: 5, isMet: false },
      { id: `${code}-12`, code: '12', content: 'Xây dựng và tham gia mạng lưới "Báo động đỏ liên viện" phối hợp hỗ trợ kỹ thuật từ bệnh viện tuyến trên.', level: 5, isMet: false }
    );
  } else if (code === 'A2.1') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Phát hiện có tình trạng người bệnh phải nằm ghép từ 3 người trở lên trên 1 giường bệnh.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Buồng bệnh bảo đảm không bị dột, nát; tường buồng bệnh không bong tróc sơn, ẩm mốc.', level: 2, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Người bệnh nặng ở khoa Hồi sức tích cực, hậu phẫu phẫu thuật lớn được nằm riêng một người một giường.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Không có tình trạng nằm ghép 2 người một giường quá 24 giờ kể từ khi nhập viện.', level: 3, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Có buồng bệnh hoặc khu vực giường bệnh bố trí nam và nữ riêng biệt rõ ràng.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: '100% người bệnh nội trú được nằm một người một giường theo đúng quy chuẩn giường bệnh y tế.', level: 4, isMet: false },
      { id: `${code}-7`, code: '7', content: 'Giường bệnh thế hệ mới trang bị hệ thống nâng hạ tự động, bánh xe khóa an toàn và thanh chắn hai bên tránh trượt ngã.', level: 5, isMet: false }
    );
  } else if (code === 'A2.2') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Buồng vệ sinh đọng nước, rác bẩn bừa bãi, bốc mùi hôi thối, khó chịu.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Có tầng nhà lâm sàng hoặc khoa điều trị nội trú không có buồng vệ sinh cho người bệnh.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Mỗi khoa lâm sàng có ít nhất 1 khu vệ sinh hoạt động tốt, tỷ lệ ít nhất 1 buồng cho 30 giường bệnh.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Có buồng vệ sinh riêng biệt cho nam và nữ rõ ràng, sạch sẽ, không đọng nước.', level: 3, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Có bồn rửa tay, xà phòng rửa tay, buồng vệ sinh có đủ ánh sáng và quạt thông gió.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Khu vệ sinh khô ráo, có quạt hút mùi chuyên dụng và có ghi nhật ký vệ sinh hàng giờ.', level: 4, isMet: false },
      { id: `${code}-7`, code: '7', content: 'Tỷ lệ buồng vệ sinh đạt chuẩn 1 buồng cho 12 đến 29 giường bệnh.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Mỗi buồng bệnh nội trú đều có buồng vệ sinh khép kín riêng đạt tỷ lệ dưới 6 giường/buồng vệ sinh.', level: 5, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Trang bị vòi nước cảm ứng tự động mở/đóng nước và hệ thống nước nóng lạnh đầy đủ.', level: 5, isMet: false }
    );
  } else if (code === 'B1.1') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Không có bản kế hoạch phát triển nguồn nhân lực tổng thể và hàng năm của bệnh viện.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Có bản kế hoạch phát triển nhân lực tổng thể 5 năm được Giám đốc phê duyệt.', level: 2, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Kế hoạch phát triển nhân lực có mục tiêu, lộ trình triển khai, dự toán kinh phí cụ thể.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Các mục tiêu tuyển dụng, đào tạo có chỉ số định lượng cụ thể theo từng năm.', level: 3, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Có chính sách ưu đãi, thu hút bác sĩ trình độ cao về làm việc.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Thực hiện đánh giá việc thực hiện kế hoạch hàng năm, đề xuất điều chỉnh phù hợp thực tế.', level: 4, isMet: false },
      { id: `${code}-7`, code: '7', content: 'Bệnh viện hoàn thành đạt trên 90% chỉ số kế hoạch tuyển dụng và đào tạo đề ra.', level: 5, isMet: false }
    );
  } else if (code === 'C4.1') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Bệnh viện không có tổ/khoa Kiểm soát nhiễm khuẩn (KSNK).', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Không có nhân sự chuyên trách về công tác kiểm soát nhiễm khuẩn.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Đã thành lập khoa/tổ KSNK và Hội đồng KSNK bệnh viện.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Có mạng lưới KSNK liên khoa phòng hoạt động thường xuyên.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Có nhân sự chuyên trách KSNK được cấp chứng chỉ tập huấn chuyên môn.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Hội đồng KSNK họp định kỳ đánh giá công tác KSNK ít nhất 3 tháng một lần.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Khoa KSNK tuyển dụng đủ nhân lực theo đề án vị trí việc làm và quy mô bệnh viện.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Trưởng khoa KSNK có trình độ đại học chuyên ngành Y, Dược hoặc Sinh học trở lên.', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Trưởng khoa KSNK đạt trình độ sau đại học về KSNK hoặc y tế công cộng, có đề tài nghiên cứu xuất sắc được ứng dụng.', level: 5, isMet: false }
    );
  } else if (code === 'C9.4') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Phát hiện có tình trạng cấp phát và sử dụng thuốc sai đường dùng, sai tên thuốc cho người bệnh.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Đơn thuốc kê hai loại thuốc cùng hoạt chất hoặc kê trùng lặp nghiêm trọng.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Triển khai thực hiện nghiêm quy trình "5 đúng" khi cho người bệnh dùng thuốc.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Bảo đảm thực hiện đúng các quy chế kê đơn ngoại trú theo quy định.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Có danh mục thuốc LASA (nhìn giống nhau, đọc giống nhau) để phòng tránh nhầm lẫn.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Kế đơn thuốc phù hợp với chẩn đoán và diễn biến bệnh, không kê thực phẩm chức năng vào đơn thuốc.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Thực hiện chia liều, ra lẻ thuốc và đóng gói riêng biệt cho từng người bệnh hàng ngày.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Ứng dụng phần mềm tự động cảnh báo tương tác thuốc có hại tích hợp trực tiếp trên HIS khi kê đơn.', level: 5, isMet: false }
    );
  } else if (code === 'B2.2') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Không có khu vực nghỉ ngơi, phòng trực riêng biệt cho nhân viên y tế.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Không bảo đảm các chế độ về độc hại, trực đêm cho nhân viên theo quy định.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Có bố trí phòng trực, khu vực nghỉ ngơi cho nhân viên y tế tại các khoa lâm sàng.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Có đủ tủ đựng quần áo, đồ dùng cá nhân cho nhân viên y tế.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Cung cấp suất ăn trực bảo đảm dinh dưỡng, vệ sinh an toàn thực phẩm.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Có tổ chức khám sức khỏe định kỳ hàng năm cho toàn bộ nhân viên.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Có phòng tắm, phòng vệ sinh riêng, tiện nghi cho nhân viên trực tại khoa.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Tổ chức tiêm phòng miễn phí các bệnh truyền nhiễm nghề nghiệp (viêm gan B, cúm...).', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Bệnh viện có căng tin riêng hỗ trợ giá cho nhân viên y tế.', level: 5, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Có sân chơi thể thao, phòng tập thể dục, câu lạc bộ văn nghệ giúp giảm căng thẳng.', level: 5, isMet: false }
    );
  } else if (code === 'C1.1') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Bệnh viện không có Hội đồng Khoa học kỹ thuật và Hội đồng Thuốc và Điều trị.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Không có tài liệu, phác đồ hướng dẫn điều trị chuẩn được phê duyệt.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Thành lập Hội đồng Khoa học kỹ thuật, quy chế hoạt động rõ ràng.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Biên soạn và ban hành Hướng dẫn chẩn đoán và điều trị cho các bệnh lý thường gặp.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Các quy trình kỹ thuật chuyên môn, điều dưỡng được phê duyệt đầy đủ.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Tổ chức phổ biến, tập huấn phác đồ mới cho 100% bác sĩ, điều dưỡng liên quan.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Cập nhật định kỳ phác đồ điều trị theo hướng dẫn mới nhất của Bộ Y tế hàng năm.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Có giám sát và báo cáo định kỳ về việc tuân thủ phác đồ tại các khoa lâm sàng.', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Tích hợp phác đồ điều trị vào phần mềm quản lý bệnh viện (HIS) để cảnh báo sai lệch.', level: 5, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Triển khai nghiên cứu khoa học đánh giá hiệu quả của phác đồ, công bố quốc tế.', level: 5, isMet: false }
    );
  } else if (code === 'C2.3') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Không có khu vực tiệt khuẩn tập trung hoặc quy trình tiệt khuẩn không đúng.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Phát hiện có dụng cụ phẫu thuật, thủ thuật không được tiệt khuẩn đúng quy định.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Có quy trình rửa tay, vệ sinh tay ngoại khoa và tiệt khuẩn dụng cụ rõ ràng.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Có trang bị đầy đủ phương tiện, hóa chất rửa tay tại các khoa lâm sàng.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Tỷ lệ tuân thủ vệ sinh tay của nhân viên y tế đạt trên 60%.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Thực hiện giám sát, cấy vi sinh môi trường, không khí phòng mổ định kỳ.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Khoa KSNK thực hiện tiệt khuẩn tập trung 100% dụng cụ cho toàn bệnh viện.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Tỷ lệ tuân thủ vệ sinh tay của nhân viên y tế đạt trên 80%.', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Triển khai giám sát chủ động nhiễm khuẩn vết mổ và vi khuẩn đa kháng thuốc.', level: 5, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Không xảy ra các vụ dịch bệnh truyền nhiễm lây chéo nghiêm trọng trong bệnh viện.', level: 5, isMet: false }
    );
  } else if (code === 'C3.1') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Bệnh án thường xuyên ghi chép sơ sài, thiếu thông tin hành chính, chẩn đoán.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Thiếu chữ ký của bác sĩ điều trị, điều dưỡng trên hồ sơ bệnh án.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Bệnh án ghi chép đầy đủ các phần, đúng quy định, chữ viết rõ ràng, dễ đọc.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Chẩn đoán và chỉ định điều trị phù hợp với phác đồ đã ban hành.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Có tổ chức bình bệnh án cấp khoa định kỳ hàng tuần, cấp viện hàng tháng.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Lưu trữ hồ sơ bệnh án khoa học, dễ dàng trích lục, không để thất lạc.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Phòng Kế hoạch tổng hợp thực hiện kiểm tra ngẫu nhiên bệnh án hàng tuần, có phản hồi.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Bệnh án tóm tắt quá trình điều trị, tiên lượng chính xác, có dặn dò khi xuất viện chi tiết.', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Bệnh viện triển khai Bệnh án điện tử (EMR) thay thế hoàn toàn bệnh án giấy.', level: 5, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Kết nối liên thông dữ liệu bệnh án điện tử với Cổng giám định BHYT và Hồ sơ sức khỏe.', level: 5, isMet: false }
    );
  } else if (code === 'D1.1') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Không có Hội đồng quản lý chất lượng và Phòng/Tổ quản lý chất lượng.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Chưa triển khai hoạt động đánh giá chất lượng bệnh viện nội bộ.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Thành lập Hội đồng Quản lý chất lượng, có quyết định của Giám đốc.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Có kế hoạch và đề án cải tiến chất lượng bệnh viện hàng năm.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Thiết lập mạng lưới Quản lý chất lượng tại tất cả các khoa, phòng.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Có báo cáo đánh giá kết quả thực hiện đề án cải tiến chất lượng 6 tháng/lần.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Mạng lưới QLCL sinh hoạt chuyên môn định kỳ hàng tháng, đề xuất sáng kiến.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Tổ chức đào tạo liên tục về quản lý chất lượng cho 100% mạng lưới.', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Bệnh viện đạt chứng nhận quản lý chất lượng theo tiêu chuẩn quốc tế (ISO, JCI...).', level: 5, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Công bố rộng rãi Báo cáo chất lượng bệnh viện hàng năm cho cộng đồng.', level: 5, isMet: false }
    );
  } else if (code === 'D2.4' || (code === 'D3.1' && criterion.name.includes("sự cố y khoa"))) {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Che giấu sự cố y khoa hoặc xử phạt nặng nhân viên báo cáo sự cố tự nguyện.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Không có hệ thống sổ sách hoặc phần mềm ghi nhận sự cố y khoa.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Xây dựng quy trình báo cáo sự cố y khoa tự nguyện, không chế tài (No Blame).', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Có biểu mẫu, sổ tay hướng dẫn phân loại sự cố y khoa (từ cấp độ 1 đến 9).', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Khuyến khích và thu nhận báo cáo sự cố từ các khoa lâm sàng và cận lâm sàng.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Tổ chức phân tích nguyên nhân gốc rễ (RCA) đối với các sự cố nghiêm trọng.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Phát hành bản tin an toàn người bệnh định kỳ, chia sẻ bài học rút kinh nghiệm.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Tỷ lệ báo cáo sự cố suýt xảy ra (near-miss) chiếm trên 50% tổng số báo cáo.', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Ứng dụng phần mềm quản lý sự cố y khoa trực tuyến, tích hợp phân tích tự động.', level: 5, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Không để xảy ra sự cố y khoa đặc biệt nghiêm trọng lặp lại do cùng nguyên nhân.', level: 5, isMet: false }
    );
  } else if ((code === 'D3.1' || code === 'D3.2') && criterion.name.includes("hài lòng")) {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Không tiếp nhận, không xử lý ý kiến đóng góp, khiếu nại của người bệnh.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Không tổ chức khảo sát sự hài lòng người bệnh và nhân viên y tế.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Có hòm thư góp ý, số điện thoại đường dây nóng trực 24/24h.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Tổ chức họp hội đồng người bệnh cấp khoa, cấp viện định kỳ để lắng nghe ý kiến.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Triển khai khảo sát sự hài lòng người bệnh nội trú, ngoại trú định kỳ (tối thiểu 6 tháng/lần).', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Khảo sát sự hài lòng nhân viên y tế hàng năm, phân tích nguyên nhân chưa hài lòng.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Lập kế hoạch khắc phục và cải tiến ngay các vấn đề người bệnh/nhân viên bức xúc nhất.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Tỷ lệ hài lòng chung của người bệnh đạt trên 85%, nhân viên đạt trên 80%.', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Triển khai hệ thống đánh giá hài lòng trực tuyến (tablet, kiosk, mã QR) thời gian thực.', level: 5, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Tỷ lệ hài lòng chung của người bệnh và nhân viên duy trì mức xuất sắc (>95%).', level: 5, isMet: false }
    );
  } else if (code === 'E1.1') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Xảy ra tai biến sản khoa nghiêm trọng do không tuân thủ quy trình chuyên môn.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Không có khu vực hoặc phương tiện cấp cứu sản khoa, hồi sức sơ sinh tại phòng sinh.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Có quy trình cấp cứu sản khoa (băng huyết, tiền sản giật...) và hồi sức sơ sinh.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Có phương tiện, thuốc cấp cứu sản khoa thiết yếu tại phòng sinh, phòng khám thai.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Nhân viên y tế được tập huấn về xử trí tai biến sản khoa và hồi sức sơ sinh định kỳ.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Thực hiện tư vấn, khám sàng lọc trước sinh và truyền thông nuôi con bằng sữa mẹ.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Bố trí khu vực chăm sóc sơ sinh non tháng, nhẹ cân biệt lập, đảm bảo vô khuẩn.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Có thực hành mô phỏng diễn tập cấp cứu sản khoa (drill) định kỳ hàng năm.', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Áp dụng hiệu quả các phương pháp giảm đau sản khoa (gây tê ngoài màng cứng...).', level: 5, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Tỷ lệ tai biến sản khoa, tử vong sơ sinh thấp hơn tỷ lệ chung của toàn quốc.', level: 5, isMet: false }
    );
  } else if (code === 'E2.1') {
    items.push(
      { id: `${code}-1`, code: '1', content: 'Không có phòng khám, khu vực điều trị nội trú dành riêng cho nhi khoa.', level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: 'Không tính liều thuốc cho trẻ em theo cân nặng hoặc diện tích cơ thể.', level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: 'Có quy trình khám chữa bệnh, cấp cứu, hồi sức ưu tiên và phù hợp cho trẻ em.', level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: 'Phân khu điều trị bệnh lây nhiễm và không lây nhiễm tách biệt tại khoa Nhi.', level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: 'Có phác đồ xử lý co giật, sốc phản vệ, suy hô hấp dành riêng cho bệnh nhi.', level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: 'Đảm bảo tiêm chủng an toàn, theo dõi chặt chẽ sau tiêm tại cơ sở.', level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: 'Tuyệt đối không để xảy ra tình trạng nằm ghép giường ở khoa Nhi.', level: 4, isMet: false },
      { id: `${code}-8`, code: '8', content: 'Có khu vực vui chơi, thiết kế thân thiện (tranh tường, màu sắc sinh động) cho trẻ.', level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: 'Triển khai tư vấn tâm lý, dinh dưỡng chuyên sâu cho phụ huynh bệnh nhi nội trú.', level: 5, isMet: false },
      { id: `${code}-10`, code: '10', content: 'Áp dụng các kỹ thuật can thiệp không đau (pain-free) trong thủ thuật nhi khoa.', level: 5, isMet: false }
    );

  } else {
    // Elegant generic fallback generator based on the criterion metadata
    items.push(
      { id: `${code}-1`, code: '1', content: `Chưa xây dựng quy trình, hướng dẫn bằng văn bản về việc thực hiện "${name}".`, level: 1, isMet: true },
      { id: `${code}-2`, code: '2', content: `Phát hiện có sai sót, vi phạm quy định pháp luật hoặc có ý kiến khiếu nại của người bệnh chưa giải quyết.`, level: 1, isMet: true },
      { id: `${code}-3`, code: '3', content: `Đã ban hành đầy đủ văn bản hướng dẫn quy trình chuyên môn tối thiểu phục vụ "${name}".`, level: 2, isMet: true },
      { id: `${code}-4`, code: '4', content: `Có phân công nhân sự đầu mối, chuẩn bị đầy đủ cơ sở vật chất, buồng phòng tối thiểu.`, level: 2, isMet: true },
      { id: `${code}-5`, code: '5', content: `Có thực hiện kiểm tra, giám sát tuân thủ quy trình định kỳ hàng tháng, ghi sổ sách theo dõi.`, level: 3, isMet: true },
      { id: `${code}-6`, code: '6', content: `Có công khai quy chế, lịch làm việc, bảng giá dịch vụ (nếu có) rõ ràng cho người dân.`, level: 3, isMet: true },
      { id: `${code}-7`, code: '7', content: `Tiếp nhận và phản hồi giải quyết kịp thời các thắc mắc của người bệnh liên quan đến hoạt động.`, level: 3, isMet: true },
      { id: `${code}-8`, code: '8', content: `Khảo sát đánh giá thực trạng sự hài lòng định kỳ (tối thiểu 6 tháng/lần) bằng biểu mẫu chuẩn hóa.`, level: 4, isMet: false },
      { id: `${code}-9`, code: '9', content: `Ứng dụng một phần công nghệ thông tin trong quản lý, lưu trữ thông tin và rút ngắn thời gian xử lý.`, level: 4, isMet: false },
      { id: `${code}-10`, code: '10', content: `Có báo cáo thống kê phân tích số liệu, đề xuất và triển khai cải tiến chất lượng hiệu quả thực tế.`, level: 4, isMet: false },
      { id: `${code}-11`, code: '11', content: `Ứng dụng chuyển đổi số toàn diện, kết quả khảo sát sự hài lòng duy trì mức xuất sắc (>95%).`, level: 5, isMet: false },
      { id: `${code}-12`, code: '12', content: `Có ít nhất 1 sáng kiến cải tiến chất lượng hoặc đề tài nghiên cứu khoa học được nghiệm thu và áp dụng hiệu quả mang lại giá trị cao.`, level: 5, isMet: false }
    );
  }

  // Set isMet based on criterion.currentLevel to align with initial state
  return items.map(item => {
    if (item.level === 1) {
      return { ...item, isMet: criterion.currentLevel > 1 };
    } else {
      return { ...item, isMet: item.level <= criterion.currentLevel };
    }
  });
}

interface EvidenceTemplate {
  name: string;
  description: string;
}

function getEvidenceTemplatesForCriterion(code: string, name: string): EvidenceTemplate[] {
  if (code === 'A1.1') {
    return [
      { name: 'Quyết định phê duyệt sơ đồ chỉ dẫn giao thông và phân khu đón tiếp nội viện', description: 'Quyết định ban hành kèm sơ đồ khổ lớn dán tại sảnh chính.' },
      { name: 'Kế hoạch lắp đặt hệ thống máy lấy số tự động thông minh và biển chỉ dẫn điện tử', description: 'Kế hoạch mua sắm và thi công nâng cấp cơ sở vật chất sảnh tiếp đón.' },
      { name: 'Biên bản khảo sát ý kiến người bệnh về tính rõ ràng của biển báo chỉ dẫn quý II', description: 'Kết quả khảo sát ngẫu nhiên 100 bệnh nhân ngoại trú.' }
    ];
  }
  if (code === 'A1.2') {
    return [
      { name: 'Kế hoạch cải tạo phòng chờ khu khám bệnh và mua sắm ghế chờ bổ sung', description: 'Đề xuất kinh phí và phương án bố trí ghế chờ đạt tỷ lệ chuẩn.' },
      { name: 'Nhật ký vận hành, bảo dưỡng điều hòa nhiệt độ khu chờ đón bệnh nhân', description: 'Ghi nhận nhiệt độ thực tế duy trì từ 22-28 độ C hàng ngày.' },
      { name: 'Biên bản khảo sát mức độ hài lòng về không gian, quạt mát phòng chờ khám bệnh', description: 'Khảo sát định kỳ lấy ý kiến cải tiến của người bệnh nội, ngoại trú.' }
    ];
  }
  if (code === 'A1.3') {
    return [
      { name: 'Báo cáo rà soát đo lường thời gian chờ khám trung bình của người bệnh', description: 'Phân tích dữ liệu HIS về thời gian chờ đăng ký, khám và lấy thuốc.' },
      { name: 'Bản cam kết công khai thời gian chờ tối đa tại các bước trong quy trình khám', description: 'Văn bản cam kết đóng khung treo công khai tại sảnh đăng ký khám bệnh.' }
    ];
  }
  if (code === 'A1.4') {
    return [
      { name: 'Quy chế tiếp nhận cấp cứu ưu tiên cứu chữa trước, đóng viện phí sau', description: 'Quy chế bảo đảm tính mạng người bệnh là trên hết.' },
      { name: 'Phương án diễn tập quy trình Báo động đỏ nội viện cấp cứu ca bệnh cực kỳ nguy kịch', description: 'Kế hoạch diễn tập phối hợp liên khoa Cấp cứu - Phòng mổ - Huyết học.' }
    ];
  }
  if (code === 'C1.1') {
    return [
      { name: 'Quyết định ban hành bộ Phác đồ chẩn đoán và điều trị (Nội - Ngoại - Sản - Nhi) năm 2026', description: 'Quyết định chính thức của Giám đốc ban hành phác đồ chuẩn.' },
      { name: 'Biên bản tập huấn phác đồ điều trị và quy trình chuyên môn mới cho bác sĩ toàn viện', description: 'Danh sách chữ ký tham gia và tài liệu hướng dẫn.' },
      { name: 'Báo cáo kiểm tra giám sát việc tuân thủ phác đồ điều trị tại các khoa lâm sàng', description: 'Đo lường tỷ lệ kê đơn thuốc và phác đồ phù hợp của bác sĩ lâm sàng.' }
    ];
  }
  if (code === 'C3.1') {
    return [
      { name: 'Quy chế quản lý hồ sơ bệnh án và kiểm tra bệnh án định kỳ', description: 'Văn bản quy định trách nhiệm ký tên và ghi chép đầy đủ thông tin.' },
      { name: 'Biên bản họp bình bệnh án định kỳ cấp Viện liên khoa Nội - Ngoại - Sản - Nhi', description: 'Đánh giá chất lượng ghi chép hồ sơ bệnh án và rút kinh nghiệm chuyên môn.' },
      { name: 'Kế hoạch triển khai thí điểm Bệnh án điện tử (EMR) thay thế bệnh án giấy', description: 'Lộ trình chuyển đổi số của Phòng Kế hoạch tổng hợp phối hợp Phòng CNTT.' }
    ];
  }
  if (code === 'D1.1') {
    return [
      { name: 'Quyết định thành lập mạng lưới Quản lý chất lượng bệnh viện năm 2026', description: 'Danh sách nhân sự mạng lưới tại 22 khoa phòng.' },
      { name: 'Kế hoạch cải tiến chất lượng và nâng cao chỉ số đánh giá bệnh viện toàn diện', description: 'Kế hoạch chi tiết phục vụ cuộc kiểm tra chất lượng cuối năm.' }
    ];
  }
  if (code === 'D2.4' || code === 'D3.1') {
    return [
      { name: 'Quy trình báo cáo sự cố y khoa tự nguyện không trừng phạt (No Blame System)', description: 'Quy chế khuyến khích nhân viên báo cáo lỗi suýt xảy ra để rút kinh nghiệm.' },
      { name: 'Báo cáo phân tích nguyên nhân gốc rễ (RCA) sự cố y khoa nghiêm trọng quý I', description: 'Biên bản làm việc của Hội đồng an toàn người bệnh.' }
    ];
  }
  if (code.startsWith('E1')) {
    return [
      { name: 'Biên bản diễn tập mô phỏng xử trí tai biến băng huyết sau sinh cấp độ nguy kịch', description: 'Phương án drill thực tế nâng cao phản xạ của kíp trực sản khoa.' },
      { name: 'Quy trình hồi sức cấp cứu trẻ sơ sinh ngạt tại phòng sinh đạt chuẩn quốc gia', description: 'Phác đồ dán tường hướng dẫn chi tiết các bước bóp bóng, ép tim sơ sinh.' }
    ];
  }
  if (code.startsWith('E2')) {
    return [
      { name: 'Phương án bố trí khu vui chơi thân thiện dành riêng cho bệnh nhi nội trú', description: 'Bản vẽ thiết kế và kinh phí xã hội hóa phòng đồ chơi trẻ em.' },
      { name: 'Biên bản kiểm tra an toàn tiêm chủng và phòng tránh sốc phản vệ tại khoa Nhi', description: 'Kiểm tra hộp chống sốc phản vệ đầy đủ cơ số thuốc.' }
    ];
  }
  
  // Default general suggestions
  return [
    { name: `Quy trình thực hiện chuyên môn chi tiết liên quan đến hoạt động ${name}`, description: 'Văn bản hướng dẫn thao tác chuẩn (SOP) đã được phê duyệt.' },
    { name: `Biên bản tự kiểm tra, rà soát tiến độ thực hiện tiêu chí chất lượng hàng tháng`, description: 'Ghi chép của tổ quản lý chất lượng khoa phòng.' },
    { name: `Báo cáo số liệu đo lường chỉ số chất lượng của khoa phòng quý gần nhất`, description: 'Bảng biểu phân tích tỉ lệ tuân thủ và khắc phục sai lệch.' }
  ];
}

export default function CriterionDetail({
  criterion,
  userRole,
  userDepartment,
  onClose,
  onUpdateCriterion
}: CriterionDetailProps) {
  const [department, setDepartment] = useState<string>(criterion.department);
  const [currentLevel, setCurrentLevel] = useState<number>(criterion.currentLevel);
  const [status, setStatus] = useState<CriterionStatus>(criterion.status);
  const [evaluator, setEvaluator] = useState<string>(criterion.evaluator);
  const [deadline, setDeadline] = useState<string>(criterion.deadline);
  const [improvementPlan, setImprovementPlan] = useState<string>(criterion.improvementPlan);
  
  // Tab state
  const [activeTab, setActiveTab] = useState<'checklist' | 'overview' | 'evidence'>('checklist');
  
  // Sub-items checklist state
  const [subItems, setSubItems] = useState<SubItem[]>(() => {
    if (criterion.subItems && criterion.subItems.length > 0) {
      return criterion.subItems;
    }
    return generateSubItemsForCriterion(criterion);
  });

  // Evidence form
  const [evName, setEvName] = useState('');
  const [evDesc, setEvDesc] = useState('');
  const [evType, setEvType] = useState<'image' | 'document'>('document');
  const [evUrl, setEvUrl] = useState('');
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Checklist and Evidence Import states
  const [isChecklistImportOpen, setIsChecklistImportOpen] = useState(false);
  const [checklistImportFile, setChecklistImportFile] = useState<File | null>(null);
  const [checklistImportError, setChecklistImportError] = useState<string | null>(null);
  const [isChecklistParsing, setIsChecklistParsing] = useState(false);
  const [previewSubItems, setPreviewSubItems] = useState<SubItem[] | null>(null);
  const checklistFileInputRef = useRef<HTMLInputElement>(null);

  const [isEvidenceImportOpen, setIsEvidenceImportOpen] = useState(false);
  const [evidenceImportFile, setEvidenceImportFile] = useState<File | null>(null);
  const [evidenceImportError, setEvidenceImportError] = useState<string | null>(null);
  const [isEvidenceParsing, setIsEvidenceParsing] = useState(false);
  const [previewEvidence, setPreviewEvidence] = useState<Partial<Evidence>[] | null>(null);
  const evidenceFileInputRef = useRef<HTMLInputElement>(null);

  const handleChecklistFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setChecklistImportFile(file);
    setChecklistImportError(null);
    setIsChecklistParsing(true);
    setPreviewSubItems(null);

    const ext = file.name.split('.').pop()?.toLowerCase();
    try {
      let rawRows: any[] = [];
      if (ext === 'xlsx' || ext === 'xls') {
        rawRows = await parseExcelFile(file);
      } else if (ext === 'docx') {
        const text = await parseWordFile(file);
        // Simple lines parser to row format
        const lines = text.split('\n').filter(Boolean);
        rawRows = lines.map((l, i) => {
          const parts = l.split(/[:\-\t]/);
          return {
            'tiểu mục': parts[0]?.replace(/\D/g, '') || String(i + 1),
            'đạt': l.toLowerCase().includes('đạt') || l.toLowerCase().includes('có') || l.toLowerCase().includes('x') || l.toLowerCase().includes('v') ? 'đạt' : 'không đạt'
          };
        });
      } else {
        throw new Error('Định dạng file không hỗ trợ! Vui lòng chọn .xlsx, .xls hoặc .docx');
      }

      if (rawRows.length === 0) throw new Error('File không chứa dữ liệu!');
      
      const mapped = mapRowsToSubItems(rawRows, subItems);
      setPreviewSubItems(mapped);
    } catch (err: any) {
      setChecklistImportError(err?.message || 'Có lỗi xảy ra khi đọc file.');
    } finally {
      setIsChecklistParsing(false);
    }
  };

  const handleConfirmChecklistImport = () => {
    if (previewSubItems) {
      setSubItems(previewSubItems);
      const calculatedLevel = calculateMoHScore(previewSubItems);
      setCurrentLevel(calculatedLevel);
      setIsChecklistImportOpen(false);
      setChecklistImportFile(null);
      setPreviewSubItems(null);
    }
  };

  const handleEvidenceFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEvidenceImportFile(file);
    setEvidenceImportError(null);
    setIsEvidenceParsing(true);
    setPreviewEvidence(null);

    const ext = file.name.split('.').pop()?.toLowerCase();
    try {
      let rawRows: any[] = [];
      if (ext === 'xlsx' || ext === 'xls') {
        rawRows = await parseExcelFile(file);
      } else if (ext === 'docx') {
        const text = await parseWordFile(file);
        const lines = text.split('\n').filter(l => l.trim().length > 3);
        rawRows = lines.map(line => ({
          'tên minh chứng': line.trim(),
          'mô tả': 'Nhập từ tài liệu Word',
          'đường dẫn': '#'
        }));
      } else {
        throw new Error('Định dạng file không hỗ trợ! Vui lòng chọn .xlsx, .xls hoặc .docx');
      }

      if (rawRows.length === 0) throw new Error('File không chứa dữ liệu!');
      const extracted = extractEvidenceFromRows(rawRows);
      if (extracted.length === 0) throw new Error('Không nhận diện được minh chứng nào trong file. Cần có cột tiêu đề là "Tên minh chứng" hoặc nội dung dòng dài hơn 3 ký tự.');
      
      setPreviewEvidence(extracted);
    } catch (err: any) {
      setEvidenceImportError(err?.message || 'Có lỗi xảy ra khi đọc file.');
    } finally {
      setIsEvidenceParsing(false);
    }
  };

  const handleConfirmEvidenceImport = () => {
    if (previewEvidence) {
      const newEvidences: Evidence[] = previewEvidence.map((p, i) => ({
        id: 'ev-imported-' + i + '-' + Date.now(),
        name: p.name || 'Tài liệu không tên',
        description: p.description || '',
        type: 'document',
        url: p.url || '#',
        date: new Date().toISOString().split('T')[0],
        uploader: userDepartment
      }));

      onUpdateCriterion({
        ...criterion,
        evidence: [...newEvidences, ...criterion.evidence]
      });

      setIsEvidenceImportOpen(false);
      setEvidenceImportFile(null);
      setPreviewEvidence(null);
    }
  };

  // Check if current user has permission to edit
  const canEdit = userRole === 'leader' || userDepartment === criterion.department;

  // Toggle sub-item met/unmet
  const handleToggleSubItem = (itemId: string) => {
    if (!canEdit) return;
    const updated = subItems.map(item => {
      if (item.id === itemId) {
        return { ...item, isMet: !item.isMet };
      }
      return item;
    });
    setSubItems(updated);
    
    // Automatically recalculate current level based on MoH rules
    const calculatedLevel = calculateMoHScore(updated);
    setCurrentLevel(calculatedLevel);
  };

  const handleSave = () => {
    if (!canEdit) return;

    // Map departments to their default evaluators if department changed and evaluator was default
    let updatedEvaluator = evaluator;
    if (department !== criterion.department && evaluator === criterion.evaluator) {
      if (department === 'Phòng Điều dưỡng') updatedEvaluator = 'ThS. ĐD. Trương Thanh Phong';
      else if (department === 'Khoa Kiểm soát nhiễm khuẩn') updatedEvaluator = 'ĐD. Hồ Thanh Thiên';
      else if (department === 'Phòng Công nghệ thông tin') updatedEvaluator = 'KS. Trần Như Công';
      else if (department === 'Phòng Tài chính kế toán') updatedEvaluator = 'KT. Lâm Hồng Yến';
      else if (department === 'Phòng Kế hoạch tổng hợp') updatedEvaluator = 'Trương Đặng Huyền Linh';
      else if (department === 'Phòng Quản lý chất lượng') updatedEvaluator = 'DS.CKI. Ngô Kiều Quyên';
      else if (department === 'Khoa Hồi sức tích cực') updatedEvaluator = 'ThS. Nguyễn Văn Thắng';
      else if (department === 'Khoa Khám bệnh' || department === 'Khoa Cấp cứu') updatedEvaluator = 'ThS. Lê Thị Mai';
      else if (department === 'Khoa Sản') updatedEvaluator = 'BSCKI. Lê Thanh Thủy';
      else if (department === 'Khoa Nhi') updatedEvaluator = 'BSCKI. Vũ Quốc Đạt';
      else if (department === 'Phòng Tổ chức cán bộ' || department === 'Phòng Hành chính quản trị' || department === 'Phòng Tổ chức hành chính') updatedEvaluator = 'KS. Trần Minh Quang';
      else if (department === 'Khoa Ngoại tổng hợp') updatedEvaluator = 'ThS. Nguyễn Văn Hải';
      else if (department === 'Khoa Ngoại PT-GMHS') updatedEvaluator = 'BS. CKII. Mai Quang Hiệp';
      else if (department === 'Khoa CĐHA-TDCN') updatedEvaluator = 'BS. CKI. Trần Lê Dung';
      else if (department === 'Khoa Xét nghiệm') updatedEvaluator = 'CKI. XN. Bùi Hoàng Minh';
      else if (department === 'Khoa Dược') updatedEvaluator = 'DS. Trịnh Nhựt Minh';
    }

    onUpdateCriterion({
      ...criterion,
      department,
      currentLevel,
      status,
      evaluator: updatedEvaluator,
      deadline,
      improvementPlan,
      subItems // Save sub-items state
    });
    
    onClose();
  };

  const handleAutoGeneratePlan = () => {
    // Collect unmet subItems
    const unmetItems = subItems.filter(item => !item.isMet);
    const code = criterion.code;
    const name = criterion.name;
    
    let generatedPlan = '';
    
    if (unmetItems.length === 0) {
      generatedPlan = `BÁO CÁO DUY TRÌ & GIÁM SÁT CHẤT LƯỢNG TIÊU CHÍ ${code}:
- Hiện trạng: Tiêu chí đã đạt Mức 5 (mức tối đa), tất cả các tiểu mục kiểm tra đều được đáp ứng đầy đủ.
- Kế hoạch hành động duy trì bền vững:
  1. Tiếp tục duy trì và chuẩn hóa các quy trình thao tác chuẩn (SOPs) đã được ban hành và vận hành ổn định.
  2. Định kỳ hàng quý tiến hành tự giám sát đột xuất, đánh giá lại sự hài lòng của người bệnh và nhân viên y tế để duy trì tính liên tục.
  3. Sẵn sàng chuẩn bị hồ sơ tài liệu minh chứng bản giấy và bản điện tử sạch sẽ, ngăn nắp để phục vụ Đoàn kiểm tra đánh giá chất lượng bệnh viện của Sở Y tế và Bộ Y tế.
  4. Khuyến khích các đề tài nghiên cứu khoa học hoặc sáng kiến cải tiến nhỏ (KAIZEN) trong hoạt động chuyên môn hàng ngày.`;
    } else {
      const unmetCount = unmetItems.length;
      generatedPlan = `KẾ HOẠCH CẢI TIẾN CHẤT LƯỢNG TIÊU CHÍ ${code} - "${name}":
- Hiện trạng: Tự đánh giá đạt Mức ${currentLevel}/${criterion.targetLevel} mục tiêu. Còn ${unmetCount} tiểu mục chưa đạt chuẩn cần bổ sung khắc phục.
- Các giải pháp cải tiến chi tiết thực tế:
`;
      
      unmetItems.forEach((item, idx) => {
        let action = '';
        if (item.level === 1) {
          action = `Khắc phục triệt để và xóa bỏ ngay lập tức vi phạm: "${item.content}". Giao Trưởng khoa/phòng trực tiếp giám sát tuân thủ hàng ngày, kiểm điểm nghiêm khắc cá nhân/tập thể nếu tái diễn lỗi.`;
        } else if (item.level === 2) {
          action = `Xây dựng và hoàn thiện nền tảng cơ bản: "${item.content}". Tiến hành mua sắm trang thiết bị tối thiểu, ban hành văn bản quy trình tạm thời, phân công nhân viên chịu trách nhiệm đầu mối thực hiện trước ngày 30 của tháng kế tiếp.`;
        } else if (item.level === 3) {
          action = `Nâng cao năng lực vận hành thực tế: "${item.content}". Tổ chức lớp tập huấn nội bộ phổ biến hướng dẫn quy chuẩn cho toàn thể nhân sự trong khoa; thiết thiết lập sổ nhật ký ghi chép số liệu đo lường định kỳ hàng tuần.`;
        } else if (item.level === 4) {
          action = `Chuẩn hóa và giám sát chất lượng liên tục: "${item.content}". Phối hợp với Phòng Quản lý chất lượng xây dựng bộ công cụ giám sát, tổ chức đo lường thời gian/hiệu suất thực tế; lập kế hoạch báo cáo sơ kết định kỳ 6 tháng một lần.`;
        } else { // Level 5
          action = `Tiến tới chuẩn hóa quốc tế và chuyển đổi số toàn diện: "${item.content}". Ứng dụng tích hợp phần mềm thông minh để tự động hóa quy trình báo cáo hoặc thiết lập hệ thống kiosk số hóa, phấn đấu đạt tỷ lệ xuất sắc (>95%) hoặc đạt ít nhất 01 sáng kiến cải tiến chất lượng cấp cơ sở được Hội đồng nghiệm thu trong năm.`;
        }
        generatedPlan += `  ${idx + 1}. Đối với tiểu mục ${item.code} (Mức ${item.level}): ${action}\n`;
      });
      
      generatedPlan += `\n- Phân công thực hiện:
  - Đơn vị chủ trì: ${department} (Trưởng khoa/phòng trực tiếp chỉ đạo).
  - Đơn vị phối hợp: Phòng Quản lý chất lượng, Phòng Kế hoạch tổng hợp và các phòng ban liên quan.
  - Thời hạn hoàn thành toàn bộ: Trước ngày ${deadline || '30 ngày kể từ ngày lập kế hoạch'}.`;
    }
    
    setImprovementPlan(generatedPlan);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFileSelected(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = (file: File) => {
    setEvName(file.name.split('.')[0]);
    const isImg = file.type.startsWith('image/');
    setEvType(isImg ? 'image' : 'document');
    
    if (isImg) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setEvUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setEvUrl('#');
    }
  };

  const handleAddEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evName) return;

    const newEvidence: Evidence = {
      id: 'ev-' + Date.now(),
      name: evName,
      description: evDesc,
      type: evType,
      url: evUrl || (evType === 'image' ? 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600' : '#'),
      date: new Date().toISOString().split('T')[0],
      uploader: userDepartment
    };

    onUpdateCriterion({
      ...criterion,
      evidence: [newEvidence, ...criterion.evidence]
    });

    setEvName('');
    setEvDesc('');
    setEvType('document');
    setEvUrl('');
  };

  const handleDeleteEvidence = (evId: string) => {
    const confirmed = window.confirm('Bạn có chắc chắn muốn xóa tài liệu minh chứng này không?');
    if (!confirmed) return;

    onUpdateCriterion({
      ...criterion,
      evidence: criterion.evidence.filter(ev => ev.id !== evId)
    });
  };

  // Met / total sub-items statistics
  const totalSubItemsCount = subItems.length;
  const metSubItemsCount = subItems.filter(item => item.level === 1 ? item.isMet : item.isMet).length;
  const level1ViolationsCount = subItems.filter(item => item.level === 1 && !item.isMet).length;

  return (
    <div id={`criterion-detail-${criterion.id}`} className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end animate-fade-in">
      <div className="w-full max-w-2xl bg-white h-full flex flex-col shadow-2xl animate-slide-left">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-blue-50 border border-blue-100 text-blue-700 text-xs font-mono font-bold rounded-lg shadow-3xs">
                {criterion.code}
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {criterion.sectionName}
              </span>
            </div>
            <h2 className="text-base font-black text-slate-800 leading-snug tracking-tight">{criterion.name}</h2>
          </div>
          <button
            onClick={onClose}
            id="close-detail-btn"
            className="p-1.5 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Premium Tab Bar */}
        <div className="flex border-b border-slate-200 bg-slate-50/50">
          <button
            onClick={() => setActiveTab('checklist')}
            className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all cursor-pointer ${
              activeTab === 'checklist'
                ? 'border-blue-600 text-blue-600 bg-white shadow-xs'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Tiểu mục kiểm tra ({subItems.length})
          </button>
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'border-blue-600 text-blue-600 bg-white shadow-xs'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Thông tin chung & Kế hoạch
          </button>
          <button
            onClick={() => setActiveTab('evidence')}
            className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all cursor-pointer ${
              activeTab === 'evidence'
                ? 'border-blue-600 text-blue-600 bg-white shadow-xs'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Minh chứng ({criterion.evidence.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          
          {/* TAB 1: CHECKLIST OF SUB-ITEMS */}
          {activeTab === 'checklist' && (
            <div className="space-y-6 animate-fade-in">
              {/* Calculated Level Summary Widget */}
              <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/30 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <h4 className="text-xs font-extrabold text-blue-800 uppercase tracking-wider">
                      Mức Đạt Tính Toán Tự Động
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-normal font-semibold">
                    Theo quy chế Bộ Y tế: đạt mức N khi đạt toàn bộ tiểu mục mức N và không vi phạm ở Mức 1.
                  </p>
                  <div className="text-[10px] text-blue-600/80 font-bold">
                    Tiểu mục đã đạt: {metSubItemsCount} / {totalSubItemsCount}
                    {level1ViolationsCount > 0 && (
                      <span className="text-red-500 ml-2">• Phát hiện {level1ViolationsCount} vi phạm ở Mức 1!</span>
                    )}
                  </div>
                </div>
                <div className="text-center shrink-0">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">KẾT QUẢ</span>
                  <span className="inline-flex items-center gap-1 text-lg font-black text-blue-700 bg-blue-100 border border-blue-200 px-3 py-1 rounded-xl shadow-xs mt-1">
                    Mức {currentLevel}
                  </span>
                </div>
              </div>

              {/* Sub-items Checklist */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider">Danh sách tiểu mục kiểm tra</h3>
                  {canEdit ? (
                    <button
                      type="button"
                      onClick={() => setIsChecklistImportOpen(true)}
                      className="text-[10px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-2.5 py-1.5 rounded-lg font-black flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <FileUp className="w-3.5 h-3.5" />
                      Nhập kết quả từ Excel/Word
                    </button>
                  ) : (
                    <span className="text-[10px] bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded-lg font-bold">Xem chi tiết (Không có quyền chỉnh sửa)</span>
                  )}
                </div>

                {/* Grouped sub-items rendering */}
                {[1, 2, 3, 4, 5].map(lvl => {
                  const itemsInLvl = subItems.filter(item => item.level === lvl);
                  if (itemsInLvl.length === 0) return null;

                  return (
                    <div key={lvl} className="space-y-2">
                      <h4 className={`text-[11px] font-extrabold px-2 py-1 rounded-lg uppercase tracking-wider border flex items-center justify-between ${
                        lvl === 1 
                          ? 'bg-red-50/50 text-red-700 border-red-100'
                          : lvl === 2
                          ? 'bg-slate-50 text-slate-700 border-slate-100'
                          : lvl === 3
                          ? 'bg-blue-50/40 text-blue-700 border-blue-50'
                          : lvl === 4
                          ? 'bg-indigo-50/40 text-indigo-700 border-indigo-50'
                          : 'bg-emerald-50/40 text-emerald-700 border-emerald-50'
                      }`}>
                        <span>
                          {lvl === 1 ? 'Mức 1: Các hành vi vi phạm (Nhóm chỉ số âm tính)' : `Mức ${lvl}: Tiêu chuẩn đạt Mức ${lvl}`}
                        </span>
                        <span className="text-[9px] font-bold">
                          {lvl === 1 ? '(Yêu cầu: Không vi phạm)' : `(${itemsInLvl.filter(i => i.isMet).length}/${itemsInLvl.length} đạt)`}
                        </span>
                      </h4>

                      <div className="grid grid-cols-1 gap-2 pl-1">
                        {itemsInLvl.map((item) => {
                          const isLvl1 = item.level === 1;
                          return (
                            <div
                              key={item.id}
                              onClick={() => handleToggleSubItem(item.id)}
                              className={`p-3 rounded-xl border transition-all flex items-start gap-3 ${
                                canEdit ? 'cursor-pointer' : 'pointer-events-none'
                              } ${
                                item.isMet
                                  ? isLvl1
                                    ? 'border-emerald-200 bg-emerald-50/10 hover:bg-emerald-50/20'
                                    : 'border-blue-200 bg-blue-50/5 hover:bg-blue-50/15'
                                  : isLvl1
                                  ? 'border-red-200 bg-red-50/10 hover:bg-red-50/20'
                                  : 'border-slate-200 bg-slate-50/30 hover:bg-slate-50/50'
                              }`}
                            >
                              <div className="mt-0.5 shrink-0">
                                {isLvl1 ? (
                                  item.isMet ? (
                                    <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-md">
                                      Không
                                    </span>
                                  ) : (
                                    <span className="text-[9px] font-black text-red-600 bg-red-50 border border-red-100 px-1.5 py-0.5 rounded-md animate-pulse">
                                      CÓ VI PHẠM
                                    </span>
                                  )
                                ) : (
                                  <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${
                                    item.isMet
                                      ? 'bg-blue-600 border-blue-600 text-white shadow-3xs'
                                      : 'border-slate-300 bg-white'
                                  }`}>
                                    {item.isMet && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                                  </div>
                                )}
                              </div>

                              <div className="space-y-0.5 flex-1">
                                <div className="flex items-center gap-1.5">
                                  <span className={`text-[9px] font-extrabold uppercase tracking-wider ${
                                    isLvl1 
                                      ? item.isMet ? 'text-emerald-500' : 'text-red-500'
                                      : 'text-slate-400'
                                  }`}>
                                    {isLvl1 ? `Vi phạm ${item.code}` : `Tiêu chí ${item.code}`}
                                  </span>
                                </div>
                                <p className={`text-xs leading-relaxed font-semibold ${
                                  isLvl1
                                    ? item.isMet ? 'text-slate-600' : 'text-red-700 font-bold'
                                    : item.isMet ? 'text-slate-800' : 'text-slate-500'
                                }`}>
                                  {item.content}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>

            {canEdit && (
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleSave}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Xác nhận & Lưu kết quả đánh giá
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Overview and improvement plan */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/40">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Khoa phòng phụ trách</span>
                {canEdit ? (
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1 block w-full px-2 py-1.5 border border-slate-200 rounded-xl text-xs font-bold bg-white text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer hover:border-slate-300 transition-all"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                ) : (
                  <span className="text-xs font-bold text-slate-800 mt-1 block">{department}</span>
                )}
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mức độ đích đạt</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-lg mt-1 shadow-3xs">
                  Mức {criterion.targetLevel} / 5
                </span>
              </div>
            </div>

            {/* General form fields */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1.5">
                Cập nhật Đánh giá & Tiến độ
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Mức độ tự đánh giá hiện tại</label>
                  <select
                    disabled={!canEdit}
                    value={currentLevel}
                    onChange={(e) => setCurrentLevel(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50 disabled:text-slate-400"
                  >
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <option key={lvl} value={lvl}>
                        Mức {lvl} / 5
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] text-slate-400 mt-1 font-semibold">Tự động đồng bộ từ kết quả tích chọn tiểu mục ở Tab 1.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Trạng thái triển khai</label>
                  <select
                    disabled={!canEdit}
                    value={status}
                    onChange={(e) => setStatus(e.target.value as CriterionStatus)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50 disabled:text-slate-400 cursor-pointer"
                  >
                    <option value="Chưa thực hiện">Chưa thực hiện</option>
                    <option value="Đang thực hiện">Đang thực hiện</option>
                    <option value="Đã hoàn thành">Đã hoàn thành</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Người tự đánh giá / Kiểm tra</label>
                  <input
                    type="text"
                    disabled={!canEdit}
                    value={evaluator}
                    onChange={(e) => setEvaluator(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50 disabled:text-slate-400 font-bold"
                    placeholder="Họ tên người phụ trách..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Thời hạn hoàn thành</label>
                  <input
                    type="date"
                    disabled={!canEdit}
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50 disabled:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                  <label className="block text-xs font-bold text-slate-600">Kế hoạch cải tiến chất lượng chi tiết</label>
                  {canEdit && (
                    <button
                      type="button"
                      onClick={handleAutoGeneratePlan}
                      className="text-[10px] text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 bg-blue-50 hover:bg-blue-100/60 px-2 py-1 rounded-lg border border-blue-100 hover:border-blue-200 shadow-3xs cursor-pointer transition-all shrink-0 self-start sm:self-auto"
                    >
                      🪄 Đề xuất kế hoạch cải tiến tự động (MOH-Standard)
                    </button>
                  )}
                </div>
                <textarea
                  disabled={!canEdit}
                  value={improvementPlan}
                  onChange={(e) => setImprovementPlan(e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50 disabled:text-slate-400 resize-none leading-relaxed font-mono"
                  placeholder="Nhập kế hoạch chi tiết, giải pháp khắc phục..."
                ></textarea>
              </div>

              {canEdit && (
                <div className="flex justify-end pt-1">
                  <button
                    onClick={handleSave}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    Lưu thông tin đánh giá
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Evidence */}
        {activeTab === 'evidence' && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1.5">
                Bằng chứng & Tài liệu minh họa ({criterion.evidence.length})
              </h3>

              {/* List Evidence */}
              {criterion.evidence.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50 text-slate-400 space-y-1">
                  <FileText className="w-8 h-8 mx-auto stroke-1" />
                  <p className="text-xs font-medium">Chưa có tài liệu minh chứng nào được tải lên</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {criterion.evidence.map((ev) => (
                    <div key={ev.id} className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-start justify-between gap-3 shadow-3xs hover:border-blue-200 transition-colors">
                      <div className="flex items-start gap-2.5">
                        <div className="p-2 bg-slate-50 rounded-lg text-slate-500 mt-0.5 shrink-0">
                          {ev.type === 'image' ? <Image className="w-4 h-4 text-blue-500" /> : <FileText className="w-4 h-4 text-emerald-500" />}
                        </div>
                        
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-bold text-slate-800">{ev.name}</h4>
                            <span className="text-[9px] font-mono font-bold text-slate-400">{ev.date}</span>
                          </div>
                          {ev.description && (
                            <p className="text-[11px] text-slate-500 leading-normal font-semibold">{ev.description}</p>
                          )}
                          <span className="block text-[10px] font-bold text-slate-400">Đăng bởi: {ev.uploader}</span>
                          
                          {ev.type === 'image' && ev.url && ev.url !== '#' && (
                            <div className="mt-2 rounded-lg overflow-hidden border border-slate-200 max-h-32 shadow-3xs">
                              <img
                                src={ev.url}
                                alt={ev.name}
                                referrerPolicy="no-referrer"
                                className="object-cover w-full h-full max-h-28"
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {ev.url && ev.url !== '#' && (
                          <a
                            href={ev.url}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2 py-1 bg-blue-50 border border-blue-100 rounded-lg text-blue-700 font-bold text-xs shadow-3xs"
                          >
                            Xem
                          </a>
                        )}
                        {canEdit && (
                          <button
                            onClick={() => handleDeleteEvidence(ev.id)}
                            className="px-2 py-1 bg-red-50 border border-red-100 rounded-lg text-red-600 hover:text-red-700 text-xs font-bold shadow-3xs cursor-pointer"
                          >
                            Xóa
                          </button>
                        )}
                      </div>
                    </div>
                  ))}`
                </div>
              )}

              {/* Suggested Templates Panel */}
              {canEdit && (
                <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/20 space-y-2.5">
                  <div className="flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-blue-600" />
                    <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider">Gợi ý hồ sơ minh chứng chuẩn Bộ Y tế</h4>
                  </div>
                  <p className="text-[10px] text-slate-500 font-semibold leading-normal">
                    Lãnh đạo hoặc cán bộ tự đánh giá có thể click chọn nhanh các mẫu hồ sơ thực tế chuẩn Bộ Y tế dưới đây để tự động điền nhanh:
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {getEvidenceTemplatesForCriterion(criterion.code, criterion.name).map((tpl, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setEvName(tpl.name);
                          setEvDesc(tpl.description);
                          setEvType('document');
                          setEvUrl('#');
                        }}
                        className="text-left px-3 py-2 bg-white hover:bg-blue-50/50 hover:border-blue-300 border border-slate-200 rounded-xl text-xs flex items-center justify-between group transition-all cursor-pointer shadow-3xs"
                      >
                        <span className="truncate max-w-[85%] font-bold text-slate-700">{tpl.name}</span>
                        <span className="text-[9px] text-blue-600 bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded-md font-black shrink-0 opacity-80 group-hover:opacity-100">Chọn nhanh</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload form for permitted user */}
              {canEdit && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setIsEvidenceImportOpen(true)}
                    className="text-[10px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-2.5 py-1.5 rounded-lg font-black flex items-center gap-1 transition-all cursor-pointer shadow-3xs"
                  >
                    <FileUp className="w-3.5 h-3.5" />
                    Nhập danh sách minh chứng từ Excel / Word
                  </button>
                </div>
              )}

              {/* Upload form for permitted user */}
              {canEdit && (
                <form onSubmit={handleAddEvidence} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Thêm Bằng chứng / Minh chứng Mới</h4>

                  {/* Drag and Drop Zone */}
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all ${
                      isDragActive
                        ? 'border-blue-600 bg-blue-50/40'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileInput}
                      className="hidden"
                      accept="image/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                    />
                    <UploadCloud className="w-8 h-8 mx-auto text-slate-400 mb-1.5" />
                    <p className="text-xs font-bold text-slate-700">Kéo thả file minh họa hoặc Nhấp vào đây để chọn</p>
                    <p className="text-[10px] text-slate-400 mt-1 font-semibold">Hỗ trợ hình ảnh, văn bản Word, PDF, Excel...</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Tên minh chứng</label>
                      <input
                        type="text"
                        required
                        value={evName}
                        onChange={(e) => setEvName(e.target.value)}
                        placeholder="VD: Phiếu khảo sát, biên bản..."
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none bg-white focus:border-blue-500 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Mô tả ngắn gọn</label>
                      <input
                        type="text"
                        value={evDesc}
                        onChange={(e) => setEvDesc(e.target.value)}
                        placeholder="VD: Kết quả khảo sát tháng 5/2026..."
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none bg-white focus:border-blue-500 font-semibold"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-3">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Loại:</label>
                      <label className="inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer text-slate-700">
                        <input
                          type="radio"
                          checked={evType === 'document'}
                          onChange={() => setEvType('document')}
                          className="text-blue-600 focus:ring-blue-500 w-3 h-3"
                        />
                        Văn bản/Tài liệu
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer text-slate-700">
                        <input
                          type="radio"
                          checked={evType === 'image'}
                          onChange={() => setEvType('image')}
                          className="text-blue-600 focus:ring-blue-500 w-3 h-3"
                        />
                        Hình ảnh/Ảnh chụp
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold rounded-xl transition-all cursor-pointer shadow-3xs"
                    >
                      Thêm minh chứng
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>

    {/* Modal Nhập danh sách tiểu mục kiểm tra */}
    {isChecklistImportOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 backdrop-blur-xs p-4">
        <div className="relative w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <FileUp className="w-5 h-5 text-indigo-600" />
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Nhập trạng thái tiểu mục</h3>
            </div>
            <button 
              onClick={() => {
                setIsChecklistImportOpen(false);
                setChecklistImportFile(null);
                setPreviewSubItems(null);
                setChecklistImportError(null);
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer text-lg font-black"
            >
              ✕
            </button>
          </div>

          <div className="p-6 overflow-y-auto space-y-4 flex-1">
            <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/25 flex items-start gap-2.5 text-xs font-semibold text-slate-600 leading-relaxed">
              <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-800 mb-1">Hướng dẫn chuẩn bị file đánh giá tiểu mục:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-500 font-medium pl-1">
                  <li><strong>File Excel:</strong> Bảng tính cần có các cột tiêu đề chứa từ khóa: <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Tiểu mục</code> hoặc <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Mã</code> (1, 2, 3...) và cột <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Đạt</code> hoặc <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Trạng thái</code> chứa chữ "đạt", "có", "yes" hoặc "x".</li>
                  <li><strong>File Word:</strong> Chứa danh sách các tiểu mục, ví dụ: <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Tiểu mục 1: Đạt</code>, <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Tiểu mục 2: Chưa đạt</code>.</li>
                </ul>
              </div>
            </div>

            {checklistImportError && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{checklistImportError}</span>
              </div>
            )}

            {!previewSubItems && (
              <div
                onClick={() => checklistFileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-400 p-8 rounded-2xl text-center cursor-pointer transition-all duration-200 group flex flex-col items-center justify-center"
              >
                <input
                  type="file"
                  ref={checklistFileInputRef}
                  onChange={handleChecklistFileChange}
                  className="hidden"
                  accept=".xlsx,.xls,.docx"
                />
                <UploadCloud className="w-10 h-10 text-slate-400 group-hover:text-indigo-500 mb-2 transition-colors" />
                <p className="text-xs font-bold text-slate-700">Kéo thả file hoặc Click để duyệt</p>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold">Hỗ trợ Excel (.xlsx, .xls) hoặc Word (.docx)</p>
              </div>
            )}

            {isChecklistParsing && (
              <div className="py-6 text-center text-slate-500 space-y-2">
                <RefreshCw className="w-7 h-7 animate-spin mx-auto text-indigo-600" />
                <p className="text-xs font-bold text-slate-700">Đang đọc và phân tích trạng thái tiểu mục...</p>
              </div>
            )}

            {previewSubItems && previewSubItems.length > 0 && (
              <div className="space-y-2.5 animate-fade-in">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Xem trước thay đổi kết quả ({previewSubItems.length} tiểu mục):</h4>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewSubItems(null);
                      setChecklistImportFile(null);
                      setChecklistImportError(null);
                    }}
                    className="text-xs text-rose-600 font-bold hover:underline"
                  >
                    Chọn file khác
                  </button>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden max-h-[220px] overflow-y-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                        <th className="p-2 font-bold pl-3">Mã</th>
                        <th className="p-2 font-bold">Nội dung tiểu mục</th>
                        <th className="p-2 font-bold text-center">Mức</th>
                        <th className="p-2 font-bold text-center">Kết quả</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {previewSubItems.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 font-semibold text-slate-700">
                          <td className="p-2 pl-3">
                            <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[10px] font-mono font-bold">
                              {item.code}
                            </span>
                          </td>
                          <td className="p-2 max-w-[240px] truncate font-bold text-slate-600">{item.content}</td>
                          <td className="p-2 text-center text-slate-500">{item.level}</td>
                          <td className="p-2 text-center">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                              item.isMet 
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                                : 'bg-rose-50 text-rose-700 border border-rose-100'
                            }`}>
                              {item.isMet ? 'Đạt' : 'Chưa đạt'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsChecklistImportOpen(false);
                setChecklistImportFile(null);
                setPreviewSubItems(null);
                setChecklistImportError(null);
              }}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-500 transition-colors cursor-pointer"
            >
              Hủy bỏ
            </button>
            <button
              type="button"
              disabled={!previewSubItems}
              onClick={handleConfirmChecklistImport}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-transparent active:scale-95 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs border border-indigo-500 flex items-center gap-1"
            >
              <Check className="w-4 h-4" /> Xác nhận Nhập kết quả
            </button>
          </div>
        </div>
      </div>
    )}

    {/* Modal Nhập danh sách minh chứng */}
    {isEvidenceImportOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 backdrop-blur-xs p-4">
        <div className="relative w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <FileUp className="w-5 h-5 text-indigo-600" />
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Nhập tài liệu minh chứng</h3>
            </div>
            <button 
              onClick={() => {
                setIsEvidenceImportOpen(false);
                setEvidenceImportFile(null);
                setPreviewEvidence(null);
                setEvidenceImportError(null);
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer text-lg font-black"
            >
              ✕
            </button>
          </div>

          <div className="p-6 overflow-y-auto space-y-4 flex-1">
            <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/25 flex items-start gap-2.5 text-xs font-semibold text-slate-600 leading-relaxed">
              <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-800 mb-1">Hướng dẫn định dạng danh sách tài liệu minh chứng:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-500 font-medium pl-1">
                  <li><strong>File Excel:</strong> Cần có cột chứa từ khóa: <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Tên minh chứng</code>, <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Mô tả</code> (nếu có), <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Liên kết</code> (nếu có).</li>
                  <li><strong>File Word:</strong> Chứa danh sách các tài liệu (mỗi tài liệu trên một dòng).</li>
                </ul>
              </div>
            </div>

            {evidenceImportError && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{evidenceImportError}</span>
              </div>
            )}

            {!previewEvidence && (
              <div
                onClick={() => evidenceFileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-400 p-8 rounded-2xl text-center cursor-pointer transition-all duration-200 group flex flex-col items-center justify-center"
              >
                <input
                  type="file"
                  ref={evidenceFileInputRef}
                  onChange={handleEvidenceFileChange}
                  className="hidden"
                  accept=".xlsx,.xls,.docx"
                />
                <UploadCloud className="w-10 h-10 text-slate-400 group-hover:text-indigo-500 mb-2 transition-colors" />
                <p className="text-xs font-bold text-slate-700">Kéo thả file hoặc Click để duyệt</p>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold">Hỗ trợ Excel (.xlsx, .xls) hoặc Word (.docx)</p>
              </div>
            )}

            {isEvidenceParsing && (
              <div className="py-6 text-center text-slate-500 space-y-2">
                <RefreshCw className="w-7 h-7 animate-spin mx-auto text-indigo-600" />
                <p className="text-xs font-bold text-slate-700">Đang đọc và phân tích danh sách minh chứng...</p>
              </div>
            )}

            {previewEvidence && previewEvidence.length > 0 && (
              <div className="space-y-2.5 animate-fade-in">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Xem trước ({previewEvidence.length} tài liệu minh chứng phát hiện):</h4>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewEvidence(null);
                      setEvidenceImportFile(null);
                      setEvidenceImportError(null);
                    }}
                    className="text-xs text-rose-600 font-bold hover:underline"
                  >
                    Chọn file khác
                  </button>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden max-h-[220px] overflow-y-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                        <th className="p-2 font-bold pl-3">STT</th>
                        <th className="p-2 font-bold">Tên tài liệu minh chứng</th>
                        <th className="p-2 font-bold">Mô tả</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {previewEvidence.map((ev, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 font-semibold text-slate-700">
                          <td className="p-2 pl-3 text-slate-400">{idx + 1}</td>
                          <td className="p-2 font-extrabold text-slate-800">{ev.name}</td>
                          <td className="p-2 text-slate-500 max-w-[200px] truncate">{ev.description || 'Chưa có mô tả'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsEvidenceImportOpen(false);
                setEvidenceImportFile(null);
                setPreviewEvidence(null);
                setEvidenceImportError(null);
              }}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-500 transition-colors cursor-pointer"
            >
              Hủy bỏ
            </button>
            <button
              type="button"
              disabled={!previewEvidence}
              onClick={handleConfirmEvidenceImport}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-transparent active:scale-95 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs border border-indigo-500 flex items-center gap-1"
            >
              <Check className="w-4 h-4" /> Xác nhận Nhập minh chứng
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);
}

