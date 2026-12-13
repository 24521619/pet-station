export const categories = [
  { id: 'vet', name: 'Khám thú y' },
  { id: 'vaccine', name: 'Tiêm phòng' },
  { id: 'spa', name: 'Spa & Grooming' },
  { id: 'shop', name: 'Thức ăn & Phụ kiện' },
  { id: 'stay', name: 'Khách sạn thú cưng' },
]

export const services = [
  { id: 'exam', type: 'vet', name: 'Khám sức khỏe tổng quát', price: 150000, rating: '4,9', area: 'Bình Thạnh', provider: 'Phòng khám Mộc', image: 'vet', duration: 30, description: 'Khám định kỳ và trao đổi với bác sĩ về thói quen sinh hoạt của bé.', detail: 'Buổi hẹn gồm kiểm tra thể trạng và thời gian trao đổi với bác sĩ. Bạn có thể mang sổ sức khỏe và ghi lại những thay đổi gần đây của bé.' },
  { id: 'vaccination', type: 'vaccine', name: 'Tư vấn & tiêm phòng', price: 220000, rating: '4,8', area: 'Thảo Điền', provider: 'Trạm Thú Y An', image: 'vaccine', duration: 40, description: 'Đối chiếu sổ tiêm và trao đổi kế hoạch phòng bệnh phù hợp cho bé.', detail: 'Bác sĩ xem lại lịch sử tiêm và kiểm tra tình trạng của bé trước khi tư vấn. Loại vắc-xin và chi phí được trao đổi trước khi thực hiện.' },
  { id: 'grooming', type: 'spa', name: 'Tắm thơm & chăm lông', price: 180000, rating: '4,9', area: 'Phú Nhuận', provider: 'Mây Pet Spa', image: 'groom', duration: 60, description: 'Tắm, sấy và chải lông nhẹ nhàng theo độ dài lông của từng bé.', detail: 'Gói cơ bản gồm tắm, sấy và chải lông. Nhân viên trao đổi về cân nặng, tình trạng lông và báo giá đầy đủ khi tiếp nhận.' },
  { id: 'stay', type: 'stay', name: 'Lưu trú một đêm cho bé', price: 250000, rating: '4,7', area: 'Thảo Điền', provider: 'Nhà của Nâu', image: 'hotel', duration: 1440, description: 'Một góc nghỉ riêng và lịch sinh hoạt theo thói quen ở nhà.', detail: 'Giá tham khảo cho một đêm lưu trú. Khi gửi bé, hãy chuẩn bị thức ăn quen thuộc và thông tin liên hệ của người đón.' },
  { id: 'kitten', type: 'vet', name: 'Khám lần đầu cho mèo', price: 200000, rating: '4,8', area: 'Phú Nhuận', provider: 'Phòng khám Mộc', image: 'service-kitten', duration: 45, description: 'Làm quen phòng khám và mở sổ theo dõi sức khỏe cho mèo mới về nhà.', detail: 'Buổi hẹn dành thời gian cho mèo thích nghi với phòng khám. Bạn có thể chuẩn bị danh sách câu hỏi và thông tin về những lần chăm sóc trước.' },
  { id: 'trim', type: 'spa', name: 'Cắt tỉa lông theo dáng', price: 350000, rating: '4,9', area: 'Bình Thạnh', provider: 'Mây Pet Spa', image: 'service-trim', duration: 90, description: 'Chọn kiểu lông gọn gàng, dễ chăm cùng chuyên viên grooming.', detail: 'Nhân viên trao đổi kiểu cắt, độ dài và giá dự kiến trước buổi hẹn. Thời lượng phụ thuộc vào kích thước và độ dày lông.' },
  { id: 'spa-q1', type: 'spa', name: 'Tắm và sấy cho chó nhỏ', price: 190000, rating: '4,8', area: 'Quận 1', provider: 'Tiệm Bông', image: 'service-small-dog-bath', duration: 50, description: 'Gói tắm nhẹ nhàng dành cho chó nhỏ.', detail: 'Bạn trao đổi cân nặng của bé và chọn khung giờ tắm trước khi tới tiệm.' },
  { id: 'exam-q3', type: 'vet', name: 'Khám định kỳ cho chó mèo', price: 180000, rating: '4,8', area: 'Quận 3', provider: 'Trạm Mèo Mun', image: 'service-checkup', duration: 30, description: 'Kiểm tra thể trạng và trao đổi với bác sĩ.', detail: 'Mang theo sổ sức khỏe của bé để bác sĩ xem lại các lần khám trước.' },
  { id: 'stay-q7', type: 'stay', name: 'Trông bé trong ngày', price: 160000, rating: '4,7', area: 'Quận 7', provider: 'Nhà Mây', image: 'service-daycare', duration: 480, description: 'Gửi bé ban ngày với góc nghỉ riêng.', detail: 'Trao đổi giờ đón, thức ăn và thói quen của bé khi gửi.' },
  { id: 'spa-tanbinh', type: 'spa', name: 'Chải lông cho mèo', price: 140000, rating: '4,8', area: 'Tân Bình', provider: 'Tiệm Đuôi Xù', image: 'service-cat-brush', duration: 40, description: 'Chải lông và gỡ rối nhẹ theo tình trạng lông.', detail: 'Nhân viên xem độ dài lông và thống nhất chi phí với bạn trước buổi hẹn.' },
]

export const products = [
  { id: 'food', unit: 'Túi 1 kg', description: 'Thức ăn dạng hạt cho mèo trưởng thành. Đóng gói theo túi.', name: 'Hạt dinh dưỡng cho mèo', category: 'Thức ăn', price: 185000, image: 'food' },
  { id: 'bowl', unit: 'Dung tích 350 ml', description: 'Bát gốm dùng đựng thức ăn hoặc nước cho bé.', name: 'Bát gốm xanh sage', category: 'Đồ dùng ăn uống', price: 120000, image: 'bowl' },
  { id: 'brush', unit: 'Dài 18 cm', description: 'Lược cầm tay có cán gỗ để chải lông cho chó, mèo.', name: 'Lược chải lông cán gỗ', category: 'Chăm sóc lông', price: 85000, image: 'brush' },
  { id: 'bed', unit: 'Đường kính 50 cm', description: 'Ổ nằm tròn có thành đệm để bé tựa đầu.', name: 'Ổ đệm tròn êm ái', category: 'Đồ dùng nghỉ ngơi', price: 295000, image: 'bed' },
  { id: 'harness', unit: 'Cỡ S–M', description: 'Đai ngực có thể điều chỉnh để bé đi dạo thoải mái hơn.', name: 'Đai ngực dạo phố', category: 'Phụ kiện dạo chơi', price: 165000, image: 'harness' },
  { id: 'scratcher', unit: 'Cao 38 cm', description: 'Trụ quấn dây sisal cho mèo cào và vui chơi tại nhà.', name: 'Trụ cào móng cho mèo', category: 'Đồ chơi cho mèo', price: 225000, image: 'scratcher' },
  { id: 'shampoo', unit: 'Chai 300 ml', description: 'Sữa tắm dịu nhẹ dùng khi vệ sinh lông cho chó, mèo.', name: 'Sữa tắm dịu nhẹ', category: 'Chăm sóc lông', price: 139000, image: 'shampoo' },
  { id: 'plush-toy', unit: 'Dài 20 cm', description: 'Đồ chơi vải mềm hình xương cho bé ngậm và chơi cùng.', name: 'Xương bông mềm', category: 'Đồ chơi', price: 79000, image: 'plush-toy' },
]

export const articles = [
  { id: 'carrier', category: 'Đi khám cùng bé', name: 'Chuẩn bị gì cho buổi khám đầu tiên?', image: 'tip-carrier', body: [
    ['Trước buổi hẹn', 'Gom sổ tiêm, giấy tờ khám cũ và tên thức ăn bé đang dùng. Ghi nhanh những điều bạn muốn hỏi để dễ trao đổi khi đến lượt.'],
    ['Trên đường đi', 'Cho bé làm quen với túi hoặc lồng vận chuyển từ trước. Một chiếc khăn có mùi quen thuộc có thể giúp hành trình dễ chịu hơn.'],
    ['Khi về nhà', 'Cất lại phiếu khám và ghi ngày tái khám đúng theo hướng dẫn riêng của bác sĩ.'],
  ] },
  { id: 'brushing', category: 'Chăm sóc lông', name: 'Để giờ chải lông trở thành giờ thư giãn', image: 'tip-brush', body: [
    ['Làm quen với chiếc lược', 'Đặt lược ở nơi bé có thể ngửi và khám phá. Bắt đầu khi bé đang thư giãn, chải từng đoạn ngắn theo chiều lông mọc.'],
    ['Để bé quyết định nhịp độ', 'Dừng lại khi bé muốn rời đi. Với mảng lông rối sát da, hãy nhờ chuyên viên grooming hỗ trợ.'],
  ] },
  { id: 'home', category: 'Sống cùng thú cưng', name: 'Một góc nhỏ để mèo thấy mình ở nhà', image: 'tip-home', body: [
    ['Chọn một chỗ yên tĩnh', 'Đặt ổ nằm ở góc ít người qua lại, nơi mèo có thể quan sát xung quanh và tự do ra vào.'],
    ['Giữ lại những mùi quen', 'Một chiếc khăn hay món đồ chơi quen thuộc khiến góc nghỉ dễ nhận ra hơn. Đặt nước sạch ở nơi bé dễ tiếp cận.'],
    ['Cho bé thời gian', 'Để mèo tự khám phá chỗ mới. Quan sát nơi bé hay chọn nằm rồi điều chỉnh vị trí ổ cho phù hợp.'],
  ] },
]

export const stories = [
  { text: 'Mình xem được giá và khu vực trước khi chọn lịch khám cho Bắp. Lần đầu đưa bé đi khám cũng bớt lúng túng hơn.', name: 'Minh Anh', pet: 'Chủ của Bắp', image: 'category-vet' },
  { text: 'Mướp hơi nhát nên mình thích phần mô tả buổi hẹn. Biết cần chuẩn bị gì giúp hai đứa thoải mái hơn nhiều.', name: 'Hoàng Linh', pet: 'Chủ của Mướp', image: 'hotel' },
]

export const money = value => new Intl.NumberFormat('vi-VN').format(value) + ' ₫'
export const photo = name => '/images/' + name + '.webp'
export const categoryName = id => categories.find(item => item.id === id)?.name
export const localDate = (date = new Date()) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-')
export const displayDate = date => date.split('-').reverse().join('/')
export const normalize = value => value.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')

export const priceRanges = { low: 'Dưới 200.000 ₫', mid: '200.000 – 300.000 ₫', high: 'Trên 300.000 ₫' }
export const matchesPrice = (price, range) => !range || range === (price < 200000 ? 'low' : price <= 300000 ? 'mid' : 'high')
export const durationLabel = minutes => minutes === 1440 ? '1 đêm' : minutes + ' phút'
