import { Criterion, NotificationItem, StaffMember } from './types';

export const DEPARTMENTS = [
  'Ban Giám đốc',
  'Phòng Kế hoạch tổng hợp',
  'Phòng Điều dưỡng',
  'Phòng Tổ chức cán bộ',
  'Phòng Hành chính quản trị',
  'Phòng Tổ chức hành chính',
  'Phòng Quản lý chất lượng',
  'Phòng Tài chính kế toán',
  'Khoa Khám bệnh',
  'Khoa Cấp cứu',
  'Khoa Hồi sức tích cực',
  'Khoa Nội tổng hợp',
  'Khoa Ngoại tổng hợp',
  'Khoa Ngoại PT-GMHS',
  'Khoa Sản',
  'Khoa Nhi',
  'Khoa Dược',
  'Khoa Kiểm soát nhiễm khuẩn',
  'Khoa Xét nghiệm',
  'Khoa CĐHA-TDCN'
];

export const SECTION_NAMES = {
  A: 'Phần A: Điều trị & Chăm sóc',
  B: 'Phần B: Quản lý bệnh viện',
  C: 'Phần C: Tiêu chuẩn đặc thù',
  D: 'Phần D: Cải tiến chất lượng',
  E: 'Phần E: Tiêu chí đặc thù'
};

// 12 criteria that have highly detailed mock data (image, document, custom plan)
const DETAILED_CRITERIA: Criterion[] = [
  {
    id: 'A1.1',
    section: 'A',
    sectionName: SECTION_NAMES.A,
    code: 'A1.1',
    name: 'Người bệnh được chỉ dẫn, đón tiếp, hướng dẫn rõ ràng, đầy đủ',
    description: 'Bệnh viện thiết lập hệ thống chỉ dẫn trực quan, có nhân viên hướng dẫn nhiệt tình và khu vực chờ tiện nghi cho người bệnh.',
    department: 'Khoa Khám bệnh',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    deadline: '2026-07-15',
    evaluator: 'ThS. Nguyễn Văn Thắng',
    improvementPlan: 'Bổ sung thêm 2 kiosk tự phục vụ lấy số thứ tự tự động và 4 biển chỉ dẫn điện tử tại sảnh chính.',
    evidence: [
      {
        id: 'ev-1',
        name: 'Ảnh chụp sảnh chờ khám bệnh mới nâng cấp',
        description: 'Sảnh chờ có ghế ngồi mới, máy lạnh và màn hình tivi chỉ dẫn.',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
        date: '2026-06-10',
        uploader: 'Khoa Khám bệnh'
      },
      {
        id: 'ev-2',
        name: 'Quy trình đón tiếp người bệnh tại Khoa Khám bệnh',
        description: 'Văn bản quy định luồng di chuyển và trách nhiệm hướng dẫn.',
        type: 'document',
        url: '#',
        date: '2026-06-15',
        uploader: 'Khoa Khám bệnh'
      }
    ]
  },
  {
    id: 'A2.1',
    section: 'A',
    sectionName: SECTION_NAMES.A,
    code: 'A2.1',
    name: 'Cơ sở vật chất, buồng bệnh bảo đảm vệ sinh, tiện nghi cho người bệnh',
    description: 'Bảo đảm buồng bệnh thông thoáng, sạch sẽ, cung cấp đủ nước sạch, nhà vệ sinh đạt chuẩn và các vật dụng cá nhân cần thiết.',
    department: 'Phòng Hành chính quản trị',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    deadline: '2026-06-30',
    evaluator: 'KS. Trần Minh Quang',
    improvementPlan: 'Duy trì bảo dưỡng hệ thống điều hòa định kỳ và bổ sung kiểm tra vệ sinh hàng ngày.',
    evidence: [
      {
        id: 'ev-3',
        name: 'Phiếu kiểm định nhà vệ sinh đạt chuẩn',
        description: 'Đánh giá đạt 95/100 điểm theo tiêu chuẩn vệ sinh của Bộ Y tế.',
        type: 'document',
        url: '#',
        date: '2026-06-25',
        uploader: 'Phòng Hành chính quản trị'
      }
    ]
  },
  {
    id: 'B1.1',
    section: 'B',
    sectionName: SECTION_NAMES.B,
    code: 'B1.1',
    name: 'Bệnh viện bảo đảm nhân lực đáp ứng đầy đủ yêu cầu chuyên môn',
    description: 'Định biên nhân lực phù hợp quy mô, tỷ lệ bác sĩ/điều dưỡng đạt tiêu chuẩn, có lộ trình thu hút và giữ chân nhân tài.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    deadline: '2026-08-30',
    evaluator: 'ThS. Lê Thị Mai',
    improvementPlan: 'Tuyển dụng thêm 5 bác sĩ chuyên khoa II và 12 điều dưỡng trình độ Đại học trở lên.',
    evidence: []
  },
  {
    id: 'B2.2',
    section: 'B',
    sectionName: SECTION_NAMES.B,
    code: 'B2.2',
    name: 'Cải thiện điều kiện làm việc và đời sống cho nhân viên y tế',
    description: 'Cung cấp tủ đồ cá nhân, phòng nghỉ trực tiện nghi, chế độ dinh dưỡng trực đạt chuẩn và các hoạt động thể thao văn nghệ nâng cao đời sống tinh thần.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    deadline: '2026-09-15',
    evaluator: 'ThS. Lê Thị Mai',
    improvementPlan: 'Xây dựng khu căng tin riêng dành cho nhân viên y tế có hỗ trợ giá và bổ sung góc thể thao đa năng.',
    evidence: []
  },
  {
    id: 'C1.1',
    section: 'C',
    sectionName: SECTION_NAMES.C,
    code: 'C1.1',
    name: 'Thiết lập quy trình kỹ thuật chuyên môn đầy đủ và chuẩn hóa',
    description: 'Biên soạn, cập nhật và ban hành đầy đủ phác đồ điều trị, quy trình kỹ thuật điều dưỡng theo hướng dẫn của Bộ Y tế.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    deadline: '2026-07-25',
    evaluator: 'Trương Đặng Huyền Linh',
    improvementPlan: 'Hoàn thiện cập nhật 150 phác đồ điều trị nội khoa mới ban hành từ Bộ Y tế.',
    evidence: [
      {
        id: 'ev-4',
        name: 'Quyết định ban hành phác đồ điều trị năm 2026',
        description: 'Văn bản đóng dấu đỏ của Giám đốc ban hành bộ quy trình kỹ thuật mới.',
        type: 'document',
        url: '#',
        date: '2026-05-20',
        uploader: 'Phòng Kế hoạch tổng hợp'
      }
    ]
  },
  {
    id: 'C2.3',
    section: 'C',
    sectionName: SECTION_NAMES.C,
    code: 'C2.3',
    name: 'Kiểm soát nhiễm khuẩn bệnh viện chặt chẽ, an toàn',
    description: 'Thực hiện giám sát nhiễm khuẩn vết mổ, quy trình tiệt khuẩn dụng cụ nghiêm ngặt, tuân thủ vệ sinh tay đạt tỷ lệ trên 90%.',
    department: 'Khoa Kiểm soát nhiễm khuẩn',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    deadline: '2026-05-30',
    evaluator: 'ĐD. Hồ Thanh Thiên',
    improvementPlan: 'Duy trì các đợt kiểm tra đột xuất tuân thủ rửa tay tại các khoa hồi sức và phòng mổ.',
    evidence: [
      {
        id: 'ev-5',
        name: 'Báo cáo giám sát tỷ lệ tuân thủ vệ sinh tay Q1/2026',
        description: 'Tỷ lệ chung đạt 92.4% đứng đầu khối lâm sàng.',
        type: 'document',
        url: '#',
        date: '2026-04-10',
        uploader: 'Khoa Kiểm soát nhiễm khuẩn'
      }
    ]
  },
  {
    id: 'C3.1',
    section: 'C',
    sectionName: SECTION_NAMES.C,
    code: 'C3.1',
    name: 'Chất lượng hồ sơ bệnh án bảo đảm tính chính xác, khoa học',
    description: 'Hồ sơ bệnh án được ghi chép đầy đủ, rõ ràng, hoàn thành đúng thời hạn quy định, quản lý lưu trữ khoa học bằng bệnh án điện tử.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    deadline: '2026-07-10',
    evaluator: 'Trương Đặng Huyền Linh',
    improvementPlan: 'Tăng cường kiểm thảo bệnh án hàng tuần tại các khoa lâm sàng, giảm thiểu sai sót thiếu chữ ký.',
    evidence: []
  },
  {
    id: 'D1.1',
    section: 'D',
    sectionName: SECTION_NAMES.D,
    code: 'D1.1',
    name: 'Thiết lập hệ thống quản lý chất lượng bệnh viện hiệu quả',
    description: 'Thành lập Hội đồng quản lý chất lượng, mạng lưới quản lý chất lượng hoạt động tích cực, triển khai các đề án cải tiến chất lượng tại từng khoa phòng.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    deadline: '2026-07-20',
    evaluator: 'DS.CKI. Ngô Kiều Quyên',
    improvementPlan: 'Tổ chức tập huấn 5S cho 100% cán bộ nhân viên và tổ chức cuộc thi Đề án Cải tiến chất lượng cấp Bệnh viện.',
    evidence: []
  },
  {
    id: 'D2.4',
    section: 'D',
    sectionName: SECTION_NAMES.D,
    code: 'D2.4', // Standard mapping code is D3.1 in Ministry format but let's keep compatibility with existing ID D2.4
    name: 'Thu thập, phân tích và chủ động báo cáo sự cố y khoa',
    description: 'Có hệ thống phần mềm báo cáo sự cố y khoa tự nguyện không chế tài, tổ chức phân tích nguyên nhân gốc rễ (RCA) các sự cố nghiêm trọng.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    deadline: '2026-06-15',
    evaluator: 'DS.CKI. Ngô Kiều Quyên',
    improvementPlan: 'Khuyến khích các khoa lâm sàng tăng tỷ lệ báo cáo sự cố y khoa tự nguyện suýt xảy ra (near-miss).',
    evidence: [
      {
        id: 'ev-6',
        name: 'Sổ tay hướng dẫn báo cáo sự cố y khoa 2026',
        description: 'Tài liệu hướng dẫn phân loại sự cố từ mức độ 1 đến 9.',
        type: 'document',
        url: '#',
        date: '2026-03-12',
        uploader: 'Phòng Quản lý chất lượng'
      }
    ]
  },
  {
    id: 'D3.1',
    section: 'D',
    sectionName: SECTION_NAMES.D,
    code: 'D3.1',
    name: 'Đánh giá sự hài lòng của người bệnh và nhân viên y tế',
    description: 'Thực hiện khảo sát sự hài lòng định kỳ qua điện thoại, bảng hỏi điện tử, hòm thư góp ý, phân tích và phản hồi cải tiến kịp thời.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    deadline: '2026-07-08',
    evaluator: 'DS.CKI. Ngô Kiều Quyên',
    improvementPlan: 'Lắp đặt 10 tablet khảo sát trực tiếp tại các khu vực làm thủ tục xuất viện.',
    evidence: []
  },
  {
    id: 'E1.1',
    section: 'E',
    sectionName: SECTION_NAMES.E,
    code: 'E1.1',
    name: 'Bảo đảm an toàn sản khoa và chăm sóc trẻ sơ sinh',
    description: 'Đảm bảo quy trình cấp cứu sản khoa, hồi sức sơ sinh, giảm thiểu tai biến sản khoa, đẩy mạnh truyền thông nuôi con bằng sữa mẹ.',
    department: 'Khoa Sản',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    deadline: '2026-08-10',
    evaluator: 'BSCKI. Lê Thanh Thủy',
    improvementPlan: 'Tổ chức lớp đào tạo cập nhật kỹ năng xử trí băng huyết sau sinh cho toàn bộ hộ sinh khoa Sản.',
    evidence: []
  },
  {
    id: 'E2.1',
    section: 'E',
    sectionName: SECTION_NAMES.E,
    code: 'E2.1',
    name: 'Bảo đảm an toàn và chất lượng điều trị nhi khoa',
    description: 'Cơ sở hạ tầng thân thiện với trẻ em, phác đồ cấp cứu nhi khoa rõ ràng, hạn chế lây nhiễm chéo trong buồng bệnh nhi.',
    department: 'Khoa Nhi',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    deadline: '2026-06-20',
    evaluator: 'BSCKI. Vũ Quốc Đạt',
    improvementPlan: 'Sắp xếp khu vui chơi mini cho trẻ em điều trị nội trú tại sảnh tầng 3.',
    evidence: [
      {
        id: 'ev-7',
        name: 'Ảnh chụp khu vui chơi thiếu nhi tại Khoa Nhi',
        description: 'Khu vực an toàn có thảm xốp và đồ chơi vận động nhẹ nhàng.',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=600',
        date: '2026-06-18',
        uploader: 'Khoa Nhi'
      }
    ]
  }
];

// Raw definition of all 83 criteria as specified by MoH (Vietnamese Ministry of Health)
export const CRITERIA_METADATA: {
  code: string;
  section: 'A' | 'B' | 'C' | 'D' | 'E';
  name: string;
  description: string;
  department: string;
  targetLevel: number;
  currentLevel: number;
  status: Criterion['status'];
  evaluator: string;
}[] = [
  // --- SECTION A: HƯỚNG VÀO NGƯỜI BỆNH (19 criteria) ---
  {
    code: 'A1.1',
    section: 'A',
    name: 'Người bệnh được chỉ dẫn, đón tiếp, hướng dẫn rõ ràng, đầy đủ',
    description: 'Thiết lập hệ thống chỉ dẫn trực quan, có nhân viên hướng dẫn đón tiếp nhiệt tình và khu vực chờ rộng rãi, tiện nghi.',
    department: 'Khoa Khám bệnh',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. Nguyễn Văn Thắng'
  },
  {
    code: 'A1.2',
    section: 'A',
    name: 'Người bệnh làm thủ tục khám bệnh và chờ khám trong môi trường thuận tiện',
    description: 'Giảm thiểu thời gian chờ đợi, sắp xếp các bàn tiếp nhận khoa học, cung cấp hệ thống số thứ tự tự động và nước uống miễn phí.',
    department: 'Khoa Khám bệnh',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. Nguyễn Văn Thắng'
  },
  {
    code: 'A1.3',
    section: 'A',
    name: 'Người bệnh nội trú được làm thủ tục nhập viện, chuyển khoa và xuất viện thuận tiện',
    description: 'Quy trình tiếp nhận nội trú nhanh gọn, hồ sơ bàn giao đầy đủ, hỗ trợ xuất viện nhanh chóng và rõ ràng về tài chính.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'A1.4',
    section: 'A',
    name: 'Người bệnh được hưởng các chế độ ưu tiên khi khám bệnh, chữa bệnh',
    description: 'Thực hiện đúng quy định ưu tiên đối với trẻ em dưới 6 tuổi, người già trên 80 tuổi, người khuyết tật nặng và phụ nữ mang thai.',
    department: 'Khoa Khám bệnh',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'ThS. Nguyễn Văn Thắng'
  },
  {
    code: 'A2.1',
    section: 'A',
    name: 'Cơ sở vật chất, buồng bệnh bảo đảm vệ sinh, tiện nghi cho người bệnh',
    description: 'Buồng bệnh bảo đảm thông thoáng, chiếu sáng tốt, ga gối sạch sẽ, cung cấp đủ tủ đầu giường và các vật dụng sinh hoạt.',
    department: 'Phòng Hành chính quản trị',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'KS. Trần Minh Quang'
  },
  {
    code: 'A2.2',
    section: 'A',
    name: 'Cung cấp đầy đủ nước sạch và có nhà vệ sinh bệnh viện đạt chuẩn',
    description: 'Nhà vệ sinh sạch sẽ, không mùi hôi, đầy đủ nước sạch, xà phòng rửa tay, giấy vệ sinh và có lối đi riêng cho người tàn tật.',
    department: 'Phòng Hành chính quản trị',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'KS. Trần Minh Quang'
  },
  {
    code: 'A2.3',
    section: 'A',
    name: 'Người bệnh và người nhà được cung cấp các dịch vụ phi y tế đầy đủ, tiện lợi',
    description: 'Có căng tin phục vụ ăn uống bảo đảm vệ sinh an toàn thực phẩm, siêu thị mini bán nhu yếu phẩm và dịch vụ giặt là thuận tiện.',
    department: 'Phòng Hành chính quản trị',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'KS. Trần Minh Quang'
  },
  {
    code: 'A2.4',
    section: 'A',
    name: 'Bảo đảm an ninh, trật tự, phòng chống trộm cắp và cháy nổ',
    description: 'Hệ thống camera giám sát hoạt động 24/7, có đội ngũ bảo vệ chuyên nghiệp tuần tra liên tục, trang bị đầy đủ thiết bị PCCC.',
    department: 'Phòng Hành chính quản trị',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'KS. Trần Minh Quang'
  },
  {
    code: 'A2.5',
    section: 'A',
    name: 'Có phòng chờ, ghế ngồi và các phương tiện phục vụ người nhà người bệnh',
    description: 'Bố trí khu vực chờ riêng biệt cho người nhà tại khoa Hồi sức tích cực, phòng mổ với ghế ngồi thoải mái và hệ thống màn hình báo tin.',
    department: 'Phòng Hành chính quản trị',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'KS. Trần Minh Quang'
  },
  {
    code: 'A2.6',
    section: 'A',
    name: 'Hệ thống xe lăn, cáng cáu, phương tiện vận chuyển người bệnh thuận lợi',
    description: 'Cung cấp đầy đủ xe lăn, cáng tại sảnh tiếp đón và các khoa lâm sàng, có dốc thoai thoải cho xe lăn và thang máy vận chuyển đạt chuẩn.',
    department: 'Phòng Hành chính quản trị',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'KS. Trần Minh Quang'
  },
  {
    code: 'A3.1',
    section: 'A',
    name: 'Người bệnh được tôn trọng quyền riêng tư và các quyền hợp pháp',
    description: 'Thực hiện nghiêm túc việc che rèm khi thăm khám, bảo mật thông tin hồ sơ bệnh án và tạo điều kiện cho người bệnh tham gia quyết định điều trị.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'A3.2',
    section: 'A',
    name: 'Công khai thông tin, quy định, giá dịch vụ và các chế độ chính sách',
    description: 'Bảng giá viện phí công khai rõ ràng tại sảnh đóng tiền, bảng thông tin quyền lợi BHYT hiển thị chi tiết, cung cấp hóa đơn đầy đủ.',
    department: 'Phòng Tài chính kế toán',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    evaluator: 'KT. Lâm Hồng Yến'
  },
  {
    code: 'A3.3',
    section: 'A',
    name: 'Người bệnh được tư vấn, giáo dục sức khỏe và hướng dẫn phòng bệnh',
    description: 'Nhân viên y tế thực hiện tư vấn chế độ dinh dưỡng, dùng thuốc khi ra viện và phát tờ rơi hướng dẫn phòng chống các bệnh truyền nhiễm.',
    department: 'Phòng Điều dưỡng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. ĐD. Trương Thanh Phong'
  },
  {
    code: 'A3.4',
    section: 'A',
    name: 'Giải quyết kịp thời các thắc mắc, kiến nghị và khiếu nại của người bệnh',
    description: 'Thiết lập đường dây nóng hoạt động 24/24, hòm thư góp ý được mở định kỳ hàng tuần, giải quyết khiếu nại trong thời hạn quy định.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'A4.1',
    section: 'A',
    name: 'Khảo sát ý kiến người bệnh ngoại trú về sự hài lòng',
    description: 'Tổ chức phát phiếu khảo sát độc lập hàng tháng, phân tích phản hồi để khắc phục các hạn chế tại Khoa Khám bệnh.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'A4.2',
    section: 'A',
    name: 'Khảo sát ý kiến người bệnh nội trú về sự hài lòng',
    description: 'Khảo sát người bệnh trước khi ra viện bằng biểu mẫu chuẩn của Bộ Y tế, tính tỷ lệ hài lòng chung và theo từng nhóm chỉ số.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'A4.3',
    section: 'A',
    name: 'Khảo sát ý kiến của người nhà người bệnh nhi khoa về sự hài lòng',
    description: 'Tập trung khảo sát các phụ huynh có con điều trị tại Khoa Nhi về thái độ phục vụ và cơ sở vật chất chuyên biệt.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'A4.4',
    section: 'A',
    name: 'Thực hiện cải tiến chất lượng dựa trên phản hồi của người bệnh',
    description: 'Có bằng chứng về việc cải tiến cụ thể như: bổ sung quạt, điều hòa, rút ngắn thủ tục thanh toán sau khi nhận được phản ánh.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'A4.5',
    section: 'A',
    name: 'Đo lường, giám sát và công khai chỉ số hài lòng của người bệnh',
    description: 'Đăng tải kết quả khảo sát hài lòng lên website bệnh viện và bảng tin nội bộ, báo cáo đầy đủ về Sở Y tế định kỳ.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },

  // --- SECTION B: PHÁT TRIỂN NGUỒN NHÂN LỰC (14 criteria) ---
  {
    code: 'B1.1',
    section: 'B',
    name: 'Bệnh viện bảo đảm nhân lực đáp ứng đầy đủ yêu cầu chuyên môn',
    description: 'Định biên nhân lực phù hợp quy mô giường bệnh, bảo đảm tỷ lệ bác sĩ/điều dưỡng đạt tiêu chuẩn quốc gia.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B1.2',
    section: 'B',
    name: 'Cơ cấu chức danh nghề nghiệp, vị trí việc làm hợp lý, rõ ràng',
    description: 'Xây dựng bản mô tả công việc chi tiết cho từng vị trí, sắp xếp nhân viên đúng chuyên môn đào tạo.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B2.1',
    section: 'B',
    name: 'Nhân viên y tế được đào tạo, bồi dưỡng liên tục về chuyên môn',
    description: 'Tổ chức các khóa học chuyên môn kỹ thuật mới, cử y bác sĩ đi đào tạo sau đại học và cập nhật kiến thức y khoa liên tục (CME).',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B2.2',
    section: 'B',
    name: 'Cải thiện điều kiện làm việc và đời sống cho nhân viên y tế',
    description: 'Đầu tư phòng nghỉ trực đầy đủ tiện nghi, cung cấp suất ăn trực bảo đảm dinh dưỡng, trang bị phòng tập thể thao giải trí.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B2.3',
    section: 'B',
    name: 'Bảo đảm các chế độ chính sách, phụ cấp độc hại, bảo hộ lao động',
    description: 'Chi trả đầy đủ phụ cấp ưu đãi nghề, phụ cấp độc hại, cung cấp trang phục bảo hộ y tế đạt chuẩn và kiểm định môi trường làm việc.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B2.4',
    section: 'B',
    name: 'Đánh giá hiệu quả công việc và có chế độ khen thưởng xứng đáng',
    description: 'Áp dụng chỉ số KPI đánh giá thi đua hàng tháng công bằng, có chính sách thưởng hiệu quả điều trị và thái độ phục vụ.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B2.5',
    section: 'B',
    name: 'Chăm sóc sức khỏe định kỳ và bảo đảm an toàn cho nhân viên y tế',
    description: 'Tổ chức khám sức khỏe định kỳ hàng năm cho toàn bộ nhân viên, tiêm ngừa vắc xin phòng bệnh đầy đủ và phòng chống phơi nhiễm.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B3.1',
    section: 'B',
    name: 'Có kế hoạch quy hoạch, bổ nhiệm, luân chuyển cán bộ khoa học',
    description: 'Xây dựng nguồn cán bộ kế cận minh bạch, tổ chức thi tuyển chức danh quản lý công khai, luân chuyển cán bộ hợp lý.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B3.2',
    section: 'B',
    name: 'Thu hút, tuyển dụng nguồn nhân lực chất lượng cao',
    description: 'Ban hành chính sách đãi ngộ thu hút phó giáo sư, tiến sĩ, bác sĩ nội trú về công tác tại bệnh viện.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 5,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B3.3',
    section: 'B',
    name: 'Đào tạo kỹ năng mềm, giao tiếp ứng xử cho nhân viên y tế',
    description: 'Mở các lớp bồi dưỡng kỹ năng giao tiếp ứng xử, giải quyết khủng hoảng tâm lý người bệnh cho điều dưỡng và bác sĩ trẻ.',
    department: 'Phòng Điều dưỡng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. ĐD. Trương Thanh Phong'
  },
  {
    code: 'B3.4',
    section: 'B',
    name: 'Phát huy sáng kiến, đề tài nghiên cứu khoa học của nhân viên',
    description: 'Hỗ trợ kinh phí cho các nghiên cứu cấp cơ sở, có giải thưởng cho các sáng kiến cải tiến kỹ thuật mang lại giá trị thực tiễn.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'B4.1',
    section: 'B',
    name: 'Xây dựng văn hóa bệnh viện, giao tiếp ứng xử chuẩn mực',
    description: 'Phát động phong trào "Đổi mới phong cách thái độ phục vụ", cam kết không gây phiền hà, sách nhiễu người bệnh.',
    department: 'Phòng Điều dưỡng',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'ThS. ĐD. Trương Thanh Phong'
  },
  {
    code: 'B4.2',
    section: 'B',
    name: 'Nhân viên tuân thủ đạo đức nghề nghiệp, không tiêu cực',
    description: 'Ký cam kết không nhận phong bì, thực hiện nghiêm 12 điều y đức của Bộ Y tế, xử lý nghiêm minh các vi phạm.',
    department: 'Phòng Tổ chức cán bộ',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    evaluator: 'ThS. Lê Thị Mai'
  },
  {
    code: 'B4.3',
    section: 'B',
    name: 'Thiết lập hệ thống giám sát và đánh giá văn hóa ứng xử',
    description: 'Kiểm tra đột xuất qua camera sảnh chờ, đánh giá qua khảo sát ẩn danh và phản ánh từ đường dây nóng bệnh viện.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },

  // --- SECTION C: HOẠT ĐỘNG CHUYÊN MÔN (26 criteria) ---
  {
    code: 'C1.1',
    section: 'C',
    name: 'Thiết lập hệ thống phác đồ điều trị và quy trình kỹ thuật đầy đủ',
    description: 'Biên soạn, phê duyệt và ban hành đầy đủ phác đồ điều trị của các chuyên khoa theo quy định Bộ Y tế.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'C1.2',
    section: 'C',
    name: 'Tuân thủ và giám sát thực hiện quy trình chuyên môn kỹ thuật',
    description: 'Kiểm tra hồ sơ bệnh án định kỳ, đánh giá mức độ tuân thủ phác đồ điều trị của bác sĩ điều trị lâm sàng.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'C2.1',
    section: 'C',
    name: 'Bảo đảm cung ứng thuốc đầy đủ, có chất lượng và kịp thời',
    description: 'Tổ chức đấu thầu thuốc công khai, bảo đảm không xảy ra tình trạng thiếu thuốc phục vụ công tác điều trị.',
    department: 'Khoa Dược',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'DS. Trịnh Nhựt Minh'
  },
  {
    code: 'C2.2',
    section: 'C',
    name: 'Quản lý tốt kho dược, bảo quản thuốc đạt tiêu chuẩn GSP',
    description: 'Bảo quản thuốc đúng điều kiện nhiệt độ, độ ẩm quy định, có tủ lạnh chuyên dụng theo dõi nhiệt độ tự động 24/24.',
    department: 'Khoa Dược',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    evaluator: 'DS. Trịnh Nhựt Minh'
  },
  {
    code: 'C2.3',
    section: 'C',
    name: 'Hoạt động dược lâm sàng và thông tin thuốc hiệu quả, an toàn',
    description: 'Dược sĩ lâm sàng tham gia đi buồng cùng bác sĩ chuyên khoa, tư vấn sử dụng thuốc và cập nhật thông tin thuốc định kỳ.',
    department: 'Khoa Dược',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'DS. Trịnh Nhựt Minh'
  },
  {
    code: 'C2.4',
    section: 'C',
    name: 'Giám sát kê đơn thuốc, sử dụng kháng sinh hợp lý và an toàn',
    description: 'Triển khai chương trình quản lý sử dụng kháng sinh (AMS), giảm tỷ lệ kháng thuốc và chi phí điều trị không cần thiết.',
    department: 'Khoa Dược',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'DS. Trịnh Nhựt Minh'
  },
  {
    code: 'C2.5',
    section: 'C',
    name: 'Theo dõi, báo cáo phản ứng có hại của thuốc (ADR) kịp thời',
    description: 'Phát hiện nhanh và báo cáo đầy đủ các trường hợp tai biến do sử dụng thuốc lên Trung tâm DI & ADR Quốc gia.',
    department: 'Khoa Dược',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'DS. Trịnh Nhựt Minh'
  },
  {
    code: 'C2.6',
    section: 'C',
    name: 'Hội đồng Thuốc và Điều trị hoạt động hiệu quả, đúng quy chế',
    description: 'Họp định kỳ thảo luận lựa chọn danh mục thuốc bệnh viện, giải quyết các khó khăn trong sử dụng thuốc chuyên sâu.',
    department: 'Khoa Dược',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'DS. Trịnh Nhựt Minh'
  },
  {
    code: 'C3.1',
    section: 'C',
    name: 'Chất lượng hồ sơ bệnh án bảo đảm tính chính xác, khoa học',
    description: 'Ghi chép bệnh án đầy đủ, chữ viết rõ ràng, có chữ ký của người khám, sắp xếp hồ sơ khoa học bằng bệnh án điện tử.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'C3.2',
    section: 'C',
    name: 'Quy trình hội chẩn nghiêm túc, đúng quy định, hiệu quả',
    description: 'Hội chẩn kịp thời các ca bệnh khó, chuyển khoa, có sự tham gia của các chuyên khoa liên quan và ghi biên bản đầy đủ.',
    department: 'Khoa Nội tổng hợp',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'C4.1',
    section: 'C',
    name: 'Có tổ chức hệ thống kiểm soát nhiễm khuẩn bệnh viện đầy đủ',
    description: 'Thành lập Hội đồng và Khoa Kiểm soát nhiễm khuẩn độc lập, bảo đảm nguồn nhân lực được đào tạo chuyên môn bài bản.',
    department: 'Khoa Kiểm soát nhiễm khuẩn',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    evaluator: 'ĐD. Hồ Thanh Thiên'
  },
  {
    code: 'C4.2',
    section: 'C',
    name: 'Thực hiện giám sát nhiễm khuẩn bệnh viện và vệ sinh tay chặt chẽ',
    description: 'Đo lường tỷ lệ tuân thủ vệ sinh tay của nhân viên y tế tại các khoa hồi sức, phòng mổ đạt mục tiêu trên 90%.',
    department: 'Khoa Kiểm soát nhiễm khuẩn',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'ĐD. Hồ Thanh Thiên'
  },
  {
    code: 'C4.3',
    section: 'C',
    name: 'Bảo đảm vô khuẩn dụng cụ y tế và vệ sinh môi trường bệnh viện',
    description: 'Quy trình hấp sấy, đóng gói tiệt khuẩn tập trung nghiêm ngặt, kiểm tra định kỳ vi sinh vật sảnh, buồng mổ đạt tiêu chuẩn.',
    department: 'Khoa Kiểm soát nhiễm khuẩn',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'ĐD. Hồ Thanh Thiên'
  },
  {
    code: 'C5.1',
    section: 'C',
    name: 'Hệ thống quản lý chất lượng phòng xét nghiệm đạt tiêu chuẩn',
    description: 'Áp dụng quản lý chất lượng phòng xét nghiệm theo tiêu chuẩn ISO 15189 hoặc Quyết định 2429 của Bộ Y tế.',
    department: 'Khoa Xét nghiệm',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'CKI. XN. Bùi Hoàng Minh'
  },
  {
    code: 'C5.2',
    section: 'C',
    name: 'Thực hiện nội kiểm và ngoại kiểm xét nghiệm đầy đủ, chính xác',
    description: 'Chạy mẫu nội kiểm hàng ngày trước khi thực hiện xét nghiệm cho người bệnh, tham gia đầy đủ các chương trình ngoại kiểm quốc gia.',
    department: 'Khoa Xét nghiệm',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'CKI. XN. Bùi Hoàng Minh'
  },
  {
    code: 'C6.1',
    section: 'C',
    name: 'Bảo đảm chất lượng chẩn đoán hình ảnh và thăm dò chức năng',
    description: 'Hình ảnh chụp rõ nét, kết quả đọc chính xác, quy trình siêu âm, nội soi an toàn và bảo mật hình ảnh người bệnh.',
    department: 'Khoa CĐHA-TDCN',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'BS. CKI. Trần Lê Dung'
  },
  {
    code: 'C6.2',
    section: 'C',
    name: 'An toàn bức xạ và kiểm định máy móc định kỳ đạt chuẩn',
    description: 'Phòng chụp X-quang, CT được ốp chì chống tia xạ đúng tiêu chuẩn, trang bị liều kế cho kỹ thuật viên và kiểm định máy hàng năm.',
    department: 'Phòng Vật tư - Trang thiết bị y tế',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    evaluator: 'KS. Nguyễn Hoàng Nam'
  },
  {
    code: 'C7.1',
    section: 'C',
    name: 'Thiết lập hệ thống dinh dưỡng, tiết chế lâm sàng đạt chuẩn',
    description: 'Thực hiện sàng lọc dinh dưỡng cho người bệnh khi nhập viện, xây dựng thực đơn bệnh lý đặc thù và cung cấp suất ăn y tế tận giường.',
    department: 'Khoa Dinh dưỡng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'BS. Nguyễn Thùy Linh'
  },
  {
    code: 'C7.2',
    section: 'C',
    name: 'Bảo đảm an toàn thực phẩm trong bệnh viện tuyệt đối',
    description: 'Kiểm tra chặt chẽ nguồn gốc thực phẩm của căng tin, lưu mẫu thức ăn hàng ngày 24 giờ, bảo đảm không xảy ra ngộ độc thực phẩm.',
    department: 'Khoa Dinh dưỡng',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'BS. Nguyễn Thùy Linh'
  },
  {
    code: 'C8.1',
    section: 'C',
    name: 'Năng lực cấp cứu, hồi sức tích cực đáp ứng yêu cầu khẩn cấp',
    description: 'Nhân viên cấp cứu sử dụng thành thạo các máy sốc điện, máy thở, quy trình phân loại bệnh nhân cấp cứu (Triage) nhanh chóng.',
    department: 'Khoa Cấp cứu',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'ThS. Nguyễn Văn Hải'
  },
  {
    code: 'C8.2',
    section: 'C',
    name: 'Đầy đủ trang thiết bị cấp cứu và xe cứu thương sẵn sàng',
    description: 'Xe cứu thương trang bị đầy đủ oxy, máy hút đờm, vali cấp cứu ngoại viện hoạt động ổn định, kíp trực cấp cứu sẵn sàng 24/7.',
    department: 'Khoa Cấp cứu',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'ThS. Nguyễn Văn Hải'
  },
  {
    code: 'C9.1',
    section: 'C',
    name: 'Bảo đảm an toàn phẫu thuật và kiểm soát tai biến gây mê hồi sức',
    description: 'Áp dụng nghiêm ngặt Bảng kiểm an toàn phẫu thuật (Surgical Safety Checklist) của WHO trước, trong và sau khi mổ.',
    department: 'Khoa Ngoại PT-GMHS',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'BS. CKII. Mai Quang Hiệp'
  },
  {
    code: 'C9.2',
    section: 'C',
    name: 'Quy trình bàn giao người bệnh trước và sau mổ chặt chẽ',
    description: 'Bàn giao chi tiết tình trạng người bệnh, thuốc đã dùng và hồ sơ bệnh án giữa khoa lâm sàng, phòng mổ và khu hồi tỉnh.',
    department: 'Khoa Ngoại PT-GMHS',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'BS. CKII. Mai Quang Hiệp'
  },
  {
    code: 'C10.1',
    section: 'C',
    name: 'Thực hiện chăm sóc người bệnh toàn diện theo quy định',
    description: 'Bảo đảm điều dưỡng thực hiện đầy đủ các chăm sóc vệ sinh, dinh dưỡng, thay băng đối với người bệnh nặng cấp độ I.',
    department: 'Phòng Điều dưỡng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. ĐD. Trương Thanh Phong'
  },
  {
    code: 'C10.2',
    section: 'C',
    name: 'Tuân thủ quy trình kỹ thuật điều dưỡng và an toàn người bệnh',
    description: 'Thực hiện đúng quy trình kỹ thuật tiêm thuốc, truyền dịch, phòng chống nhầm lẫn người bệnh bằng vòng định danh.',
    department: 'Phòng Điều dưỡng',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'ThS. ĐD. Trương Thanh Phong'
  },
  {
    code: 'C10.3',
    section: 'C',
    name: 'Ghi chép hồ sơ điều dưỡng đầy đủ, rõ ràng và trung thực',
    description: 'Phiếu theo dõi chức năng sống, phiếu chăm sóc được ghi chép kịp thời, phản ánh đúng diễn biến của người bệnh.',
    department: 'Phòng Điều dưỡng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'ThS. ĐD. Trương Thanh Phong'
  },

  // --- SECTION D: CẢI TIẾN CHẤT LƯỢNG (20 criteria) ---
  {
    code: 'D1.1',
    section: 'D',
    name: 'Thiết lập hệ thống quản lý chất lượng bệnh viện hiệu quả',
    description: 'Thành lập Phòng Quản lý chất lượng chuyên trách, mạng lưới cộng tác viên quản lý chất lượng tại tất cả khoa phòng.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D1.2',
    section: 'D',
    name: 'Xây dựng kế hoạch và triển khai đề án cải tiến chất lượng',
    description: 'Mỗi khoa phòng triển khai tối thiểu 01 đề án cải tiến chất lượng hàng năm giải quyết vấn đề ưu tiên tại khoa.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D1.3',
    section: 'D',
    name: 'Đào tạo, tập huấn kiến thức quản lý chất lượng cho nhân viên',
    description: 'Tập huấn về công cụ quản lý chất lượng (PDCA, 5S, xương cá), nâng cao nhận thức cho toàn bộ cán bộ nhân viên.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D2.1',
    section: 'D',
    name: 'Tự đánh giá chất lượng bệnh viện khách quan và trung thực',
    description: 'Thành lập đoàn tự đánh giá định kỳ hàng quý, đánh giá đúng thực chất theo 83 tiêu chí của Bộ Y tế.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D2.2',
    section: 'D',
    name: 'Công khai kết quả đánh giá chất lượng và cải tiến liên tục',
    description: 'Trình bày kết quả đánh giá trong các cuộc họp giao ban, xác định nguyên nhân và đưa ra hành động khắc phục cụ thể.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D3.1',
    section: 'D',
    name: 'Thu thập, phân tích và chủ động báo cáo sự cố y khoa tự nguyện',
    description: 'Xây dựng phần mềm báo cáo sự cố không phạt, tạo văn hóa an toàn cởi mở nhằm học hỏi từ các sai sót.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D3.2',
    section: 'D',
    name: 'Phân tích nguyên nhân gốc rễ và khắc phục sự cố y khoa',
    description: 'Họp hội đồng chuyên môn phân tích nguyên nhân gốc rễ (RCA) đối với các sự cố nghiêm trọng, ban hành quy trình phòng ngừa.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D3.3',
    section: 'D',
    name: 'Xây dựng và thực hiện các quy trình phòng ngừa sai sót chuyên môn',
    description: 'Xác định các vùng nguy cơ cao (nhầm lẫn thuốc, nhầm lẫn người bệnh, té ngã), ban hành quy trình rào chắn an toàn.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'D3.4',
    section: 'D',
    name: 'Ứng dụng công nghệ thông tin trong quản lý chất lượng bệnh viện',
    description: 'Phát triển hệ thống phần mềm HIS, LIS, PACS đồng bộ, số hóa các báo cáo và biểu mẫu đánh giá chỉ số chất lượng.',
    department: 'Phòng Công nghệ thông tin',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'KS. Trần Như Công'
  },
  {
    code: 'D3.5',
    section: 'D',
    name: 'Triển khai hiệu quả mô hình 5S tại tất cả khoa phòng',
    description: 'Sắp xếp hồ sơ, dụng cụ gọn gàng, dán nhãn định vị trực quan giúp giảm thời gian tìm kiếm và hạn chế sai sót.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D3.6',
    section: 'D',
    name: 'Thực hiện các nghiên cứu khoa học ứng dụng cải tiến chất lượng',
    description: 'Nghiên cứu đánh giá sự hài lòng, phân tích thời gian chờ khám, nghiên cứu tỷ lệ nhiễm khuẩn vết mổ đưa ra giải pháp cải tiến.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'D3.7',
    section: 'D',
    name: 'Đo lường và giám sát các chỉ số chất lượng lâm sàng chủ yếu',
    description: 'Theo dõi tỷ lệ người bệnh quay lại cấp cứu trong 24 giờ, tỷ lệ tử vong, tỷ lệ nhiễm khuẩn bệnh viện để kiểm soát chất lượng điều trị.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D3.8',
    section: 'D',
    name: 'Đánh giá và cải tiến quy trình khám bệnh giảm thời gian chờ',
    description: 'Tái cấu trúc luồng di chuyển tại Khoa Khám bệnh, giảm số bước làm thủ tục hành chính, số hóa thanh toán.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D3.9',
    section: 'D',
    name: 'Quản lý tốt rác thải y tế và bảo vệ môi trường xanh sạch đẹp',
    description: 'Phân loại chất thải rắn y tế tại nguồn chính xác, thu gom và lưu trữ đúng quy định, trồng cây xanh tạo cảnh quan.',
    department: 'Khoa Kiểm soát nhiễm khuẩn',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'ĐD. Hồ Thanh Thiên'
  },
  {
    code: 'D3.10',
    section: 'D',
    name: 'Có hệ thống xử lý nước thải y tế vận hành liên tục đạt chuẩn',
    description: 'Hệ thống xử lý nước thải y tế hoạt động ổn định, kiểm định chất lượng nước thải định kỳ đạt tiêu chuẩn môi trường loại A.',
    department: 'Phòng Hành chính quản trị',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    evaluator: 'KS. Trần Minh Quang'
  },
  {
    code: 'D3.11',
    section: 'D',
    name: 'Thiết lập hệ thống điện dự phòng bảo đảm hoạt động liên tục',
    description: 'Máy phát điện công suất lớn tự động khởi động sau dưới 15 giây khi mất điện, có hệ thống UPS dự phòng tại các phòng mổ, hồi sức.',
    department: 'Phòng Hành chính quản trị',
    targetLevel: 5,
    currentLevel: 5,
    status: 'Đã hoàn thành',
    evaluator: 'KS. Trần Minh Quang'
  },
  {
    code: 'D3.12',
    section: 'D',
    name: 'Phòng ngừa và ứng phó thảm họa, tai nạn khẩn cấp hiệu quả',
    description: 'Xây dựng phương án cấp cứu hàng loạt, diễn tập PCCC và ứng phó sự cố hóa chất định kỳ hàng năm.',
    department: 'Phòng Kế hoạch tổng hợp',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'Trương Đặng Huyền Linh'
  },
  {
    code: 'D3.13',
    section: 'D',
    name: 'Hợp tác quốc tế và trao đổi kinh nghiệm quản lý chất lượng',
    description: 'Liên kết trao đổi chuyên môn với các bệnh viện tiên tiến trong khu vực, áp dụng các tiêu chuẩn chất lượng quốc tế.',
    department: 'Phòng Quản lý chất lượng',
    targetLevel: 3,
    currentLevel: 2,
    status: 'Chưa thực hiện',
    evaluator: 'DS.CKI. Ngô Kiều Quyên'
  },
  {
    code: 'D3.14',
    section: 'D',
    name: 'Xây dựng bệnh viện thông minh, không dùng tiền mặt',
    description: 'Triển khai thanh toán viện phí qua QR code, thẻ ngân hàng, máy đóng tiền tự động nhằm nâng cao tính minh bạch và rút ngắn thời gian.',
    department: 'Phòng Tài chính kế toán',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'KT. Lâm Hồng Yến'
  },
  {
    code: 'D3.15',
    section: 'D',
    name: 'Đo lường hiệu quả kinh tế y tế và tối ưu chi phí vận hành',
    description: 'Phân tích cơ cấu chi phí điều trị lâm sàng, tiết kiệm năng lượng, vật tư tiêu hao để giảm bớt gánh nặng tài chính cho người bệnh.',
    department: 'Phòng Tài chính kế toán',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'KT. Lâm Hồng Yến'
  },

  // --- SECTION E: TIÊU CHÍ ĐẶC THÙ (4 criteria) ---
  {
    code: 'E1.1',
    section: 'E',
    name: 'Bảo đảm an toàn sản khoa và chăm sóc tốt trẻ sơ sinh',
    description: 'Thực hiện quy trình da kề da ngay sau sinh, kẹp dây rốn muộn, hồi sức sơ sinh tại phòng đẻ và không có tai biến nghiêm trọng.',
    department: 'Khoa Sản',
    targetLevel: 5,
    currentLevel: 4,
    status: 'Đang thực hiện',
    evaluator: 'BSCKI. Lê Thanh Thủy'
  },
  {
    code: 'E1.2',
    section: 'E',
    name: 'Triển khai kỹ thuật cao trong sản phụ khoa nâng cao chất lượng',
    description: 'Áp dụng phẫu thuật nội soi sản khoa tiên tiến, chẩn đoán trước sinh và sàng lọc dị tật bẩm sinh sơ sinh hiệu quả.',
    department: 'Khoa Sản',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'BSCKI. Lê Thanh Thủy'
  },
  {
    code: 'E2.1',
    section: 'E',
    name: 'Bảo đảm an toàn và chất lượng điều trị tốt cho nhi khoa',
    description: 'Có đầy đủ phác đồ cấp cứu sốc phản vệ, phác đồ điều trị các bệnh nhi khoa phổ biến, bảo đảm đủ giường bệnh tránh nằm ghép.',
    department: 'Khoa Nhi',
    targetLevel: 4,
    currentLevel: 4,
    status: 'Đã hoàn thành',
    evaluator: 'BSCKI. Vũ Quốc Đạt'
  },
  {
    code: 'E2.2',
    section: 'E',
    name: 'Thiết lập môi trường điều trị thân thiện, vui chơi cho trẻ em',
    description: 'Sắp xếp góc vui chơi an toàn có tranh vẽ sinh động trên tường các buồng bệnh, tạo tâm lý thoải mái cho trẻ khi điều trị.',
    department: 'Khoa Nhi',
    targetLevel: 4,
    currentLevel: 3,
    status: 'Đang thực hiện',
    evaluator: 'BSCKI. Vũ Quốc Đạt'
  }
];

// Helper to generate the combined list of all 83 criteria
const generateCriteria = (): Criterion[] => {
  return CRITERIA_METADATA.map((meta) => {
    // Check if we have a highly detailed mock item defined
    // Handle special edge cases if needed
    const detailed = DETAILED_CRITERIA.find((d) => d.code === meta.code);
    if (detailed) {
      return detailed;
    }

    // Otherwise, generate a clean default object
    return {
      id: meta.code,
      section: meta.section,
      sectionName: SECTION_NAMES[meta.section],
      code: meta.code,
      name: meta.name,
      description: meta.description,
      department: meta.department,
      targetLevel: meta.targetLevel,
      currentLevel: meta.currentLevel,
      status: meta.status,
      deadline: meta.status === 'Đã hoàn thành' ? '2026-06-15' : '2026-12-31',
      evaluator: meta.evaluator,
      improvementPlan: meta.status === 'Đã hoàn thành' 
        ? `Duy trì và củng cố kết quả đạt được của tiêu chí ${meta.code} trong các đợt kiểm tra tiếp theo.`
        : `Xây dựng kế hoạch cải tiến cụ thể, hoàn thiện các tài liệu minh chứng và tập huấn nhân lực phụ trách tiêu chí ${meta.code}.`,
      evidence: []
    };
  });
};

export const INITIAL_CRITERIA: Criterion[] = generateCriteria();

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'not-1',
    title: 'Sắp đến hạn hoàn thành tiêu chí D3.1',
    message: 'Tiêu chí "Đánh giá sự hài lòng của người bệnh và nhân viên y tế" do Phòng Quản lý chất lượng phụ trách có hạn chót là 2026-07-08 (còn 5 ngày). Vui lòng cập nhật tiến độ.',
    timestamp: '2026-07-03T08:00:00Z',
    isRead: false,
    type: 'warning',
    criterionId: 'D3.1'
  },
  {
    id: 'not-2',
    title: 'Cần cập nhật bệnh án điện tử cho tiêu chí C3.1',
    message: 'Tiêu chí "Chất lượng hồ sơ bệnh án bảo đảm tính chính xác, khoa học" do Phòng Kế hoạch tổng hợp phụ trách còn 7 ngày để hoàn thành báo cáo minh chứng bổ sung.',
    timestamp: '2026-07-02T10:30:00Z',
    isRead: false,
    type: 'alert',
    criterionId: 'C3.1'
  },
  {
    id: 'not-3',
    title: 'Tiêu chí A2.1 đã được duyệt Đã Hoàn Thành',
    message: 'Ban Giám đốc đã duyệt minh chứng và cập nhật trạng thái Đã hoàn thành cho tiêu chí "Cơ sở vật chất, buồng bệnh bảo đảm vệ sinh".',
    timestamp: '2026-07-01T14:15:00Z',
    isRead: true,
    type: 'success',
    criterionId: 'A2.1'
  }
];

export const INITIAL_STAFF: StaffMember[] = [
  // Khoa Cấp cứu (14 members)
  { id: 'st-cc-1', name: 'ThS. BS. Hứa Quốc Toàn', dob: '15/01/1988', role: 'Phó trưởng khoa', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-2', name: 'CN. Trần Quốc Thường', dob: '30/01/1993', role: 'Điều dưỡng trưởng', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-3', name: 'ĐD. Phạm Tấn Đầu', dob: '11/03/1991', role: 'Điều dưỡng viên', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-4', name: 'ĐD. Huỳnh Thị Kiều Oanh', dob: '09/02/1986', role: 'Điều dưỡng viên', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-5', name: 'ĐD. Nguyễn Kim Ngân', dob: '04/08/1994', role: 'Điều dưỡng viên', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-6', name: 'ĐD. Nguyễn Thị Ngọc Hằng', dob: '26/03/2003', role: 'Điều dưỡng viên', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-7', name: 'ĐD. Vũ Bích Phương', dob: '30/11/2001', role: 'Điều dưỡng viên', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-8', name: 'ĐD. Lê Trần Huỳnh Giao', dob: '12/12/2003', role: 'Điều dưỡng viên', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-9', name: 'ĐD. Nguyễn Ngọc Tân', dob: '30/04/2001', role: 'Điều dưỡng viên', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-10', name: 'BS. CKI. Nguyễn Thái Bình', dob: '12/06/1989', role: 'Bác sĩ điều trị', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-11', name: 'ĐD. Nguyễn Kiều Ngọc Linh', dob: '29/04/1991', role: 'Điều dưỡng viên', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-12', name: 'ĐD. Đỗ Chí Thức', dob: '07/04/1991', role: 'Điều dưỡng viên', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-13', name: 'ThS. BS. Nguyễn Thị Kiều Oanh', dob: '21/09/1987', role: 'Bác sĩ điều trị', department: 'Khoa Cấp cứu' },
  { id: 'st-cc-14', name: 'BS. Kim Thị Thanh Liêm', dob: '15/10/1997', role: 'Bác sĩ điều trị', department: 'Khoa Cấp cứu' },

  // Khoa Khám bệnh (30 members)
  { id: 'st-kb-1', name: 'BS. CKI. Nguyễn Hiếu Liêm', dob: '23/01/1978', role: 'Phó trưởng khoa', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-2', name: 'ĐD. Phạm Thị Bích Phương', dob: '20/09/1992', role: 'Điều dưỡng trưởng', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-3', name: 'ĐD. Nguyễn Vũ Hải', dob: '05/06/1994', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-4', name: 'ĐD. Lại Thị Ngọc Thơ', dob: '20/05/1987', role: 'Hộ sinh', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-5', name: 'BS. CKI. Nguyễn Thị Hồng Yến', dob: '22/06/1985', role: 'Bác sĩ điều trị', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-6', name: 'BS. CKI. Đỗ Thị Diễm Phương', dob: '07/08/1984', role: 'Bác sĩ điều trị', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-7', name: 'BS. CKII. Lê Quang Dũng', dob: '09/09/1957', role: 'Bác sĩ điều trị', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-8', name: 'BS. CKI. Nguyễn Thị Thanh Tâm', dob: '08/09/1961', role: 'Bác sĩ điều trị', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-9', name: 'BS. CKII. Phan Thị Tuyên', dob: '21/01/1963', role: 'Bác sĩ điều trị', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-10', name: 'BS. CKI. Cao Quốc Trung', dob: '24/01/1984', role: 'Bác sĩ điều trị', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-11', name: 'BS. CKI. Triệu Ngọc Thúy', dob: '28/02/1973', role: 'Bác sĩ', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-12', name: 'BS. CKII. Đặng Nguyễn Thanh Bình', dob: '13/06/1985', role: 'Bác sĩ', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-13', name: 'BS. CKI. Đoàn Ngọc Mây', dob: '01/01/1985', role: 'Bác sĩ', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-14', name: 'BS. CKI. Lương Minh Dũng', dob: '21/02/1976', role: 'Bác sĩ điều trị', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-15', name: 'ThS. BS. Lê Thị Mỹ Duyên', dob: '30/12/1972', role: 'Bác sĩ điều trị', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-16', name: 'BS. CKI. Vũ Thanh Hồng Vân', dob: '12/11/1989', role: 'Bác sĩ chuyên khoa I', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-17', name: 'ĐD. Phan Mai Kiều Tiên', dob: '07/10/1991', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-18', name: 'ĐD. Đặng Thị Huỳnh Liên', dob: '08/10/1989', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-19', name: 'ĐD. Trương Hồng Hạnh', dob: '13/01/1996', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-20', name: 'ĐD. Lê Hoàng Thái Sơn', dob: '21/12/2002', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-21', name: 'ĐD. Phan Thanh Linh', dob: '27/01/2000', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-22', name: 'ĐD. Lương Tố Anh', dob: '01/03/2002', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-23', name: 'ĐD. Đinh Huỳnh Kim Ngân', dob: '29/09/2003', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-24', name: 'ĐD. Phan Thị Bích Tuyền', dob: '09/06/1996', role: 'Điều dưỡng', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-25', name: 'ĐD. Võ Thị Thảo Ngọc', dob: '05/08/2000', role: 'Điều dưỡng', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-26', name: 'ĐD. Đặng Phương Vy', dob: '29/04/2001', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-27', name: 'ĐD. Nguyễn Thị Chúc Ly', dob: '27/08/1992', role: 'Điều dưỡng', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-28', name: 'ĐD. Trần Kiều Nhi', dob: '18/07/1999', role: 'Điều dưỡng', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-29', name: 'ĐD. Đinh Thị Thùy Trang', dob: '30/06/1995', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },
  { id: 'st-kb-30', name: 'Nguyễn Thị Ngọc Hương', dob: '01/02/1993', role: 'Điều dưỡng viên', department: 'Khoa Khám bệnh' },

  // Khoa Nội tổng hợp (11 members)
  { id: 'st-nth-1', name: 'BS. CKI. Ngô Huỳnh Đảm', dob: '04/04/1981', role: 'Trưởng khoa', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-2', name: 'BS. CKI. Nguyễn Trọng Hữu', dob: '26/02/1982', role: 'Bác sĩ', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-3', name: 'BS. CKI. Nguyễn Phước Hảo', dob: '01/07/1985', role: 'Bác sĩ điều trị', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-4', name: 'BS. CKI. Võ Hiếu Nghĩa', dob: '01/04/1990', role: 'Bác sĩ điều trị', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-5', name: 'BS. Nguyễn Thị Nguyệt', dob: '10/02/1994', role: 'Bác sĩ điều trị', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-6', name: 'BS. CKI. Lê Thị Thúy Nhàn', dob: '08/02/1991', role: 'Bác sĩ điều trị', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-7', name: 'ĐD. Trần Thị Như Huỳnh', dob: '03/06/2002', role: 'Điều dưỡng viên', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-8', name: 'ĐD. Văn Quốc Tâm', dob: '31/05/1984', role: 'Điều dưỡng viên', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-9', name: 'ĐD. Võ Thị Kiều Diễm', dob: '25/04/1990', role: 'Điều dưỡng viên', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-10', name: 'ĐD. Nguyễn Thị Ngọc Thảo', dob: '10/10/1987', role: 'Điều dưỡng viên', department: 'Khoa Nội tổng hợp' },
  { id: 'st-nth-11', name: 'Văn Thị Kiều Oanh', dob: '01/01/1980', role: 'Nhân viên tạp vụ', department: 'Khoa Nội tổng hợp' },

  // Khoa Ngoại PT-GMHS (16 members)
  { id: 'st-gm-1', name: 'BS. CKII. Mai Quang Hiệp', dob: '26/10/1970', role: 'Trưởng khoa', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-2', name: 'BS. CKII. Kim Thanh Lộc', dob: '16/11/1976', role: 'Phó trưởng khoa', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-3', name: 'ĐD. Võ Thị Thúy Nga', dob: '10/04/1964', role: 'Điều dưỡng trưởng', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-4', name: 'ĐD. Trần Mỹ Dung', dob: '16/07/1995', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-5', name: 'ĐD. Trần Phước Tiến', dob: '15/12/1993', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-6', name: 'CN. Nguyễn Thanh Phúc', dob: '11/01/1995', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-7', name: 'ĐD. Võ Thị Hồng Châu', dob: '12/11/1993', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-8', name: 'ĐD. Lê Văn Cộng', dob: '21/11/1984', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-9', name: 'ĐD. Nguyễn Thị Ái Nhi', dob: '17/01/1985', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-10', name: 'ĐD. Võ Thị Mỹ Tiên', dob: '12/02/1973', role: 'Nhân viên tạp vụ', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-11', name: 'BS. CKII. Trần Huỳnh Đào', dob: '', role: 'Bác sĩ', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-12', name: 'BS. Nguyễn Văn Thanh', dob: '01/01/1985', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-13', name: 'BS. CKI. Nguyễn Minh Phú', dob: '20/12/1989', role: 'Bác sĩ điều trị', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-14', name: 'ĐD. Nguyễn Phương', dob: '27/04/1978', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-15', name: 'ĐD. Trần Thị Duyên Đức', dob: '15/02/1983', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },
  { id: 'st-gm-16', name: 'CN. Đặng Thị Thanh Loan', dob: '18/02/1970', role: 'Điều dưỡng viên', department: 'Khoa Ngoại PT-GMHS' },

  // Khoa CĐHA-TDCN (38 members)
  { id: 'st-ha-1', name: 'BS. CKI. Trần Lê Dung', dob: '02/06/1982', role: 'Trưởng khoa', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-2', name: 'BS. CKI. Phan Ngọc Hải', dob: '13/08/1985', role: 'Phó trưởng khoa', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-3', name: 'CN. Đinh Hồng Phương', dob: '17/05/1986', role: 'Kỹ thuật viên trưởng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-4', name: 'KTV. Nguyễn Ngọc Duy', dob: '26/02/1996', role: 'Kỹ thuật viên hình ảnh', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-5', name: 'KTV. Trương Văn Võ', dob: '10/03/1993', role: 'Kỹ thuật viên hình ảnh', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-6', name: 'KTV. Lê Minh Mẫn', dob: '08/08/1988', role: 'Kỹ thuật viên hình ảnh', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-7', name: 'KTV. Nguyễn Thị Ngọc Yến', dob: '17/06/1995', role: 'Kỹ thuật viên hình ảnh', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-8', name: 'BS. CKII. Kim Thanh Hùng', dob: '15/07/1974', role: 'Bác sĩ chuyên khoa II', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-9', name: 'BS. CKI. Trần Phước Thái', dob: '29/01/1995', role: 'Bác sĩ', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-10', name: 'BS. CKI. Huỳnh Thị Trúc Anh', dob: '06/01/1997', role: 'Bác sĩ CĐHA', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-11', name: 'BS. Võ Minh Khánh Ngọc', dob: '18/08/1993', role: 'Bác sĩ CĐHA', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-12', name: 'BS. CKI. Phạm Quách Trân Trân', dob: '05/10/1997', role: 'Bác sĩ CĐHA', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-13', name: 'BS. CKI. Nguyễn Thị Như Quỳnh', dob: '01/11/1995', role: 'Bác sĩ', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-14', name: 'BS. CKI. Đào Quốc Toàn', dob: '03/03/1995', role: 'Bác sĩ', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-15', name: 'BS. CKI. Võ Thị Thảo Vân', dob: '15/12/1995', role: 'Bác sĩ', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-16', name: 'BS. CKI. Nguyễn Duy Toàn', dob: '02/08/1981', role: 'Bác sĩ', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-17', name: 'BS. Lê Thị Thanh Tuyền', dob: '05/06/1984', role: 'Bác sĩ', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-18', name: 'BS. Võ Minh Kim Ngọc', dob: '18/08/1993', role: 'Bác sĩ', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-19', name: 'BS. CKI. Sơn Thanh Thịnh', dob: '09/09/1976', role: 'Bác sĩ', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-20', name: 'ĐD. Nguyễn Anh Thư', dob: '28/02/1996', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-21', name: 'ĐD. Võ Thị My', dob: '03/04/1994', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-22', name: 'ĐD. Nguyễn Thị Tuyết Nhung', dob: '22/05/1991', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-23', name: 'ĐD. Phạm Thị Châu Tuyền', dob: '05/02/1994', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-24', name: 'ĐD. Đinh Kim Tố', dob: '20/06/1984', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-25', name: 'ĐD. Huỳnh Ngọc Trâm', dob: '29/07/1990', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-26', name: 'ĐD. Đỗ Thị Tú Phương', dob: '19/04/1994', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-27', name: 'ĐD. Huỳnh Thị Ngọc Hiền', dob: '15/08/1995', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-28', name: 'ĐD. Dương Thị Thúy Hằng', dob: '02/03/1993', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-29', name: 'ĐD. Võ Thị Kim Ngân', dob: '16/09/1982', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-30', name: 'ĐD. Phan Thị Mỹ Linh', dob: '12/05/1993', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-31', name: 'ĐD. Nguyễn Bé Hai', dob: '29/05/1986', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-32', name: 'Phạm Thị Thúy Vy', dob: '31/10/2003', role: 'Điều dưỡng viên', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-33', name: 'Hồ Thị Mỹ Phụng', dob: '16/02/2000', role: 'Điều dưỡng viên', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-34', name: 'ĐD. Dương Mỹ Trân', dob: '30/12/1998', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-35', name: 'ĐD. Lại Tố Hảo', dob: '18/10/1998', role: 'Điều dưỡng', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-36', name: 'KTV. Huỳnh Hữu Nghĩa', dob: '19/11/1994', role: 'Kỹ thuật viên hình ảnh', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-37', name: 'KTV. Kim Ngọc Thành', dob: '21/11/1990', role: 'Kỹ thuật viên hình ảnh', department: 'Khoa CĐHA-TDCN' },
  { id: 'st-ha-38', name: 'CN. Phạm Lê Quốc Thống', dob: '10/01/1994', role: 'Kỹ thuật viên hình ảnh', department: 'Khoa CĐHA-TDCN' },
  
  // Khoa Xét nghiệm (23 members)
  { id: 'st-xn-1', name: 'CKI. XN. Bùi Hoàng Minh', dob: '17/01/1976', role: 'Trưởng khoa', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-2', name: 'ThS. Bùi Phát Đạt', dob: '27/01/1992', role: 'Phó trưởng khoa', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-3', name: 'CN. Nguyễn Ngọc Tiền', dob: '08/08/1993', role: 'Phó trưởng khoa', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-4', name: 'CN. Lê Trường Giang', dob: '17/07/1993', role: 'Kỹ thuật viên trưởng', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-5', name: 'KTV. Trương Bùi Mỹ Nhân', dob: '27/11/1991', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-6', name: 'KTV. Đoàn Thị Như Ý', dob: '17/09/1996', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-7', name: 'CN. Nguyễn Trâm Hà Châu', dob: '23/06/1996', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-8', name: 'CN. Phạm Nguyễn Phúc Thịnh', dob: '18/03/1996', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-9', name: 'CN. Nguyễn Thị Mỹ Linh', dob: '03/03/1996', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-10', name: 'KTV. Trương Ngọc Ánh', dob: '20/07/1999', role: 'Kỹ thuật viên', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-11', name: 'KTV. Nguyễn Thị Bảo Yến', dob: '06/06/2000', role: 'Kỹ thuật viên', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-12', name: 'KTV. Nguyễn Phượng Linh', dob: '10/06/2000', role: 'Kỹ thuật viên', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-13', name: 'CN. Huỳnh Thị Ngọc Châu', dob: '05/03/1999', role: 'Kỹ thuật viên', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-14', name: 'CN. Nguyễn Thị Nga', dob: '25/05/1988', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-15', name: 'CN. Ngô Nhựt Uyển Vy', dob: '14/12/1999', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-16', name: 'CN. Đinh Thị Huỳnh Duyên', dob: '17/10/2000', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-17', name: 'CN. Nguyễn Hoài Văn', dob: '10/05/1999', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-18', name: 'CN. Trần Thị Thu Trang', dob: '26/06/1999', role: 'Cử nhân xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-19', name: 'CN. Quách Thái An', dob: '05/05/2000', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-20', name: 'KTV. Nguyễn Thị Huỳnh Như', dob: '02/10/1994', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-21', name: 'CN. Nguyễn Văn Thắng', dob: '28/01/1995', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-22', name: 'CN. Trần Ngọc Trinh', dob: '12/08/1997', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },
  { id: 'st-xn-23', name: 'CN. Trần Thị Trúc Linh', dob: '06/08/2001', role: 'Kỹ thuật viên xét nghiệm', department: 'Khoa Xét nghiệm' },

  // Khoa Dược (7 members)
  { id: 'st-d-1', name: 'DS. Trịnh Nhựt Minh', dob: '19/07/1978', role: 'Phó trưởng khoa', department: 'Khoa Dược' },
  { id: 'st-d-2', name: 'DS. Võ Gia Gia', dob: '12/06/2002', role: 'Dược sĩ', department: 'Khoa Dược' },
  { id: 'st-d-3', name: 'DS. Huỳnh Phước Tài', dob: '08/12/1997', role: 'Dược sĩ', department: 'Khoa Dược' },
  { id: 'st-d-4', name: 'DS. Trần Hòa Nhã', dob: '30/01/1987', role: 'Dược sĩ', department: 'Khoa Dược' },
  { id: 'st-d-5', name: 'DS. Hồ Đại Trí Nguyên', dob: '28/09/1994', role: 'Dược sĩ', department: 'Khoa Dược' },
  { id: 'st-d-6', name: 'DS. Trần Huỳnh Anh Thi', dob: '12/04/1983', role: 'Dược sĩ', department: 'Khoa Dược' },
  { id: 'st-d-7', name: 'DS. Trần Thị Thùy Trang', dob: '24/05/1996', role: 'Dược sĩ', department: 'Khoa Dược' },

  // Phòng Điều dưỡng (30 members)
  { id: 'st-dd-1', name: 'ThS. ĐD. Trương Thanh Phong', dob: '04/02/1986', role: 'Trưởng phòng', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-2', name: 'ĐD. CKI. Nguyễn Thị Kim Thoa', dob: '01/03/1986', role: 'Phó trưởng phòng', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-3', name: 'ĐD. Hồ Thanh Thiên', dob: '07/12/1992', role: 'Điều dưỡng trưởng', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-4', name: 'Lai Tiểu Lam', dob: '17/09/1995', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-5', name: 'Trần Như Ngọc', dob: '15/06/2000', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-6', name: 'Nguyễn Thị Yến Nhi', dob: '05/05/1995', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-7', name: 'Nguyễn Thị Thúy An', dob: '15/02/1989', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-8', name: 'Nguyễn Thị Thúy Duy', dob: '06/01/1992', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-9', name: 'Từ Thị Phúc', dob: '14/06/1992', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-10', name: 'Lê Thị Thu Thủy', dob: '12/10/1990', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-11', name: 'Nguyễn Thùy Dương', dob: '12/09/1997', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-12', name: 'Bùi Yến Vy', dob: '07/11/2002', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-13', name: 'ĐD. Nguyễn Thị Bé Thi', dob: '18/05/1999', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-14', name: 'ĐD. Huỳnh Thị Anh Đào', dob: '29/08/1992', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-15', name: 'ĐD. Trần Nguyễn Trung Thiện', dob: '30/10/1989', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-16', name: 'ĐD. Nguyễn Thị Tuyết Mai', dob: '28/06/1988', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-17', name: 'ĐD. Phạm Thế Hữu', dob: '19/05/1993', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-18', name: 'ĐD. Nguyễn Thị Ngọc Hiên', dob: '10/12/1986', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-19', name: 'ĐD. Võ Bé Ngoan', dob: '15/05/1995', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-20', name: 'ĐD. Nguyễn Thái Ngân', dob: '15/01/1992', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-21', name: 'ĐD. Ngô Lâm Phương Linh', dob: '12/11/1993', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-22', name: 'Lý Thu Hà', dob: '18/06/2001', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-23', name: 'Nguyễn Thị Hồng Anh', dob: '09/01/2001', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-24', name: 'Lê Giang Thảo', dob: '19/10/1994', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-25', name: 'Nguyễn Ngọc Tuyền', dob: '02/05/1999', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-26', name: 'Đoàn Phương Thảo', dob: '28/10/1997', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-27', name: 'Phạm Hoàng Ngọc Trâm', dob: '02/03/2001', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-28', name: 'Đoàn Tú Ngoan', dob: '01/04/2000', role: 'Nhân viên CSKH', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-29', name: 'ĐD. Lê Đỗ Thanh Trà', dob: '18/04/2000', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },
  { id: 'st-dd-30', name: 'ĐD. Bùi Thị Xuân Mai', dob: '21/11/2003', role: 'Điều dưỡng viên', department: 'Phòng Điều dưỡng' },

  // Khoa Kiểm soát nhiễm khuẩn (5 members)
  { id: 'st-ksnk-1', name: 'ĐD. Hồ Thanh Thiên', dob: '07/12/1992', role: 'Điều dưỡng trưởng', department: 'Khoa Kiểm soát nhiễm khuẩn' },
  { id: 'st-ksnk-2', name: 'Võ Thị Thúy Kiều', dob: '23/05/1980', role: 'Nhân viên KSNK', department: 'Khoa Kiểm soát nhiễm khuẩn' },
  { id: 'st-ksnk-3', name: 'Lê Ngọc Phước', dob: '23/05/1989', role: 'Nhân viên KSNK', department: 'Khoa Kiểm soát nhiễm khuẩn' },
  { id: 'st-ksnk-4', name: 'Nguyễn Thị Mỹ Duyên', dob: '20/11/2000', role: 'Nhân viên KSNK', department: 'Khoa Kiểm soát nhiễm khuẩn' },
  { id: 'st-ksnk-5', name: 'Lư Thanh Tuyền', dob: '09/04/1985', role: 'Nhân viên KSNK', department: 'Khoa Kiểm soát nhiễm khuẩn' },

  // Phòng Công nghệ thông tin (6 members)
  { id: 'st-it-1', name: 'KS. Trần Như Công', dob: '12/04/1985', role: 'Trưởng phòng', department: 'Phòng Công nghệ thông tin' },
  { id: 'st-it-2', name: 'KS. Trần Xuân Đệ', dob: '18/09/1987', role: 'Phó trưởng phòng', department: 'Phòng Công nghệ thông tin' },
  { id: 'st-it-3', name: 'KS. Trần Vũ Ngọc Thạch', dob: '05/11/1990', role: 'Kỹ sư CNTT', department: 'Phòng Công nghệ thông tin' },
  { id: 'st-it-4', name: 'ThS. Nguyễn Văn Vui', dob: '22/02/1983', role: 'Kỹ sư CNTT', department: 'Phòng Công nghệ thông tin' },
  { id: 'st-it-5', name: 'KS. Nguyễn Anh Tú', dob: '14/07/1995', role: 'Kỹ sư CNTT', department: 'Phòng Công nghệ thông tin' },
  { id: 'st-it-6', name: 'KS. Chu Nguyễn Hoàng Minh', dob: '29/10/1992', role: 'Kỹ sư CNTT', department: 'Phòng Công nghệ thông tin' },

  // Phòng Tài chính kế toán (13 members)
  { id: 'st-tckt-1', name: 'KT. Lâm Hồng Yến', dob: '15/05/1981', role: 'Trưởng phòng', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-2', name: 'KT. Nguyễn Kim Đuốc', dob: '22/10/1983', role: 'Phó trưởng phòng', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-3', name: 'KT. Nguyễn Thị Kim Yến', dob: '12/03/1988', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-4', name: 'KT. Văn Thị Hồng Thảo', dob: '08/07/1989', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-5', name: 'KT. Lê Thị Thùy Linh', dob: '19/11/1991', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-6', name: 'KT. Nguyễn Vân Anh', dob: '25/04/1992', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-7', name: 'KT. Cao Như Quỳnh', dob: '14/08/1994', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-8', name: 'KT. Nguyễn Mai Thuý Vi', dob: '30/01/1996', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-9', name: 'KT. Lê Đặng Huyền Trang', dob: '05/06/1995', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-10', name: 'KT. Lê Thị Thu Hảo', dob: '11/12/1997', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-11', name: 'KT. Lê Thị Thanh Ngân', dob: '17/02/1998', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-12', name: 'KT. Phan Nguyễn Hồng Na', dob: '23/09/1996', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },
  { id: 'st-tckt-13', name: 'KT. Lê Thị Ngọc Mỹ', dob: '29/03/1999', role: 'Kế toán viên', department: 'Phòng Tài chính kế toán' },

  // Phòng Kế hoạch tổng hợp (10 members)
  { id: 'st-kh-1', name: 'Trương Đặng Huyền Linh', dob: '15/04/1984', role: 'Trưởng phòng', department: 'Phòng Kế hoạch tổng hợp' },
  { id: 'st-kh-2', name: 'Phùng Thị Ngọc Để', dob: '12/08/1986', role: 'Phó trưởng phòng', department: 'Phòng Kế hoạch tổng hợp' },
  { id: 'st-kh-3', name: 'DS.CKI. Ngô Kiều Quyên', dob: '24/11/1985', role: 'Dược sĩ chuyên khoa I', department: 'Phòng Kế hoạch tổng hợp' },
  { id: 'st-kh-4', name: 'CN. Nguyễn Thu Phương Thảo', dob: '05/02/1990', role: 'Kỹ sư/Chuyên viên', department: 'Phòng Kế hoạch tổng hợp' },
  { id: 'st-kh-5', name: 'BS. CKII. Lương Trác Nhàn', dob: '19/07/1979', role: 'Bác sĩ điều trị', department: 'Phòng Kế hoạch tổng hợp' },
  { id: 'st-kh-6', name: 'BS. CKII. Lê Quốc Trung', dob: '08/03/1982', role: 'Bác sĩ điều trị', department: 'Phòng Kế hoạch tổng hợp' },
  { id: 'st-kh-7', name: 'Đỗ Phan Quế Anh', dob: '14/10/1993', role: 'Chuyên viên', department: 'Phòng Kế hoạch tổng hợp' },
  { id: 'st-kh-8', name: 'Nguyễn Lê Gia Linh', dob: '28/12/1997', role: 'Nhân viên', department: 'Phòng Kế hoạch tổng hợp' },
  { id: 'st-kh-9', name: 'Nguyễn Ngọc Trâm', dob: '11/06/1996', role: 'Nhân viên', department: 'Phòng Kế hoạch tổng hợp' },
  { id: 'st-kh-10', name: 'BS. CK1. Lâm Thảo Trang', dob: '20/05/1991', role: 'Bác sĩ điều trị', department: 'Phòng Kế hoạch tổng hợp' },

  // Phòng Quản lý chất lượng (8 members)
  { id: 'st-qcl-1', name: 'DS.CKI. Ngô Kiều Quyên', dob: '24/11/1985', role: 'Trưởng phòng', department: 'Phòng Quản lý chất lượng' },
  { id: 'st-qcl-2', name: 'CN. Nguyễn Thu Phương Thảo', dob: '05/02/1990', role: 'Phó trưởng phòng', department: 'Phòng Quản lý chất lượng' },
  { id: 'st-qcl-3', name: 'BS. CKII. Lương Trác Nhàn', dob: '19/07/1979', role: 'Bác sĩ', department: 'Phòng Quản lý chất lượng' },
  { id: 'st-qcl-4', name: 'BS. CKII. Lê Quốc Trung', dob: '08/03/1982', role: 'Bác sĩ', department: 'Phòng Quản lý chất lượng' },
  { id: 'st-qcl-5', name: 'Đỗ Phan Quế Anh', dob: '14/10/1993', role: 'Chuyên viên', department: 'Phòng Quản lý chất lượng' },
  { id: 'st-qcl-6', name: 'Nguyễn Lê Gia Linh', dob: '28/12/1997', role: 'Nhân viên', department: 'Phòng Quản lý chất lượng' },
  { id: 'st-qcl-7', name: 'Nguyễn Ngọc Trâm', dob: '11/06/1996', role: 'Nhân viên', department: 'Phòng Quản lý chất lượng' },
  { id: 'st-qcl-8', name: 'BS. CK1. Lâm Thảo Trang', dob: '20/05/1991', role: 'Bác sĩ', department: 'Phòng Quản lý chất lượng' },

  // Phòng Tổ chức cán bộ (6 members)
  { id: 'st-tccb-1', name: 'KS. Trần Minh Quang', dob: '15/08/1984', role: 'Trưởng phòng', department: 'Phòng Tổ chức cán bộ' },
  { id: 'st-tccb-2', name: 'CN. Phạm Lê Thanh Loan', dob: '22/04/1987', role: 'Phó trưởng phòng', department: 'Phòng Tổ chức cán bộ' },
  { id: 'st-tccb-3', name: 'CN. Trương Anh Ngôn', dob: '10/11/1991', role: 'Chuyên viên', department: 'Phòng Tổ chức cán bộ' },
  { id: 'st-tccb-4', name: 'CN. Đặng Minh Lê', dob: '18/01/1989', role: 'Chuyên viên', department: 'Phòng Tổ chức cán bộ' },
  { id: 'st-tccb-5', name: 'Lương Thị Thanh Trang', dob: '05/06/1995', role: 'Nhân viên', department: 'Phòng Tổ chức cán bộ' },
  { id: 'st-tccb-6', name: 'Tạ Kiều Nal', dob: '30/09/1993', role: 'Nhân viên', department: 'Phòng Tổ chức cán bộ' },

  // Phòng Hành chính quản trị (6 members)
  { id: 'st-hcqt-1', name: 'KS. Trần Minh Quang', dob: '15/08/1984', role: 'Trưởng phòng', department: 'Phòng Hành chính quản trị' },
  { id: 'st-hcqt-2', name: 'CN. Phạm Lê Thanh Loan', dob: '22/04/1987', role: 'Phó trưởng phòng', department: 'Phòng Hành chính quản trị' },
  { id: 'st-hcqt-3', name: 'CN. Trương Anh Ngôn', dob: '10/11/1991', role: 'Chuyên viên', department: 'Phòng Hành chính quản trị' },
  { id: 'st-hcqt-4', name: 'CN. Đặng Minh Lê', dob: '18/01/1989', role: 'Chuyên viên', department: 'Phòng Hành chính quản trị' },
  { id: 'st-hcqt-5', name: 'Lương Thị Thanh Trang', dob: '05/06/1995', role: 'Nhân viên', department: 'Phòng Hành chính quản trị' },
  { id: 'st-hcqt-6', name: 'Tạ Kiều Nal', dob: '30/09/1993', role: 'Nhân viên', department: 'Phòng Hành chính quản trị' },

  // Phòng Tổ chức hành chính (42 members)
  { id: 'st-tchc-1', name: 'KS. Trần Minh Quang', dob: '15/08/1984', role: 'Trưởng phòng', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-2', name: 'CN. Phạm Lê Thanh Loan', dob: '22/04/1987', role: 'Phó trưởng phòng', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-3', name: 'CN. Trương Anh Ngôn', dob: '10/11/1991', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-4', name: 'CN. Đặng Minh Lê', dob: '18/01/1989', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-5', name: 'Lương Thị Thanh Trang', dob: '05/06/1995', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-6', name: 'Tạ Kiều Nal', dob: '30/09/1993', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-7', name: 'Lâm Hoàng Linh', dob: '14/03/1990', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-8', name: 'Bùi Hoàng Chí', dob: '22/07/1988', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-9', name: 'Đặng Hữu Duy', dob: '11/12/1991', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-10', name: 'Trần Thanh Phong', dob: '05/02/1992', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-11', name: 'Tô Văn Lực', dob: '18/08/1994', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-12', name: 'Trương Nhật Quang', dob: '09/11/1989', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-13', name: 'Huỳnh Văn Lộc', dob: '23/04/1993', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-14', name: 'Nguyễn Khánh Dư', dob: '11/09/1996', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-15', name: 'Đào Văn Tiến', dob: '28/12/1995', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-16', name: 'Kiều Minh Thiện', dob: '07/03/1997', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-17', name: 'Đỗ Văn Việt', dob: '20/05/1994', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-18', name: 'Tô Thanh Bảo', dob: '15/01/1998', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-19', name: 'Nguyễn Văn Tươi', dob: '09/10/1992', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-20', name: 'Nguyễn Minh Đạt', dob: '14/06/1999', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-21', name: 'Ngô Hoàng Hưởng', dob: '22/02/1993', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-22', name: 'Lê Hạnh Phúc', dob: '17/07/2000', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-23', name: 'Nguyễn Thanh Vinh', dob: '11/11/1991', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-24', name: 'Hà Thanh Phong', dob: '05/05/1990', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-25', name: 'Nguyễn Ngọc Dũng', dob: '12/08/1989', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-26', name: 'Lê Đình Thắng', dob: '24/10/1991', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-27', name: 'Trần Lương Quốc Uần', dob: '15/03/1988', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-28', name: 'Nguyễn Trọng Quốc', dob: '18/06/1992', role: 'Chuyên viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-29', name: 'Lê Vinh Phong', dob: '09/09/1994', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-30', name: 'Bùi Hoàng Nết', dob: '14/04/1995', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-31', name: 'Lê Ngọc Ánh', dob: '22/12/1996', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-32', name: 'Trương Thị Bích Thuận', dob: '19/07/1997', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-33', name: 'Nguyễn Thị Thảo', dob: '02/01/1996', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-34', name: 'Hồ Thị Trinh', dob: '15/10/1998', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-35', name: 'Phạm Trung Nhứt', dob: '08/08/1993', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-36', name: 'Lê Thu Thủy', dob: '27/05/1999', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-37', name: 'Lê Phước Hậu', dob: '12/04/1994', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-38', name: 'Từ Thị Diễm Trinh', dob: '30/11/1997', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-39', name: 'Nguyễn Thị Toán', dob: '21/03/1995', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-40', name: 'Kiều Thị Thảo Trinh', dob: '14/02/2001', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' },
  { id: 'st-tchc-41', name: 'Võ Thị Thủy Trinh', dob: '08/09/2000', role: 'Nhân viên', department: 'Phòng Tổ chức hành chính' }
];

