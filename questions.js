// 298 câu hỏi ôn tập Giáo dục Chính trị — dữ liệu nguồn cho ứng dụng ôn thi
// Mỗi phần tử: { q: câu hỏi, options: [4 đáp án], correct: chỉ số đáp án đúng (0-3) }
const QUESTIONS = [
  {
    "q": "Chức năng của triết học mácxít là gì? Chọn câu trả lời đúng.",
    "options": [
      "Chức năng làm cầu nối cho các khoa học",
      "Chức năng làm sáng tỏ cấu trúc ngôn ngữ",
      "Chức năng khoa học của các khoa học",
      "Chức năng thế giới quan và phương pháp luận"
    ],
    "correct": 3
  },
  {
    "q": "Bộ phận nào dưới đây không phải là một trong ba bộ phận cấu thành của Chủ nghĩa Mác - Lênin?",
    "options": [
      "Triết học Mác - Lênin",
      "Kinh tế chính trị Mác - Lênin",
      "Lịch sử Đảng Cộng sản Việt Nam",
      "Chủ nghĩa xã hội khoa học"
    ],
    "correct": 2
  },
  {
    "q": "Chủ nghĩa Mác - Lênin gồm mấy bộ phận cấu thành?",
    "options": [
      "03",
      "04",
      "05",
      "06"
    ],
    "correct": 0
  },
  {
    "q": "Triết học Mác ra đời vào thời gian nào?",
    "options": [
      "Những năm 20 của thế kỷ XIX",
      "Những năm 30 của thế kỷ XIX",
      "Những năm 40 của thế kỷ XIX",
      "Những năm 50 của thế kỷ XIX"
    ],
    "correct": 2
  },
  {
    "q": "Triết học Mác - Lênin do ai sáng lập và phát triển?",
    "options": [
      "C.Mác, Ph.Ăngghen sáng lập và V.I.Lênin phát triển",
      "C.Mác, Hêghen sáng lập và Ph.Ăngghen phát triển",
      "V.I.Lênin, C.Mác sáng lập và Chủ tịch Hồ Chí Minh phát triển",
      "Ph.Ăngghen, C.Mác sáng lập và Chủ tịch Hồ Chí Minh phát triển"
    ],
    "correct": 0
  },
  {
    "q": "Triết học ra đời từ nguồn gốc cơ bản nào?",
    "options": [
      "Nguồn gốc ý thức và nguồn gốc tư tưởng",
      "Nguồn gốc tư tưởng và nguồn gốc triết lý",
      "Nguồn gốc nhận thức và nguồn gốc xã hội",
      "Nguồn gốc xã hội và nguồn gốc thế giới quan"
    ],
    "correct": 2
  },
  {
    "q": "Chọn luận điểm đúng trong các luận điểm sau đây:",
    "options": [
      "Triết học Mác - Lênin không có mối quan hệ gì với các khoa học cụ thể",
      "Triết học Mác - Lênin là thể thống nhất với các khoa học cụ thể",
      "Triết học Mác - Lênin là con đẻ của các khoa học cụ thể",
      "Triết học Mác - Lênin có mối quan hệ gắn bó chặt chẽ với các khoa học cụ thể"
    ],
    "correct": 3
  },
  {
    "q": "Chức năng trang bị cho con người hệ thống những nguyên tắc phương pháp chung nhất cho hoạt động nhận thức và thực tiễn là chức năng thuộc về:",
    "options": [
      "Thế giới quan",
      "Phương pháp luận",
      "Nhận thức luận",
      "Siêu hình học"
    ],
    "correct": 1
  },
  {
    "q": "Bộ phận giữ vai trò thế giới quan và phương pháp luận chung của chủ nghĩa Mác - Lênin là gì?",
    "options": [
      "Triết học Mác - Lênin",
      "Kinh tế chính trị Mác - Lênin",
      "Chủ nghĩa xã hội khoa học",
      "Các phương án được nêu đều đúng"
    ],
    "correct": 0
  },
  {
    "q": "Bộ phận nào trong chủ nghĩa Mác - Lênin có chức năng làm sáng tỏ bản chất những quy luật chung nhất của mọi sự vận động, phát triển của thế giới?",
    "options": [
      "Triết học Mác - Lênin",
      "Kinh tế chính trị Mác - Lênin",
      "Chủ nghĩa xã hội khoa học",
      "Không có bộ phận nào giữ chức năng đó vì chủ nghĩa Mác - Lênin thuần túy là khoa học xã hội"
    ],
    "correct": 0
  },
  {
    "q": "Có mấy thời kỳ chủ yếu trong sự hình thành và phát triển của triết học Mác? (giai đoạn Mác - Ăngghen)",
    "options": [
      "2 thời kỳ",
      "3 thời kỳ",
      "4 thời kỳ",
      "5 thời kỳ"
    ],
    "correct": 1
  },
  {
    "q": "Theo triết học Mác - Lênin, Ý THỨC là gì?",
    "options": [
      "Là một phạm trù triết học, dùng để chỉ thực tại khách quan, được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại phản ánh và tồn tại không lệ thuộc vào cảm giác.",
      "Là phương thức tồn tại của vật chất nên vận động và vật chất không tách rời nhau.",
      "Là thuộc tính tồn tại khách quan và vô tận của vật chất vận động và được xác định từ sự hữu hạn của các sự vật, quá trình riêng lẻ.",
      "Là sự phản ánh tích cực, sáng tạo hiện thực khách quan của óc người, gồm ba yếu tố cơ bản nhất là tri thức, tình cảm và ý chí của con người."
    ],
    "correct": 3
  },
  {
    "q": "Ai là người kế thừa và phát triển chủ nghĩa Mác trong giai đoạn chủ nghĩa đế quốc?",
    "options": [
      "V.I.Lênin",
      "Stalin",
      "Trần Đức Thảo",
      "Mao Trạch Đông"
    ],
    "correct": 0
  },
  {
    "q": "Thế giới quan là gì?",
    "options": [
      "Là toàn bộ những quan niệm của con người về thế giới vật chất",
      "Là toàn bộ những quan niệm của con người về siêu hình học",
      "Là toàn bộ những quan điểm của con người về thế giới và về vị trí của con người trong thế giới đó",
      "Là toàn bộ những quan điểm con người về sự hình thành và phát triển của các giống loài"
    ],
    "correct": 2
  },
  {
    "q": "Phản ánh năng động, sáng tạo đặc trưng cho dạng vật chất nào?",
    "options": [
      "Vật chất vô sinh",
      "Giới tự nhiên hữu sinh",
      "Động vật có hệ thần kinh trung ương",
      "Bộ óc người"
    ],
    "correct": 3
  },
  {
    "q": "Hình thức phản ánh nào chỉ có ở con người?",
    "options": [
      "Phản ánh lý - hóa",
      "Phản ánh sinh học",
      "Phản ánh tâm lý",
      "Phản ánh năng động, sáng tạo"
    ],
    "correct": 3
  },
  {
    "q": "Đặc điểm chung của các nhà triết học duy tâm là gì? Chọn phương án đúng nhất",
    "options": [
      "Phủ nhận vai trò của con người",
      "Thừa nhận sự tồn tại hiện thực của giới tự nhiên",
      "Thừa nhận vật chất tồn tại khách quan",
      "Không thừa nhận sự tồn tại của các sự vật, hiện tượng của thế giới"
    ],
    "correct": 3
  },
  {
    "q": "Đâu là quan điểm của chủ nghĩa duy vật biện chứng về vai trò của ý thức đối với vật chất?",
    "options": [
      "Ý thức do vật chất sinh ra, do vậy, ý thức không thể tác động trở lại vật chất",
      "Ý thức có thể tác động trở lại vật chất thông qua hoạt động thực tiễn",
      "Ý thức trực tiếp tạo ra thế giới vật chất",
      "Ý thức biến đổi thế giới vật chất theo chiều hướng ngày càng tiến bộ"
    ],
    "correct": 1
  },
  {
    "q": "Theo quan điểm của triết học Mác, phương thức và hình thức tồn tại của vật chất là?",
    "options": [
      "Vận động",
      "Không gian",
      "Thời gian",
      "Vận động, không gian và thời gian"
    ],
    "correct": 3
  },
  {
    "q": "Khi nói vật chất là cái được cảm giác của chúng ta chép lại, chụp lại, phản ánh lại, về mặt nhận thức luận, Lênin muốn khẳng định điều gì?",
    "options": [
      "Cảm giác, ý thức là nguồn gốc của thế giới vật chất",
      "Cảm giác, ý thức của chúng ta không thể phản ánh đúng thế giới vật chất",
      "Cảm giác, ý thức phụ thuộc thụ động vào thế giới vật chất",
      "Cảm giác, ý thức của chúng ta có khả năng phản ánh đúng thế giới khách quan"
    ],
    "correct": 3
  },
  {
    "q": "Nguyên tắc phương pháp luận “tôn trọng tính khách quan” có yêu cầu gì?",
    "options": [
      "Trong nhận thức và hoạt động thực tiễn phải xuất phát từ thực tế khách quan",
      "Trong nhận thức và hoạt động thực tiễn phải phát huy ý kiến cá nhân",
      "Trong nhận thức và hoạt động thực tiễn phải kết hợp hài hòa lợi ích cá nhân và tập thể",
      "Trong nhận thức và hoạt động thực tiễn phải phát huy tính sáng tạo của ý thức"
    ],
    "correct": 0
  },
  {
    "q": "Sự tác động của ý thức đối với vật chất phải thông qua hoạt động nào sau đây?",
    "options": [
      "Hoạt động tư duy của con người",
      "Hoạt động lý luận",
      "Hoạt động thực tiễn",
      "Hoạt động tinh thần"
    ],
    "correct": 2
  },
  {
    "q": "Chọn phương án đúng theo quan điểm của chủ nghĩa duy vật biện chứng về lao động",
    "options": [
      "Lao động là tất cả mọi hoạt động của con người",
      "Lao động là quá trình con người học tập, nghiên cứu và ứng dụng khoa học tự nhiên vào cuộc sống",
      "Lao động là quá trình con người sử dụng công cụ lao động tác động vào giới tự nhiên nhằm thay đổi giới tự nhiên cho phù hợp với nhu cầu của con người",
      "Lao động là toàn bộ các hoạt động vật chất và tinh thần của con người nhằm cải biến giới tự nhiên và xã hội"
    ],
    "correct": 2
  },
  {
    "q": "Quan điểm nào cho rằng các sự vật, hiện tượng, các quá trình khác nhau vừa tồn tại độc lập, vừa quy định, tác động qua lại, chuyển hóa lẫn nhau?",
    "options": [
      "Quan điểm siêu hình",
      "Quan điểm biện chứng",
      "Quan điểm duy tâm chủ quan",
      "Quan điểm duy tâm khách quan"
    ],
    "correct": 1
  },
  {
    "q": "Theo quan điểm của chủ nghĩa duy tâm, nguồn gốc phát triển của các sự vật, hiện tượng là:",
    "options": [
      "Do sự tăng hay giảm về lượng, có sự thay đổi về chất",
      "Do sự tác động của các thế lực siêu nhiên",
      "Do chính bản thân sự vật, hiện tượng",
      "Do quá trình lịch sử - tự nhiên"
    ],
    "correct": 1
  },
  {
    "q": "Phép biện chứng xem xét các sự vật hiện tượng trong thế giới có quan hệ với nhau như thế nào?",
    "options": [
      "Có mối liên hệ, tác động qua lại lẫn nhau, do đó, chúng vận động, biến đổi và phát triển không ngừng",
      "Tồn tại cô lập, tĩnh tại không vận động và phát triển, hoặc nếu có vận động thì chỉ là sự dịch chuyển vị trí trong không gian và thời gian do những nguyên nhân bên ngoài",
      "Sự tồn tại và biến đổi của các sự vật, hiện tượng là do những tác động từ những nguyên nhân thần bí bên ngoài",
      "Không tuân theo một quy luật nào"
    ],
    "correct": 0
  },
  {
    "q": "Chọn câu trả lời đúng nhất. Tri thức của con người ngày càng hoàn thiện là do đâu?",
    "options": [
      "Thế giới đang vận động bộc lộ càng nhiều tính qui định",
      "Nhờ sự nỗ lực hoạt động thực tiễn của con người",
      "Nhờ hệ thống tri thức trước đó (chân lý) làm tiền đề",
      "Do khả năng tổng hợp của trí tuệ của con người trong thời đại mới"
    ],
    "correct": 1
  },
  {
    "q": "Bất kỳ sự vật hiện tượng nào, ở bất kỳ không gian thời gian nào đều có mối liên hệ với các sự vật, hiện tượng khác. Đó là biểu hiện của:",
    "options": [
      "Sự phát triển của thế giới vật chất",
      "Mối liên hệ phổ biến",
      "Tính khách quan của thế giới vật chất",
      "Tính kế thừa trong sự phát triển của các sự vật, hiện tượng"
    ],
    "correct": 1
  },
  {
    "q": "Theo C.Mác, yếu tố đầu tiên đảm bảo cho sự tồn tại của con người là gì?",
    "options": [
      "Làm khoa học",
      "Sáng tạo nghệ thuật",
      "Lao động sản xuất",
      "Làm chính trị"
    ],
    "correct": 2
  },
  {
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, luận điểm nào sau đây là đúng?",
    "options": [
      "Sự biến đổi về chất là kết quả sự tích lũy dần dần về lượng của sự vật",
      "Không phải sự biến đổi về chất nào cũng là kết quả của sự biến đổi về lượng",
      "Chất không có tác động gì đến sự thay đổi của lượng",
      "Chất biến đổi trước khi có sự biến đổi của lượng"
    ],
    "correct": 0
  },
  {
    "q": "Trong mâu thuẫn biện chứng, các mặt đối lập quan hệ với nhau như thế nào?",
    "options": [
      "Các mặt đối lập luôn thống nhất với nhau",
      "Các mặt đối lập luôn đấu tranh với nhau",
      "Các mặt đối lập dung hòa với nhau",
      "Các mặt đối lập vừa thống nhất vừa đấu tranh với nhau"
    ],
    "correct": 3
  },
  {
    "q": "Trong xã hội tư bản chủ nghĩa, mâu thuẫn giữa giai cấp công nhân và giai cấp tư sản được gọi là:",
    "options": [
      "Mâu thuẫn đối kháng",
      "Mâu thuẫn bên trong",
      "Mâu thuẫn bên ngoài",
      "Mâu thuẫn thứ yếu"
    ],
    "correct": 0
  },
  {
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, ý thức có mấy nguồn gốc? Đó là nguồn gốc nào?",
    "options": [
      "Một, nguồn gốc tự nhiên",
      "Một, nguồn gốc xã hội",
      "Hai, nguồn gốc tự nhiên và thế giới khách quan",
      "Hai, nguồn gốc tự nhiên và nguồn gốc xã hội"
    ],
    "correct": 3
  },
  {
    "q": "Trên cơ sở theo dõi tình hình địch ở Điện Biên Phủ, Đại tướng Võ Nguyên Giáp đã quyết định thay đổi để thực hiện phương châm:",
    "options": [
      "Đánh nhanh, thắng nhanh",
      "Chắc thắng mới đánh, không chắc thắng không đánh",
      "Đánh chắc, tiến chắc",
      "Cơ động, chủ động, linh hoạt"
    ],
    "correct": 2
  },
  {
    "q": "Cơ quan vật chất của ý thức là yếu tố nào?",
    "options": [
      "Bộ óc người",
      "Thế giới khách quan",
      "Thực tiễn",
      "Thế giới vật chất"
    ],
    "correct": 0
  },
  {
    "q": "Theo quan điểm triết học Mác, chân lý là:",
    "options": [
      "Những ý kiến thuộc về số đông",
      "Những kiến thức khoa học",
      "Những tri thức phù hợp với hiện thực khách quan và được kiểm nghiệm bằng thực tiễn",
      "Những lý luận phù hợp với ý chí, quyền lợi của con người"
    ],
    "correct": 2
  },
  {
    "q": "Chọn phương án đúng. Theo Lênin hai giai đoạn cơ bản của quá trình nhận thức là:",
    "options": [
      "Nhận thức kinh nghiệm và nhận thức lý luận",
      "Nhận thức thông thường và nhận thức khoa học",
      "Nhận thức cảm tính và nhận thức lý tính",
      "Nhận thức cơ bản và nhận thức nâng cao"
    ],
    "correct": 2
  },
  {
    "q": "Phép biện chứng duy vật bao gồm những nguyên lý cơ bản nào?",
    "options": [
      "Nguyên lý về mối liên hệ phổ biến",
      "Nguyên lý về tính hệ thống, cấu trúc",
      "Nguyên lý về mối liên hệ phổ biến và nguyên lý về sự phát triển",
      "Nguyên lý về sự vận động và nguyên lý về sự phát triển"
    ],
    "correct": 2
  },
  {
    "q": "Sự vật mới ra đời bao giờ cũng trên cơ sở những cái đã có của sự vật cũ, qua đó tiến hành chọn lọc những cái tích cực, tiến bộ, phù hợp để tiếp tục phát triển. Điều này thể hiện tính chất gì của sự phát triển?",
    "options": [
      "Tính khách quan",
      "Tính phổ biến",
      "Tính đa đạng, phong phú",
      "Tính kế thừa"
    ],
    "correct": 3
  },
  {
    "q": "Đấu tranh giữa các mặt đối lập là?",
    "options": [
      "Sự tác động qua lại theo xu hướng bài trừ, phủ định lẫn nhau giữa các sự vật, hiện tượng",
      "Sự sự liên hệ, nương tựa vào nhau, làm tiền đề cho nhay tồn tại, không có mặt này thì không có mặt kia",
      "Sự gắn bó lẫn nhau giữa hai mặt đối lập biện chứng",
      "Sự tác động qua lại theo hướng bài trừ, phủ định lẫn nhau giữa các mặt đối lập biện chứng trong một mâu thuẫn"
    ],
    "correct": 3
  },
  {
    "q": "Theo triết học Mác - Lênin, trạng thái nào của các mặt đối lập mà ở đó có sự nương tựa lẫn nhau, tồn tại không tách rời nhau giữa các mặt đối lập, sự tồn tại của mặt này phải lấy sự tồn tại của mặt kia làm tiền đề?",
    "options": [
      "Thống nhất giữa các mặt đối lập",
      "Đấu tranh giữa các mặt đối lập",
      "Thống nhất và đấu tranh giữa các mặt đối lập",
      "Không có trạng thái nào"
    ],
    "correct": 0
  },
  {
    "q": "Nhân tố hàng đầu giữ vai trò quyết định trong lực lượng sản xuất là?",
    "options": [
      "Người lao động",
      "Tư liệu sản xuất",
      "Tư liệu lao động",
      "Đối tượng lao động"
    ],
    "correct": 0
  },
  {
    "q": "Bộ phận có quyền lực mạnh nhất trong kiến trúc thượng tầng của xã hội có đối kháng giai cấp là bộ phận nào sau đây?",
    "options": [
      "Chính trị",
      "Pháp luật",
      "Nhà nước",
      "Đạo đức"
    ],
    "correct": 2
  },
  {
    "q": "Các yếu tố cơ bản của hình thái kinh tế-xã hội gồm?",
    "options": [
      "Lực lượng sản xuất và quan hệ sản xuất",
      "Cơ sở hạ tầng và kiến trúc thượng tầng",
      "Lực lượng sản xuất, quan hệ sản xuất và cơ sở hạ tầng",
      "Lực lượng sản xuất, quan hệ sản xuất và kiến trúc thượng tầng"
    ],
    "correct": 3
  },
  {
    "q": "Nguyên nhân trực tiếp dẫn đến sự ra đời của giai cấp là gì?",
    "options": [
      "Do mâu thuẫn giữa lực lượng sản xuất và quan hệ sản xuất",
      "Do xuất hiện chế độ tư hữu về tư liệu sản xuất",
      "Do chiến tranh",
      "Do tranh giành quyền lực"
    ],
    "correct": 1
  },
  {
    "q": "Giai cấp cơ bản trong xã hội Tư bản chủ nghĩa là giai cấp nào?",
    "options": [
      "Giai cấp tư sản",
      "Giai cấp vô sản",
      "Giai cấp tư sản và giai cấp vô sản",
      "Giai cấp công nhân và giai cấp nông dân"
    ],
    "correct": 2
  },
  {
    "q": "Hình thức đấu tranh nào được xem như là hình thức đấu tranh cao nhất, có ý nghĩa quyết định đến thắng lợi của giai cấp vô sản?",
    "options": [
      "Đấu tranh kinh tế",
      "Đấu tranh chính trị",
      "Đấu tranh xã hội",
      "Đấu tranh tư tưởng"
    ],
    "correct": 1
  },
  {
    "q": "Hình thức cộng đồng người cao nhất và phổ biến nhất của xã hội loài người hiện nay là?",
    "options": [
      "Thị tộc",
      "Bộ tộc",
      "Bộ lạc",
      "Dân tộc"
    ],
    "correct": 3
  },
  {
    "q": "Những phương tiện vật chất mà con người trực tiếp sử dụng để tác động vào đối tượng lao động làm biến đổi chúng nhằm tạo ra của cải vật chất phục vụ nhu cầu con người và xã hội được gọi là?",
    "options": [
      "Tư liệu sản xuất",
      "Tư liệu lao động",
      "Công cụ lao động",
      "Phương tiện lao động"
    ],
    "correct": 2
  },
  {
    "q": "Trong các chế độ xã hội sau đây, chế độ xã hội nào chưa có giai cấp?",
    "options": [
      "Cộng sản nguyên thủy",
      "Chiếm hữu nô lệ",
      "Phong kiến",
      "Tư bản chủ nghĩa"
    ],
    "correct": 0
  },
  {
    "q": "Theo Ăngghen trong các chế độ xã hội sau thì xã hội nào chưa có “Nhà nước”?",
    "options": [
      "Công xã nguyên thủy",
      "Chiếm hữu nô lệ",
      "Phong kiến",
      "Tư bản chủ nghĩa"
    ],
    "correct": 0
  },
  {
    "q": "Nhà nước dù tồn tại dưới hình thức nào thì cũng phản ánh và mang bản chất của?",
    "options": [
      "Dân tộc",
      "Quốc gia",
      "Giai cấp",
      "Tôn giáo"
    ],
    "correct": 2
  },
  {
    "q": "Đâu không phải là đặc trưng cơ bản của Nhà nước?",
    "options": [
      "Nhà nước quản lý cư dân trên một vùng lãnh thổ nhất định",
      "Nhà nước là một cộng đồng thống nhất về văn hóa, tâm lý, tính cách",
      "Nhà nước có hệ thống các cơ quan quyền lực chuyên nghiệp mang tính cưỡng chế đối với mọi thành viên",
      "Nhà nước có hệ thống thuế khóa để nuôi bộ máy chính quyền"
    ],
    "correct": 1
  },
  {
    "q": "Bản chất giai cấp đã quy định chức năng nào của Nhà nước được đặt lên hàng đầu?",
    "options": [
      "Chức năng thống trị chính trị",
      "Chức năng xã hội",
      "Chức năng giáo dục",
      "Chức năng đối ngoại"
    ],
    "correct": 0
  },
  {
    "q": "Theo quan điểm của triết học Mác - Lênin, đã từng tồn tại mấy kiểu nhà nước trong lịch sử?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correct": 1
  },
  {
    "q": "Kiểu nhà nước nào sau đây được xem là nhà nước đặc biệt, nhà nước của số đông thống trị số ít?",
    "options": [
      "Nhà nước chủ nô quý tộc",
      "Nhà nước phong kiến",
      "Nhà nước tư sản",
      "Nhà nước vô sản"
    ],
    "correct": 3
  },
  {
    "q": "Để thực hiện sứ mệnh của mình giai cấp vô sản phải thực hiện những chức năng nào sau đây?",
    "options": [
      "Chức năng đối nội và đối ngoại",
      "Chức năng thống trị chính trị và chức năng xã hội",
      "Chức năng tổ chức xây dựng và chức năng trấn áp",
      "Chức năng thống trị chính trị và chức năng trấn áp"
    ],
    "correct": 2
  },
  {
    "q": "Theo quan điểm mácxít, nhà nước nào khi đã hoàn thành chức năng của nó thì lúc đó nhà nước sẽ “tự tiêu vong”?",
    "options": [
      "Nhà nước chủ nô",
      "Nhà nước phong kiến",
      "Nhà nước tư sản",
      "Nhà nước vô sản"
    ],
    "correct": 3
  },
  {
    "q": "Sự thay đổi căn bản về chất toàn bộ các lĩnh vực của đời sống xã hội được gọi là?",
    "options": [
      "Cách mạng xã hội",
      "Cải cách xã hội",
      "Tiến hóa xã hội",
      "Đảo chính"
    ],
    "correct": 0
  },
  {
    "q": "Hình thái ý thức nào sau đây được xem là sự phản ánh hư ảo sức mạnh của giới tự nhiên bên ngoài lẫn các quan hệ xã hội vào đầu óc con người?",
    "options": [
      "Ý thức đạo đức",
      "Ý thức thẩm mỹ",
      "Ý thức tôn giáo",
      "Ý thức triết học"
    ],
    "correct": 2
  },
  {
    "q": "Nguồn gốc trực tiếp dẫn đến cách mạng xã hội là do?",
    "options": [
      "Mâu thuẫn giữa lực lượng sản xuất và quan hệ sản xuất",
      "Đấu tranh giai cấp",
      "Kết quả đấu tranh của các lực lượng xã hội tiến bộ",
      "Giai cấp cầm quyền muốn duy trì trật tự xã hội"
    ],
    "correct": 1
  },
  {
    "q": "Thời cơ cách mạng là gì?",
    "options": [
      "Là điều kiện, hoàn cảnh kinh tế - xã hội, chính trị bên ngoài tác động đến, là tiền đề diễn ra các cuộc cách mạng xã hội",
      "Là ý chí, niềm tin trình độ giác ngộ và nhận thức của lực lượng cách mạng vào mục tiêu và nhiệm vụ cách mạng, khả năng tập hợp lực lượng cách mạng của giai cấp lãnh đạo cách mạng",
      "Là sự chín muồi của mâu thuẫn gay gắt giữa lực lượng sản xuất và quan hệ sản xuất, sự phát triển đến đỉnh cao của cuộc đấu tranh giai cấp dẫn tới những đảo lộn sâu sắc trong nền tảng kinh tế - xã hội của nhà nước đương thời",
      "Là thời điểm đặc biệt khi điều kiện khách quan và nhân tố chủ quan của cách mạng xã hội đã chín muồi, là lúc thuận lợi nhất có thể bùng nổ cách mạng, có ý nghĩa quyết định đối với thành công của cách mạng"
    ],
    "correct": 3
  },
  {
    "q": "Nguyên nhân sâu xa của sự xuất hiện giai cấp là do?",
    "options": [
      "Nhu cầu trị thủy chống chọi lại thiên tai, lũ lụt",
      "Chiến tranh phân chia lại bờ cõi giữa các quốc gia",
      "Lực lượng sản xuất phát triển làm cho năng suất lao động tăng lên, xuất hiện “của dư”",
      "Những thủ đoạn cướp bóc, những hành vi bạo lực trong xã hội"
    ],
    "correct": 2
  },
  {
    "q": "Kết cấu xã hội - giai cấp là gì?",
    "options": [
      "Là dấu hiệu chủ yếu quy định địa vị kinh tế - xã hội của các giai cấp",
      "Là các mối quan hệ kinh tế - vật chất giữa các tập đoàn người trong phương thức sản xuất",
      "Là tổng thể các giai cấp và mối quan hệ giữa các giai cấp, tồn tại trong một giai đoạn lịch sử nhất định",
      "Là tập đoàn người này chiếm đoạt lao động của tập đoàn người khác do đối lập về địa vị trong một chế độ kinh tế - xã hội nhất định"
    ],
    "correct": 2
  },
  {
    "q": "Đâu không phải là nội dung chủ yếu của cuộc đấu tranh giai cấp ở Việt Nam hiện nay?",
    "options": [
      "Thực hiện thắng lợi sự nghiệp công nghiệp hóa hiện đại hóa theo định hướng tư bản chủ nghĩa",
      "Thực hiện công bằng xã hội, chống áp bức, bất công",
      "Đấu tranh ngăn chặn và khắc phục những tư tưởng và hành động tiêu cực sai trái",
      "Đấu tranh làm thất bại mọi âm mưu và hành động chống phá của thế lực thù địch, bảo vệ độc lập dân tộc, xây dựng thành công chủ nghĩa xã hội"
    ],
    "correct": 0
  },
  {
    "q": "Đối với cách mạng Việt Nam, Chủ tịch Hồ Chí Minh khẳng định: “Muốn cứu nước và giải phóng ….… không có con đường nào khác con đường cách mạng vô sản”. Điền vào chỗ trống từ còn thiếu để hoàn thiện câu nói trên.",
    "options": [
      "Giai cấp",
      "Dân tộc",
      "Đồng bào",
      "Con người"
    ],
    "correct": 1
  },
  {
    "q": "Việc chủ tịch Hồ Chí Minh vận dụng sáng tạo chủ nghĩa Mác - Lênin vào cách mạng ở Việt Nam thể hiện đặc tính nào trong tính độc lập tương đối của ý thức xã hội?",
    "options": [
      "Tính khách quan",
      "Tính lạc hậu",
      "Tính kế thừa",
      "Tính tác động qua lại"
    ],
    "correct": 2
  },
  {
    "q": "Lao động có vai trò gì đối với việc hình thành và phát triển con người:",
    "options": [
      "Lao động có vai trò vừa là sản phẩm vừa là chủ thể của lịch sử",
      "Lao động góp phần điều hòa các quan hệ xã hội của co người",
      "Lao động là điều kiện tiên quyết, cần thiết và chủ yếu quyết định sự hình thành và phát triển của con người cả về phương diện sinh học lẫn phương diện xã hội",
      "Lao động giúp con người sống lương thiện hơn"
    ],
    "correct": 2
  },
  {
    "q": "Quan điểm ủng hộ cái mới tiến bộ, chống lại cái cũ, cái lỗi thời, lạc hậu kìm hãm sự phát triển là quan điểm được rút ra trực tiếp từ:",
    "options": [
      "Quy luật thống nhất và quy luật đấu tranh của các mặt đối lập",
      "Quy luật từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại",
      "Quy luật phủ định của phủ định",
      "Quy luật về mối quan hệ giữa tồn tại xã hội và ý thức xã hội"
    ],
    "correct": 2
  },
  {
    "q": "Nghiên cứu nguyên lý về sự phát triển, yêu cầu muốn nhận thức được khuynh hướng phát triển của sự vật, hiện tượng thì phải tuân thủ nguyên tắc?",
    "options": [
      "Nguyên tắc toàn diện",
      "Nguyên tắc khách quan",
      "Nguyên tắc sáng tạo",
      "Nguyên tắc phát triển"
    ],
    "correct": 3
  },
  {
    "q": "Bệnh chủ quan, duy ý chí biểu hiện như thế nào trong việc định ra chiến lược và sách lược cách mạng?",
    "options": [
      "Căn cứ vào kinh nghiệm lịch sử để định ra chiến lược và sách lược cách mạng",
      "Căn cứ vào kinh nghiệm của các nước khác để định ra chiến lược và sách lược cách mạng",
      "Chỉ căn cứ vào mong muốn chủ quan để định ra chiến lược và sách lược cách mạng",
      "Căn cứ vào thực tiễn để định ra chiến lược và sách lược cách mạng"
    ],
    "correct": 2
  },
  {
    "q": "Thuật ngữ “Tư tưởng Hồ Chí Minh” được dùng theo nghĩa nào?",
    "options": [
      "Là tư tưởng của một cá nhân",
      "Là tư tưởng của một lãnh tụ",
      "Là tư tưởng của một giai cấp, một dân tộc",
      "Là tất cả những vấn đề trên"
    ],
    "correct": 2
  },
  {
    "q": "Điền vào chỗ trống để hoàn thiện đinh nghĩa Tư tưởng Hồ Chí Minh: “Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của […..] , là kết quả của sự vận dụng và phát triển sáng tạo[…..] vào điều kiện cụ thể của nước ta, đồng thời là kết tinh tinh hoa dân tộc và trí tuệ thời đại, giải phóng dân tộc, giải phóng giai cấp, giải phóng con người”.",
    "options": [
      "Cách mạng Việt Nam, chủ nghĩa Mác Lênin",
      "Cách mạng vô sản, chủ nghĩa Mác-Lênin.",
      "Cách mạng hội chủ nghĩa, chủ nghĩa Mác-Lênin",
      "Chủ Nghĩa Mác _ Lênin, cách mạng Việt Nam"
    ],
    "correct": 0
  },
  {
    "q": "Mục đích tư tưởng Hồ Chí Minh là gì?",
    "options": [
      "Giải phóng dân tộc",
      "Giải phóng dân tộc, giải phóng giai cấp và giải phóng con người",
      "Giải phóng các dân tộc thuộc địa",
      "Giải phóng giai cấp và giải phóng con người"
    ],
    "correct": 1
  },
  {
    "q": "Tư tưởng Hồ Chí Minh có vị trí như thế nào trong hệ thống tư tưởng của Đảng Cộng sản Việt Nam?",
    "options": [
      "Là một bộ phận trong hệ thống tư tưởng của đảng ta",
      "Là một bộ phận quan trọng trong hệ thống tư tưởng của Đảng ta.",
      "Là một bộ phận quan trọng trong hệ thống tư tưởng của Đảng ta.",
      "Là nền tảng tư tưởng, kim chỉ nam cho hành động của Đảng."
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, học chủ nghĩa Mác - Lênin để làm gì?",
    "options": [
      "Học thuộc các luận điểm lí luận",
      "Để chứng tỏ trình độ lí luận",
      "Để sống với nhau có nghĩa, có tình",
      "Cả a, b, c đều sai."
    ],
    "correct": 2
  },
  {
    "q": "Điều mong muốn cuối cùng của Hồ Chí Minh là gì?",
    "options": [
      "Xây dựng một nước Việt Nam phồn vinh và cường thịnh",
      "Xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ, giàu mạnh",
      "Xây dựng một nước Việt Nam dân chủ, giàu mạnh, văn minh.",
      "Làm cho mọi người hạnh phúc."
    ],
    "correct": 1
  },
  {
    "q": "Nguyễn Tất Thành lên con tàu amiral Latusơ Tơrơvil để tìm đường cứu nước vào thời gian nào và tại đâu?",
    "options": [
      "Ngày 6/5/1911 tại Bến cảng Nhà Rồng",
      "Ngày 2/6/1911 tại Sài Gòn",
      "Ngày 5/6/1911 tại Bến cảng Nhà Rồng",
      "Ngày 4/6/1911 tại Bến Nhà Rồng"
    ],
    "correct": 2
  },
  {
    "q": "Người thầy giáo đầu tiên của Nguyễn Tất Thành là ai?",
    "options": [
      "Vương Thúc Quí",
      "Nguyễn Sinh Sắc",
      "Trần Tấn",
      "Phan Bội Châu"
    ],
    "correct": 1
  },
  {
    "q": "Nguyễn Tất Thành nói: “Tôi muốn đi ra nước ngoài xem nước Pháp và các các nước khác làm như thế nào, tôi sẽ trở về giúp đồng bào chúng ta”. Câu nói trên vào thời gian nào?",
    "options": [
      "Tháng 6/1911",
      "Tháng 6/1912",
      "Tháng 6/1909",
      "Tháng 6/1910"
    ],
    "correct": 0
  },
  {
    "q": "Nguyễn Ái Quốc sáng lập “Hội Việt Nam cách mạng Thanh Niên” vào thời gian nào?",
    "options": [
      "Tháng 6/1925",
      "Tháng 5/11926",
      "Tháng 6/1926",
      "Tháng 5/1927"
    ],
    "correct": 0
  },
  {
    "q": "Nguyễn Tất Thành dạy học ở trường Dục Thanh vào thời gian nào?",
    "options": [
      "Tháng 9/1908 đến tháng 9/1909",
      "Tháng 9/1910 đến tháng 4/1911",
      "Tháng 9/1910 đến tháng 2/1911",
      "Tháng 1/1910 đến 5/1911"
    ],
    "correct": 2
  },
  {
    "q": "Nguyễn Tất Thành ở nước Mỹ vào thời gian nào?",
    "options": [
      "1911 – 1912",
      "1912- 1913",
      "1912 – 1914",
      "1913- 1914"
    ],
    "correct": 1
  },
  {
    "q": "Nguyễn Tất Thành ở nước Anh vào thời gian nào?",
    "options": [
      "1913- 1914",
      "1914- 1915",
      "1913- 1917",
      "1914 – 1917"
    ],
    "correct": 3
  },
  {
    "q": "“Luận cương của V.I. Lênin làm cho tôi rất cảm động, phấn khởi, sáng tỏ, tin tưởng biết bao. Tôi vui mừng đến phát khóc lên. Ngồi một minh trong buồng tối mà tôi nói to lên nhhư đang nói trước quần chúng đông đảo: hỡi đồng bào bị đọa đày đau khổ? Đây là cái cần thiết cho chung ta, đây là con đường giải phóng của chúng ta”. Câu nói này của Nguyễn Ái Quốc được trích từ tác phẩm nào?",
    "options": [
      "Đời hoạt động của Hồ Chủ tịch",
      "Con đường dẫn tôi đến với chủ nghĩa Mác - Lênin",
      "Lênin vĩ đại",
      "Cách mạng Tháng Mười và con đường vĩ đại"
    ],
    "correct": 1
  },
  {
    "q": "Trong thời gian ở nước ngoài, Nguyễn Tất Thành làm những công việc gì?",
    "options": [
      "Phụ bếp, cào tuyết",
      "Thợ ảnh, làm bánh",
      "Đốt lò, bán báo",
      "Tất cả các công việc trên."
    ],
    "correct": 3
  },
  {
    "q": "Hồ Chí Minh viết tác phẩm “Đường Kách Mệnh” vào năm nào?",
    "options": [
      "Năm 1926",
      "Năm 1927",
      "Năm 1928",
      "Năm 1927"
    ],
    "correct": 1
  },
  {
    "q": "Tác phẩm “Bản án chế độ thực dân Pháp” của Nguyễn Ái Quốc được xuất bản lần đầu tiên vào năm nào?",
    "options": [
      "Năm 1923",
      "Năm 1925",
      "Năm 1926",
      "Năm 1924"
    ],
    "correct": 1
  },
  {
    "q": "Bác Hồ lấy tên Nguyễn Ái Quốc vào thời gian nào?",
    "options": [
      "Khi Bác lên tàu từ bến Nhà Rồng 1911",
      "Khi Bác tham gia sáng lâp Đảng Cộng Sản Pháp tại Đại Hội Tua tháng 12/1920.",
      "Tại Hội Nghị Vécxay (Pháp) ngày 18/6/1919",
      "Khi Bác sang Liên Xô làm việc ở Ban Phương Đông của Quốc tế Cộng sản tháng 6/1923"
    ],
    "correct": 2
  },
  {
    "q": "Nguyễn Ái Quốc từ Liên xô về Quảng Châu (Trung Quốc) vào thời gian nào?",
    "options": [
      "12/1924",
      "11/81924",
      "12/1924",
      "10/1924"
    ],
    "correct": 0
  },
  {
    "q": "Lý do chính của việc Nguyễn Tất Thành đến Pháp?",
    "options": [
      "Để vận động nhân dân Pháp ủng hộ cách mạng Việt Nam",
      "Để tìm hiểu văn minh Pháp",
      "Vì nguồn gốc mọi đau khổ của nhân dân Việt Nam là ở tại “chính quốc”",
      "Để học nghề"
    ],
    "correct": 1
  },
  {
    "q": "Chọn phương án trả lời đúng nhất:",
    "options": [
      "Tư tưởng Hồ Chí Minh là kết quả của sự vận dụng phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện thực tế nước ta.",
      "Tư tưởng Hồ Chí Minh là kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta.",
      "Tư tưởng Hồ Chí Minh là kết quả của sự vận dụng phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện thực tế nước ta.",
      "Tư tưởng Hồ Chí Minh là kết quả của sự sáng tạo chủ nghĩa Mác – Lênin vào điều kiện thực tế của nước ta."
    ],
    "correct": 1
  },
  {
    "q": "Nguyễn Ái Quốc đọc “Sơ thảo lần thứ nhất về vấn đề dân tộc và thuộc địa của Lênin vào thời gian nào?",
    "options": [
      "7/1917",
      "7/1918",
      "7/1920",
      "7/1922"
    ],
    "correct": 2
  },
  {
    "q": "Nguyễn Ái Quốc tán thành Quốc tế III, tham gia thành lập Đảng Cộng sản Pháp khi nào?",
    "options": [
      "12/1918",
      "12/1919",
      "12/1920",
      "12/1923"
    ],
    "correct": 2
  },
  {
    "q": "Nguyễn Ái Quốc đã thành lập Hội Việt Nam cách mạng thanh niên ở đâu?",
    "options": [
      "Hương Cảng (Trung Quốc)",
      "Thượng Hải (Trung Quốc)",
      "Quảng Châu (Trung Quốc)",
      "Cao Bằng (Việt Nam)"
    ],
    "correct": 2
  },
  {
    "q": "Tư tưởng Hồ Chí Minh về con đường cứu nước Việt Nam được hình thành cơ bản vào thời gian nào?",
    "options": [
      "1917",
      "1920",
      "1930",
      "1945"
    ],
    "correct": 2
  },
  {
    "q": "Hồ Chí Minh đến với chủ nghĩa Mác – Lênin và trở thành người Cộng sản đầu tiên của Việt Nam vào thời gian nào?",
    "options": [
      "1917",
      "1920",
      "1930",
      "1945"
    ],
    "correct": 1
  },
  {
    "q": "Các bài giảng của Nguyễn Ái Quốc tại các lớp huấn luyện cán bộ tuyên truyền của hội Liên hiệp các dân tộc bị áp bóc lột tập hợp lại và xuất bản thành tác phẩm gì?",
    "options": [
      "Con Rồng tre",
      "Bản án chế dộ thực dân Pháp",
      "Lênin và Phương Đông",
      "Đường cách mệnh"
    ],
    "correct": 3
  },
  {
    "q": "Hồ Chí Minh đã tiếp thu những yếu tố nào của Phật Giáo?",
    "options": [
      "Lòng thương người",
      "Tinh thần cứu khổ, cứu nạn",
      "Tinh thần từ bi, bác ái",
      "Cả ba phương án trên"
    ],
    "correct": 3
  },
  {
    "q": "Tư tưởng Hồ Chí Minh được hình thành từ những tiền đề tư tưởng – lý luận nào?",
    "options": [
      "Chủ nghĩa Mác – Lênin",
      "Những giá trị truyền thống tốt đẹp của dân tộc",
      "Tinh hoa văn hóa nhân loại",
      "Tất cả a, b, c"
    ],
    "correct": 3
  },
  {
    "q": "Nội dung nào sau đây nằm trong Cương lĩnh đầu tiên của Đảng?",
    "options": [
      "Đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến, làm cho nước Nam hoàn toàn độc lập.",
      "Tư sản dân quyền cách mạng là thời kỳ dự bị để làm xã hội cách mạng.",
      "Chỉ có giải phóng giai cấp vô sản thì mới giải phóng được dân tộc.",
      "Đảng có vững cách mạng mới thành công."
    ],
    "correct": 0
  },
  {
    "q": "Tư tưởng Hồ Chí Minh được hình thành từ những nguồn gốc nào?",
    "options": [
      "Những điều kiện lịch sử - xã hội trong nước và thế giới",
      "Những tiền đề tư tưởng – lý luận",
      "Những phẩm chất chủ quan Hồ Chí Minh",
      "Cả a, b, c"
    ],
    "correct": 3
  },
  {
    "q": "Trong những tiền đề tư tưởng – lý luận, tiền đề nào quyết định bản chất cách mạng và khoa học của tư tưởng Hồ Chí Minh?",
    "options": [
      "Chủ nghĩa Mác – Lênin",
      "Tinh hoa văn hóa dân tộc",
      "Tinh hoa văn hoa nhân loại",
      "Chủ nghĩa tam dân của Tôn Trung Sơn"
    ],
    "correct": 0
  },
  {
    "q": "Hồ Chí Minh viết: “Tất cả các dân tộc trên thế giới sinh ra đều binh đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do”. Câu này được trích trong tác phẩm nào?",
    "options": [
      "Đường cách mệnh",
      "Bản án chế độ thực dân Pháp",
      "Tuyên ngôn đọc lập",
      "Tuyên ngôn của Đảng Cộng sản"
    ],
    "correct": 2
  },
  {
    "q": "Nền tảng tư tưởng và kim chỉ nam cho hành động của Đảng và cách mạng Việt Nam là?",
    "options": [
      "Chủ nghĩa yêu nước",
      "Chủ nghĩa Mác – Lênin",
      "Tư tưởng Hồ Chí Minh",
      "Chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh"
    ],
    "correct": 3
  },
  {
    "q": "Trong các giá trị truyền thống dân tộc Việt Nam hình thành nên tư tưởng Hồ Chí Minh, yêu tố nào giữ vị trí hàng đầu?",
    "options": [
      "Chủ nghĩa yêu nước",
      "Truyền thống đoàn kết",
      "Truyền thống ham học hỏi",
      "Truyền thống lao động cần cù, sáng tạo"
    ],
    "correct": 0
  },
  {
    "q": "Tổ chức cộng sản nào ra đời đầu tiên ở Việt Nam?",
    "options": [
      "An Nam Cộng sản Đảng",
      "Đông Dương Cộng sản Đảng",
      "Đông Dương Cộng sản Liên đoàn",
      "Hội Việt Nam Cách mạng Thanh niên"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, học chủ nghĩa Mác – Lênin để làm gì",
    "options": [
      "Học thuộc các luận điểm lý luân",
      "Để chứng tỏ trình độ lý luận",
      "Để sống với nhau có nghĩa, có tình",
      "Cả a,b,c đều sai"
    ],
    "correct": 2
  },
  {
    "q": "Phong trào cách mạng Việt Nam cuối thế kỷ XIX, đầu thế kỷ XX có điểm gì chung?",
    "options": [
      "Tinh thần yêu nước rất cao",
      "Gây tiếng vang lớn trong quần chúng nhân dân",
      "Ý chí căm thù giặc sâu sắc",
      "Cả a,b,c đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, giặc nội xâm bao gồm những loại giặc nào?",
    "options": [
      "Tham ô",
      "Lãng phí, quan liêu",
      "Chủ nghĩa cá nhân",
      "Cả a, b, c đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, “căn bệnh” nào là “căn bệnh mẹ đẻ ra hàng trăm thứ căn bệnh con nguy hiểm khác”?",
    "options": [
      "Chủ nghĩa cá nhân",
      "Tham ô",
      "Lãng phí",
      "Quan liêu"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, ở đời và làm người thì phải làm gì?",
    "options": [
      "Yêu nước",
      "Thương dân",
      "Thương nhân loại bị áp bức",
      "Cả a, b, c đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Nhờ tiếp thu yếu tố nào mà Nguyễn Ái Quốc đã từ một nhà yêu nước trở thành một người cộng sản?",
    "options": [
      "Chủ nghĩa Mác – Lênin",
      "Chủ nghĩa yêu nước",
      "Chủ nghĩa Tam dân",
      "Chủ nghĩa hiện sinh"
    ],
    "correct": 0
  },
  {
    "q": "Vì sao giai cấp nông dân không thể lãnh đạo được cuộc cách mạng xã hội chủ nghĩa?",
    "options": [
      "Họ đông nhưng không mạnh",
      "Họ không có chính Đảng",
      "Họ không đại diện cho phương thức sản xuất tiên tiến",
      "Họ không có hệ tư tưởng độc lập và không đại diện cho phương thức sản xuất tiên tiến"
    ],
    "correct": 3
  },
  {
    "q": "Việt Nam Quốc Dân Đảng được thành lập vào thời gian nào?",
    "options": [
      "12/1927",
      "8/1926",
      "11/1926",
      "7/1925"
    ],
    "correct": 0
  },
  {
    "q": "Có bao nhiêu phương hướng khi xây dựng chủ nghĩa xã hội ở Việt Nam?",
    "options": [
      "05 phương hướng",
      "06 phương hướng",
      "07 phương hướng",
      "08 phương hướng"
    ],
    "correct": 3
  },
  {
    "q": "Cơ quan ngôn luận của Tổ chức Việt Nam Thanh niên cách mạng đồng chí hội là tờ báo?",
    "options": [
      "Người cùng khổ",
      "Thanh niên",
      "Nhân đạo",
      "Lao động"
    ],
    "correct": 1
  },
  {
    "q": "Sau hành trinh tìm đường cứu nước, Bác Hồ về nước trực tiếp lãnh đạo cách mạng Việt Nam vào ngày tháng năm nào?",
    "options": [
      "28/01/1941",
      "28/01/1942",
      "12/8/1942",
      "19/12/1941"
    ],
    "correct": 0
  },
  {
    "q": "Chọn cụm từ thích hợp điền vào chỗ trống theo tư tưởng Hồ Chí Minh: “Muốn người ta giúp cho thì trước hết minh phải…",
    "options": [
      "Giúp người ta trước",
      "Tự cố gắng đứng dậy",
      "Tự giúp lấy mình đã",
      "Kêu gọi sự giúp đỡ"
    ],
    "correct": 2
  },
  {
    "q": "Giai đoạn Hồ Chí Minh vượt qua thử thách, kiên định con đường đã xác định cho cách mạng Việt Nam được tính từ:",
    "options": [
      "Từ năm 1911 đến năm 1920",
      "Từ năm 1920 đến năm 1930",
      "Từ năm 1930 đến năm 1945",
      "Từ năm 1945 đến năm 1969"
    ],
    "correct": 2
  },
  {
    "q": "Nội dung nào sau đây phản ánh đúng vai trò của khối đại đoàn kết dân tộc trong sự nghiệp xây dựng và bảo vệ Tổ quốc hiện nay?",
    "options": [
      "Là nguồn sức mạnh để bảo vệ độc lập, chủ quyền của đất nước.",
      "Là nền tảng để tiến hành liên minh với các dân tộc láng giềng.",
      "Là cơ sở để xóa bỏ mọi mâu thuẫn trong xã hội Việt Nam.",
      "Là cơ sở để mở rộng, giao lưu và tiếp thu văn hóa bên ngoài."
    ],
    "correct": 0
  },
  {
    "q": "Chọn cụm từ đúng điền vào chỗ trống. Theo Hồ Chí Minh, “Muốn cứu nước và … không có con đường nào khác con đường…”",
    "options": [
      "Giải phóng dân tộc; cách mạng vô sản",
      "Giải phóng dân tộc; cách mạng tư sản",
      "Giành độc lập; cách mạng vô sản",
      "Giành độc lập, tự do; cách mạng văn hóa"
    ],
    "correct": 0
  },
  {
    "q": "Hồ chí Minh xác định, cách mạng Việt nam phải trải qua những thời kỳ nào?",
    "options": [
      "Cách mạng tư sản và cách mạng vô sản",
      "Cách mạng giải phóng dân tộc và cách mạng xã hội chủ nghĩa",
      "Cách mạng ruộng đất và cách mạng tư sản",
      "Cách mạng phong kiến và cách mạng vô sản"
    ],
    "correct": 1
  },
  {
    "q": "Trong tư tưởng Hồ Chí Minh về giải phóng dân tộc, giải phong giai cấp, giải phóng con người. Hồ Chí Minh đặt lên hàng đầu nhiệm vụ gì?",
    "options": [
      "Giải phóng dân tộc",
      "Giải phóng con người",
      "Giải phóng giai cấp",
      "Cả a,b,c đều đúng"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, lực lượng giải phóng dân tộc bao gồm:",
    "options": [
      "Nông dân",
      "Công nhân, nông dân, trí thức",
      "Công nhân",
      "Toàn dân tộc"
    ],
    "correct": 3
  },
  {
    "q": "Nội dung nào dưới đây SAI khi nói về khái niệm Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam?",
    "options": [
      "Là nhà nước của nhân dân",
      "Là nhà nước của dân, do dân, vì dân",
      "Là nhà nước riêng của giai cấp công nhân",
      "Là nhà nước của giai cấp công nhân và các tầng lớp khác"
    ],
    "correct": 2
  },
  {
    "q": "Trong tư tưởng Hồ Chí Minh, nhiệm vụ hàng đầu, trên hết và trước hết của cách mạng Việt Nam là:",
    "options": [
      "Giải phóng dân tộc",
      "Giải phóng giai cấp",
      "Giải phóng con người",
      "Giải phóng giai cấp và giải phóng con người"
    ],
    "correct": 0
  },
  {
    "q": "Các lực lượng thực hiện giải phóng dân tộc, giải phóng giai cấp, giải phóng con người theo tư tưởng Hồ Chí Minh là:",
    "options": [
      "Đảng Cộng sản",
      "Khối đại đoàn kết dân tộc, đoàn kết toàn dân mà nòng cốt liên minh công – nông – trí thức",
      "Các lực lượng cách mạng",
      "Tất cả a,b,c đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "“Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do”. Hồ Chí Minh nói câu đó trong văn kiện nào?",
    "options": [
      "Tuyên ngôn độc lập",
      "Đường cách mệnh",
      "Bản án chế độ thực dân Pháp",
      "Lời kêu gọi toàn quốc kháng chiến"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, cách mạng giải phóng dân tộc muốn giành thắng được lợi phải đi theo con đường nào?",
    "options": [
      "Con đường cứu nước mà những bậc tiền bối đã đi qua",
      "Con đường cách mạng tư sản",
      "Con đường cách mạng vô sản",
      "Cách mạng theo lập trường phong kiến"
    ],
    "correct": 2
  },
  {
    "q": "Sức mạnh dân tộc Việt Nam bao gồm những yếu tố nào?",
    "options": [
      "Chủ nghĩa yêu nước",
      "Tinh thần đoàn kết",
      "Ý thức tự lực, tự cường",
      "Cả a, b,c đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Trước khi Đảng Cộng sản Việt Nam ra đời, tình cảnh cách mạng Việt Nam như thế nào?",
    "options": [
      "Khủng hoảng về đường lối cứu nước",
      "Cách mạng Việt Nam vô cùng thuận lợi",
      "Mọi phong trào cách mạng đều thăng lợi",
      "Cả a, b,c đều sai"
    ],
    "correct": 0
  },
  {
    "q": "Luận điểm nào sau đây là sai? Sức mạnh dân tộc trong tư tưởng Hồ Chí Minh bao gồm?",
    "options": [
      "Chủ nghĩa yêu nước Việt Nam",
      "Văn hóa truyền thống dân tộc Việt Nam",
      "Tinh thần đoàn kết, ý thức tự lực, tự cường",
      "Tài nguyên thiên nhiên"
    ],
    "correct": 3
  },
  {
    "q": "Nội dung cơ bản trong con đường cứu nước của Hồ Chí Minh là:",
    "options": [
      "Độc lập dân tộc gắn liền với chủ nghĩa xã hội",
      "Giành chính quyền về tay nhân dân",
      "Giải phóng con người",
      "Thành lập Đảng Cộng sản Việt Nam"
    ],
    "correct": 0
  },
  {
    "q": "Tìm câu trả lời đúng nhất: Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam mang bản chất của giai cấp công nhân vì sao?",
    "options": [
      "Nhà nước có được là thành quả cách mạng của quần chúng nhân dân lao động.",
      "Nhà nước có được là thành quả cách mạng của giai cấp công nhân.",
      "Nhà nước có được là thành quả cách mạng dưới sự lãnh đạo của Đảng Cộng sản Việt Nam.",
      "Nhà nước có được là thành quả cách mạng của quần chúng nhân dân lao động do giai cấp công nhân thông qua chính đảng là Đảng Cộng sản lãnh đạo."
    ],
    "correct": 3
  },
  {
    "q": "Chủ tịch Hồ Chí Minh ra lời kêu gọi toàn quốc kháng chiến “Thà hy sinh tất cả chứ không chịu mất nước, không chịu làm nô lệ” vào thời điểm nào?",
    "options": [
      "Đêm ngày 18/9/1946",
      "Ngày 20/12/1946",
      "Đêm ngày 19/12/1946",
      "Ngày 25/11/1946"
    ],
    "correct": 2
  },
  {
    "q": "Hồ Chí Minh là người đấu tranh đòi quyền độc lập cho:",
    "options": [
      "Cả thế giới",
      "Dân tộc Việt Nam và tất cả các dân tộc bị áp bức trên thế giới",
      "Dân tộc Việt Nam",
      "Các dân tộc thuộc địa ở Đông Dương"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, cách mạng giải phóng dân tộc muốn thắng lợi phải:",
    "options": [
      "Có tiềm lực mạnh",
      "Có tổ chức đoàn thể Lãnh đạo",
      "Có một cá nhân xuất săc lãnh đạo",
      "Có Đảng của giai cấp công nhân lãnh đạo"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, cách mạng giải phóng dân tộc muốn giành được thắng lợi cần phải:",
    "options": [
      "Thực hiện bằng con đường bạo lực",
      "Thực hiện bằng con đường bạo lực, kết hợp lực lượng chính trị của quần chúng với lực lượng vũ trang nhân dân",
      "Kết hợp lực lượng chính trị của quần chúng với lực lượng vũ trang nhân dân",
      "Dựa vào sự thắng lợi của cách mạng vô sản ở chính quốc"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ chí Minh, độc lập, tự do là:",
    "options": [
      "Quyền thiêng liêng của tất cả các dân tộc",
      "Quyền bất khả xâm phạm của các dân tộc",
      "Quyền tự quyết dân tộc",
      "Quyền thiêng liêng và bất khả xâm phạm của tất cả các dân tộc"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, vận dụng chủ nghĩa Mác – Lênin cần phải:",
    "options": [
      "Phù hợp với từng hoàn cảnh, từng đối tượng",
      "Trung thành tuyệt đói với chủ nghĩa Mác – Lênin",
      "Đảm bảo tính chính xác",
      "Kế thừa chủ nghĩa Mác – Lênin"
    ],
    "correct": 0
  },
  {
    "q": "Kết hợp nhuần nhuyễn dân tộc với giai cấp, độc lập dân tộc gắn liền với chủ nghĩa xã hội, phản ánh:",
    "options": [
      "Quy luật khách quan của cách mạng giải phóng dân tộc trong thời đại cách mạng vô sản",
      "Mối quan hệ giữa mục tiêu giải phóng dân tộc, giải phóng giai cấp và giải phóng con người",
      "Mối quan hệ gữa mục tiêu độc lập dân tộc và chủ nghĩa xã hội",
      "Cả a, b, c đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "cách mạng giải phóng dân tộc trong thời đại mới phải do Đảng Cộng sản lãnh đạo để:",
    "options": [
      "Giác ngộ, tổ chức, tập hợp dân chúng; đoàn kết với vô sản và các dân tộc bị áp bức trên thế giới",
      "Đoàn kết với vô sản và các dân tộc bị áp ức trên thế giới",
      "Đảng thay giai cấp công nhân giành cính quyền về tây nhân dân",
      "Lập ra chính quyền của dân, do dân, vì dân"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ chí Minh, cách mạng giải phóng dân tộc có khả năng giành thắng lợi trước cách mạng vô sản ở chính quốc, vì:",
    "options": [
      "Kẻ thù ở thuộc địa yếu hơn kẻ thù của giai cấp vô sản ở chính quốc",
      "Lực lượng cách mạng ở thuộc địa đông và mạnh hơn lực lượng cách mạng ở chính quốc",
      "Nọc độc và sức song của con rắn độc tư bản chủ nghĩa tập trung ở các nước thuộc địa hơn ở các nước chính quốc",
      "Các nước thuộc địa có sự giúp đỡ của Quốc tế cộng sản"
    ],
    "correct": 2
  },
  {
    "q": "Kiên trì con đường Hồ Chí Minh đã lựa chọn nghĩa là:",
    "options": [
      "Hội nhập với kinh tế thế giới",
      "Thực hiện mục tiêu độc lập dân tộc gắn liền với chủ nghĩa xã hội",
      "Giữ vững nền độc lập dân tộc",
      "Thực hiện triệt để cuộc cách mạng dân tộc dân chủ nhân dân"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, thực chất của giải phóng giai cấp là:",
    "options": [
      "Xóa bỏ giai cấp bóc lột với tư cách là giai cấp thống trị xã hội",
      "Tiêu diệt cá nhân những con người thuộc giai cấp bóc lột",
      "Thay giai cấp thống trị này bằng giai cấp thống trị khác",
      "Cả a,b,c đều đúng"
    ],
    "correct": 0
  },
  {
    "q": "Giải phóng dân tộc theo tư tưởng Hồ Chí Minh là:",
    "options": [
      "Đánh đổ ách áp bức, thống trị của đế quốc thực dân giành độc lập dân tộc, hình thành nhà nước dân tộc độc lập và tự do lựa chọn con đường phát triển của dân tộc phù hợp với xu thế của thời đại",
      "Đánh đổ ách áp bức, thống trị của đế quốc thực dân giành độc lập dân tộc",
      "Đánh đổ ách áp bức thống trị của đế quốc, thực dân giành độc lập dân tộc",
      "Đánh đổ địa chủ phong kiến đem lại ruộng đất cho nông dân"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, “ Giải phóng dân tộc, giải phóng giai cấp, giải phóng con người thống nhất với nhau là tư tưởng …”",
    "options": [
      "Triệt để nhất",
      "An toàn nhất",
      "Phù hợp nhất",
      "Thông minh nhất"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, chủ nghĩa cộng sản dễ thich ứng ở đâu hơn?",
    "options": [
      "Ở các ước tư bản phát triển nhất",
      "Ở các nước châu Á, phương Đông",
      "Ở các nước châu Âu",
      "Ở các nước lạc hậu"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, bạo lực cách mạng là đấu tranh:",
    "options": [
      "Kết hợp vũ trang và chính trị",
      "Vũ trang",
      "Chính trị",
      "Vừa vũ trang, vừa hòa bình"
    ],
    "correct": 0
  },
  {
    "q": "Nội dung của chủ trương phát triển kinh tế, xã hội, văn hóa, con người ở Việt Nam hiện nay bao gồm:",
    "options": [
      "Chủ trương phát triển kinh tế, con người.",
      "Chủ trương phát triển văn hóa, xã hội.",
      "Chủ trương phát triển văn hóa, kinh tế.",
      "Chủ trương phát triển kinh tế, xã hội, văn hóa, con người."
    ],
    "correct": 3
  },
  {
    "q": "Trong Hồ Chí Minh, tư tưởng bạo lực cách mạng luôn thống nhất với yếu tố nào?",
    "options": [
      "Cách mạng không ngừng",
      "Tư tưởng nhân đạo hòa bình",
      "Tư tưởng đấu tranh ngoại giao",
      "Đấu tranh chính trị"
    ],
    "correct": 1
  },
  {
    "q": "Hồ Chí Minh coi yếu tố nào là động lực của đất nước?",
    "options": [
      "Chủ nghĩa yêu nước dân tộc Việt Nam",
      "Chủ nghĩa dân tộc",
      "Chủ nghĩa cá nhân",
      "Giai cấp công nhân"
    ],
    "correct": 1
  },
  {
    "q": "Chọn cụm từ đúng điền vào chỗ trống: Đại hội IX của Đảng xác định tưởng Hồ Chí Minh “là … của Đảng và của dân tộc ta”",
    "options": [
      "Cẩm nang",
      "Đường lối",
      "Tài sản quí báu",
      "Tài sản tinh thần to lớn"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, cách mạng giải phóng dân tộc là sự nghiệp đoàn kết của:",
    "options": [
      "Toàn dân, trên cơ sở liên minh công – nông",
      "Công nhân, nông dân và tầng lớp trí thức",
      "Giai cấp công nhân và nông dân",
      "Giai cấp công nhân"
    ],
    "correct": 0
  },
  {
    "q": "Chọn cụm từ đúng điền vào chỗ trống theo tư tưởng Hồ Chí Minh: “Toàn quốc đồng bào hãy đứng dậy …. mà tự giải phóng cho ta”",
    "options": [
      "Dựa vào sự giúp đỡ quốc tế",
      "Dựa vào sự đoàn kết toàn dân",
      "Dưới sự lãnh đạo của Đảng",
      "Đem sức ta"
    ],
    "correct": 3
  },
  {
    "q": "Chọn cụm từ đúng điền vào chỗ trống theo tư tưởng Hồ Chí Minh: “Toàn thể dân tộc Việt Nam quyết đem … để giữ vững quyền tự do, độc lập ấy”",
    "options": [
      "Tất cả tinh thần và lực lượng",
      "Toàn bộ sức lực",
      "Tất cả tinh thần và lực lượng, tính mạng và của cải",
      "Toàn bộ của cải"
    ],
    "correct": 2
  },
  {
    "q": "Chọn cụm từ đúng điền vào chỗ trống theo Hồ Chí Minh: “tôi chỉ có một ham muốn, ham muốn tột bậc, là làm sao cho nước ta hoàn toàn được …, dân ta hoàn toàn tự do, đồng bào ta ai cũng có cơm ăn, áo mặc, ai cũng được học hành”",
    "options": [
      "Nhanh chóng độc lập",
      "Thắng lợi",
      "Hoàn toàn độc lập",
      "Giải phóng"
    ],
    "correct": 2
  },
  {
    "q": "Theo Hồ Chí Minh, khát vọng lớn nhất của các dân tộc thuộc địa là gì?",
    "options": [
      "Cơm áo và ruộng đất",
      "Hòa bình và ruộng đất",
      "Quyền bình đẳng",
      "Độc lập, tự do"
    ],
    "correct": 3
  },
  {
    "q": "Ham muốn tột bậc của Hồ Chí Minh là gì?",
    "options": [
      "Nước được độc lập",
      "Đồng bào ai cũng có cơm ăn, áo mặc, ai cũng được học hành",
      "Dân được tự do",
      "Gồm cả a,b,c"
    ],
    "correct": 3
  },
  {
    "q": "Tư tưởng cốt lõi trong tư tưởng Hồ Chí Minh là gì?",
    "options": [
      "Tư tưởng về giải phóng dân tộc, giải phóng giai cấp, giải phóng con người",
      "Tư tưởng về đạo đức cách mạng",
      "Tư tưởng về kết hợp sức mạnh dân tộc với sức mạnh thời đại",
      "Tư tưởng về độc lập dân tộc gắn liền vơi chủ nghĩa xã hội"
    ],
    "correct": 3
  },
  {
    "q": "Vấn đề dân tộc trong tư tưởng Hồ Chí Minh là sự kết hợp nhuần nhuyễn giữa:",
    "options": [
      "Dân tộc và giai cấp",
      "Độc lập dân tộc và chủ nghĩa xã hội",
      "Chủ nghĩa yêu nước và chủ nghĩa quốc tế",
      "Cách mạng thuộc địa và cách mạng vô sản"
    ],
    "correct": 1
  },
  {
    "q": "Câu trả lời nào KHÔNG PHẢI là nội dung về phát triển văn hóa, con người Việt Nam?",
    "options": [
      "Xây dựng con người Việt Nam phát triển toàn diện",
      "Xây dựng môi trường văn hóa lành mạnh",
      "Xây dựng văn hóa trong chính trị và kinh tế",
      "Quản lý, phát triển xã hội, thực hiện công bằng xã hội"
    ],
    "correct": 3
  },
  {
    "q": "Động lực cơ bản và trực tiếp của cách mạng Xã hội chủ nghĩa là ai?",
    "options": [
      "Giai cấp nông dân",
      "Giai câp công nhân",
      "Giai cấp tư sản",
      "Cả a, b, c đều đúng"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, động lực quan trọng nhất của chủ nghĩa xã hội là gì?",
    "options": [
      "Khoa học – kỹ thuật",
      "Tài nguyên thiên nhiên",
      "Văn hóa",
      "Con người"
    ],
    "correct": 3
  },
  {
    "q": "Chức năng cơ bản của Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam là gì?",
    "options": [
      "Đảm bảo an ninh chính trị và trật tự an toàn xã hội.",
      "Trấn áp các giai cấp đối kháng.",
      "Tổ chức và xây dựng.",
      "Trấn áp, tổ chức và xây dựng."
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, để phát huy sức mạnh cá nhân người lao động, cần phải:",
    "options": [
      "Tác động vào nhu cầu và lợi ích thiết thân của con người",
      "Tác động vào động lực chính trị - tinh thần của con người",
      "Tác động vào sở thích cá nhân của con người",
      "Tác động vào nguyệ vọng và mong muốn của con người"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, nhiệm vụ lịch sử của thời kỳ quá độ là:",
    "options": [
      "Xây dựng nền tảng vật chất và kỹ thuật của thời kỳ quá độ",
      "Xây dựng nền tảng vật chất và kỹ thuật cho chủ nghĩa xã hội; cải tạo xã hội cũ và xây dựng xã hội mới",
      "Cải tạo nền kinh tế cũ và xây dựng nền kinh tế mới",
      "Đập tan chế độ thực dân và phong kiến"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, trong thời kỳ quá độ, thành phần kinh tế phải đảm bảo ưu tiên cho nó phát triển là:",
    "options": [
      "Kinh tế hợp tác xã",
      "Kinh tế tư bản tư nhân",
      "Kinh tế quốc doanh",
      "Kinh tế cá thể - tiểu chủ"
    ],
    "correct": 1
  },
  {
    "q": "Hồ Chí Minh đề cập đến chủ nghĩa xã hội nhiều nhất vào thời gian nào?",
    "options": [
      "1920 -1930",
      "1930 – 1945",
      "1945 – 1954",
      "1954 – 1969"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, mục tiêu của chủ nghĩa xã hội là:",
    "options": [
      "Không ngừng cải thiện đời sống nhân dân",
      "Không ngừng cải thiện và nâng cao đời sống của nhân dân lao động",
      "Không ngừng nâng cao đời sống của nhân dân",
      "Đảm bảo quyền làm chủ của nhân dân"
    ],
    "correct": 1
  },
  {
    "q": "Trong chế độ xã hội chủ nghĩa, theo Hồ Chí Minh: “Chủ nghĩa xã hội là lấy nhà máy, xe lửa, ngân hàng làm…",
    "options": [
      "Công hữu",
      "Sở hữu chung",
      "Của chung",
      "Tư hữu"
    ],
    "correct": 2
  },
  {
    "q": "Theo Hồ Chí Minh, đấu tranh chống chủ nghĩa cá nhân là:",
    "options": [
      "Chỉ bảo vệ lợi ích của tập thể",
      "Loại bỏ lợi ích cá nhân",
      "Bảo vệ lợi ích cá nhân",
      "Không dày xéo lên lợi ích cá nhân"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, nền kinh tế mà chúng ta xây dựng phải được tạo lập trên cơ sở:",
    "options": [
      "Nền nông nghiệp hiện đại",
      "Nền công nghiệp hiện đại",
      "Nền khoa học kỹ thuật phát triển",
      "Chế độ công hữu về tư liệu sản xuất"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, kẻ thù hung ác của chủ nghĩa xã hội là gì:",
    "options": [
      "Tham ô, lãng phí",
      "Chủ nghĩa cá nhân",
      "Các lực lượng phản động",
      "Thói hư, tật xấu"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, đặc trưng nổi bật của chủ nghĩa xã hội là gì?",
    "options": [
      "Khoa học – kỹ thuật phát triển",
      "Cơ cấu công – nông nghiệp hợp lý",
      "Sở hữu xã hội về tư liệu sản xuất",
      "Sở hữu tư nhân về tư liệu sản xuất"
    ],
    "correct": 2
  },
  {
    "q": "Bàn về tổ chức hợp tác xã, Hồ Chí Minh nhấn mạnh nguyên tắc:",
    "options": [
      "Làm đồng loạt",
      "Làm dần dần, từ thấp đến cao, tự nguyện, cùng có lợi,chống chủ quan, gò ép, hình thức",
      "Khẩn trương xây dựng cho được các hợp tác xã",
      "Làm naanh chóng"
    ],
    "correct": 1
  },
  {
    "q": "Chọn cụm từ điền vào chỗ trống đúng với tư tưởng Hồ Chí Minh: “Việt Nam đi lên chủ nghĩa xã hội từ một nước thuộc địa, nửa phong kiến…”",
    "options": [
      "Bỏ qua giai đoạn phát triển tư bản chủ nghĩa",
      "Bỏ qua chế độ tư bản chủ nghĩa",
      "Không kinh qua giai đoạn phát triển TBCN",
      "Xuyên qua CNTB"
    ],
    "correct": 2
  },
  {
    "q": "Chọn cụm từ điền vào chỗ trống đúng với tư tưởng Hồ Chí Minh: “Nông dân giàu thì nước ta giàu, … thịnh thì nước ta thịnh”",
    "options": [
      "Công nghiệp",
      "Nông nghiệp",
      "Thương nghiệp",
      "Nông dân"
    ],
    "correct": 1
  },
  {
    "q": "Nhà nước pháp quyền xã hội chủ nghĩa ở Việt Nam có mấy đặc trưng cơ bản?",
    "options": [
      "05 đặc trưng cơ bản",
      "06 đặc trưng cơ bản",
      "07 đặc trưng cơ bản",
      "08 đặc trưng cơ bản"
    ],
    "correct": 0
  },
  {
    "q": "Trong thời kỳ quá độ lên chủ nghĩa xã hội, Hồ Chí Minh chủ trương đối xử với giai cấp tư sản dân tộc như thế nào?",
    "options": [
      "Không xóa bỏ quyền sở hữu về tư liệu sản xuất của họ",
      "Xóa bỏ quyền sở hữu về tư liệu sản xuất của họ",
      "Đưa họ vào kinh tế tập thể",
      "Đánh đổ họ với tư cách là một giai cấp bóc lột"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, cách làm của chủ nghĩa xã hội là:",
    "options": [
      "Phải dựa vào sự giúp đỡ của xã hội chủ nghĩa",
      "Nhà nước phải ban phát từ trên xuống",
      "Đem tài dân, sức dân, của dân để làm lợi cho dân",
      "Dựa vào nhà nước và sự giúp đỡ của các nước khác"
    ],
    "correct": 2
  },
  {
    "q": "Theo Hồ Chí Minh, con đường đi lên chủ nghĩa xã hội trong nông nghiệp bao gồm những bước:",
    "options": [
      "Cải ách ruộng đất",
      "Xây dựng hợp tác xã cấp thấp và cấp cao",
      "Xã hội hóa nông thôn",
      "Cả a,b,c đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Có mấy định hướng lớn để phát triển kinh tế-xã hội ở Việt Nam?",
    "options": [
      "03 định hướng",
      "04 định hướng",
      "05 định hướng",
      "06 định hướng"
    ],
    "correct": 1
  },
  {
    "q": "Luận điểm nào sau đây sai? Để đảm bảo thực hiện thắng lợi chủ nghĩa xã hội ở Việt Nam trong thời kỳ quá độ, theo Hồ Chí Minh phải:",
    "options": [
      "Tăng cường sự lãnh đạo của Đảng, vai trò quản lý của nhà nước",
      "Đẩy mạnh quan hệ quốc tế",
      "Phát huy tính tích cực, chủ động của các tổ chức chính trị - xã hội",
      "Xây dựng đội ngũ cán bộ đủ đức, đủ tài"
    ],
    "correct": 1
  },
  {
    "q": "Để đảm bảo thực hiện thắng lợi chủ nghĩa xã hội ở Việt Nam trong thời kỳ quá độ, theo Hồ Chí Minh phải:",
    "options": [
      "Tăng cường sự lãnh đạo của Đảng, vai trò quản lý của nhà nước",
      "Phát huy tính tích cực, chủ động của các tổ chức chính tri – xã hội",
      "Xây dựng đội ngũ cán bộ đủ đức, đủ tài",
      "Tất cả các phương án trên đêu đúng"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, muốn xây dựng chủ nghĩa xã hội , trước hết cần có cái gì?",
    "options": [
      "Con người năng động, sáng tạo",
      "Con người xã hội chủ nghĩa",
      "Có cơ sở vật chất",
      "Có đảng lãnh đạo"
    ],
    "correct": 1
  },
  {
    "q": "Nhà nước pháp quyền xã hội chủ nghĩa quản lí mọi mặt đời sống xã hội chủ yếu bằng phương tiện nào sau đây?",
    "options": [
      "Chính sách xã hội",
      "Đường lối",
      "Chủ trương",
      "Pháp luật"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, nguyên tắc phân phối chủ yếu trong chủ nghĩa xã hội là gì?",
    "options": [
      "Làm theo năng lực, hưởng theo nhu cầu",
      "Làm theo năng lực, hưởng theo lao động",
      "Làm theo nhu cầu, hưởng theo lợi ích",
      "Phân phối bình quân cho tất cả mọi người"
    ],
    "correct": 2
  },
  {
    "q": "Chọn phương án sai: Theo Hồ Chí Minh, để xác định bước đi và tìm cách làm cho chủ nghĩa xã hội phù hợp với Việt Nam cần phải:",
    "options": [
      "Có thể tham khảo, học tập kinh nghiệm các nước anh em",
      "Có người lãnh đạo xuất chúng",
      "Xuất phát từ điều kiện thực tế, đặc điểm dân tộc, nhu cầu và khả năng thực tế của nhân dân",
      "Quán triệt các nguyên lý cơ bản của chủ nghĩa Mác – Lênin"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, đặc trưng nổi bật về chính trị của chủ nghĩa xã hội là gì?",
    "options": [
      "Đảng Cộng sản lãnh đạo",
      "Mọi người được hưởng các quyền tự do dân chủ",
      "Thực hiện một nền dân chủ triệt để",
      "Mọi lợi ích đều thuộc về nhân dân"
    ],
    "correct": 2
  },
  {
    "q": "Theo Hồ Chí Minh, nội dung nào được coi là nhiệm vụ trung tâm của thời kỳ quá độ lên chủ nghĩa xã hội:",
    "options": [
      "Công nghiệp hóa",
      "Phát triển kinh tế",
      "Phát triển kinh tế và văn hóa",
      "Xây dựng thành công chủ nghĩa xã hội"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, quá độ lên chủ nghĩa xã hội ở Việt Nam là kiểu quá độ:",
    "options": [
      "Trực tiếp",
      "Gián tiếp",
      "Vừa trực tiếp, vừa gián tiếp",
      "Đặc biệt"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, trong mối quan hệ giữa hai nhiệm vụ cải tạo xã hội cũ và xây dựng xã hội mới thì:",
    "options": [
      "Cải tạo xã hội cũ là nhiệm vụ trung tâm, chủ chốt",
      "Cải tạo xã hội cũ trước, xây dựng xã hội mới sau",
      "Xây dựng xã hội mới là trọng tâm, cốt yếu, chủ chốt, lâu dài",
      "Cải tạo xã hội cũ và xây dựng xã hội mới đều là nhiệm vụ trọng tâm."
    ],
    "correct": 2
  },
  {
    "q": "Theo Hồ Chí Minh, yếu tố nào là hạt nhân trong động lực của chủ nghĩa xã hội?",
    "options": [
      "Sự quản lý nhà nước",
      "Sự lãnh đạo đúng đắn của Đảng",
      "Kinh tế",
      "Con người"
    ],
    "correct": 1
  },
  {
    "q": "Đường lối công nghiêp hóa xã hội chủ nghĩa, hiện đại hóa nước ta được đề ra ở Đại hội nào của Đảng?",
    "options": [
      "Đại hội III (1960)",
      "Đâị hội IV (1976)",
      "Đại hội V (1982)",
      "Đại hội VI (1986)"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, tại sao cần thực hiện chế độ làm khoán dưới chủ nghĩa xã hội?",
    "options": [
      "Khuyến khích được lợi ích của người lao động",
      "Có lợi cho nhà nước",
      "Kết hợp được lợi ích của người lao động, lợi ích tập thể và lợi ích nhà nước",
      "Khuyến khích được lợi ích tập thể và xã hội"
    ],
    "correct": 2
  },
  {
    "q": "Theo Hồ Chí Minh, trong thời kỳ quá độ lên chủ ngĩa xã hội ở nước ta còn tồn tại mấy hình thứ sở hữu?",
    "options": [
      "2 hình thức",
      "3 hình thức",
      "4 hình thức",
      "5 hình thức"
    ],
    "correct": 2
  },
  {
    "q": "Theo Hồ Chí Minh, trong thời kỳ quá độ lên chủ nghĩa xã hội ở nước ta còn tồn tại mấy thành phần kinh tế?",
    "options": [
      "3",
      "4",
      "5",
      "5"
    ],
    "correct": 3
  },
  {
    "q": "Muốn phát huy động lực của chủ nghĩa xã hội, theo Hồ Chí Minh cần phải chống?",
    "options": [
      "Chia rẽ, bè phái, mất đoàn kết, vô kỷ luật",
      "Chủ nghĩa cá nhân; tham ô, lãng phí, quan liêu; chia rẽ, bè phái, vô kỷ luật",
      "Tham ô, lãng phí, quan liêu",
      "Chủ nghĩa cá nhân"
    ],
    "correct": 1
  },
  {
    "q": "Chọn đáp án đúng nhất: Kết hợp kinh tế - xã hội với quốc phòng và an ninh là để:",
    "options": [
      "chống lại âm mưu “Diễn biến hòa bình” của các thế lực thù địch.",
      "thực hiện đồng thời hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc.",
      "Nhà nước ta xây dựng chủ nghĩa xã hội.",
      "bảo vệ Nhà nước khỏi các thế lực thù địch."
    ],
    "correct": 1
  },
  {
    "q": "Hồ Chí Minh nói: “Chủ nghĩa xã hội cộng với khoa học sẽ đưa loài người đến …. Hãy điền vào chỗ trống để hoàn thiện câu trên.",
    "options": [
      "Hạnh phúc vô tận",
      "Tương lai xán lạn",
      "Tự do",
      "sự phát triển toàn diện"
    ],
    "correct": 2
  },
  {
    "q": "Tìm luận điểm không đúng với tư tưởng Hồ Chí Minh:",
    "options": [
      "Công nghiệp hóa là con đường tất yếu phải đi của chúng ta",
      "Công ngiệp hóa phải bắt đầu từ xây dựng và phát trển công nghiệp nặng",
      "Công nghiệp hóa phải trên cơ sở xây dựng, phát triển một nền nông nghiệp toàn diện",
      "Công nghiệp hóa phải trên cơ sở phát triển công nghiệp nhẹ, tiểu thủ công nghiệp"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, biện pháp nào quan trọng nhất trong xây dựng chủ nghĩa xã hội?",
    "options": [
      "Tranh thủ tối đa sự viện trợ, giúp đỡ của quốc tế",
      "Kết hợp cải tạo xã hội cũ, xây dựng xã hội mới",
      "Huy động các nguồn lực sẵn có trong dân",
      "Kết hợp xây dựng và bảo vệ Tổ quốc"
    ],
    "correct": 1
  },
  {
    "q": "Thành tựu nổi bật nhất của Việt Nam về chính trị trong những năm đổi mới là:",
    "options": [
      "Chính trị ổn định",
      "Giữ vững độc lập, tự chủ, kinh tế phát triển",
      "Phát triển theo định hướng xã hội chủ nghĩa",
      "Không có xung đột sắc tộc, tôn giáo"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, để xác định bước đi trong thời kỳ quá độ, chúng ta phải:",
    "options": [
      "Theo bước đi của các nước xã hội chủ nghĩa",
      "Căn cứ vào đặc điểm lịch sử cụ thể của nước ta từ đó có bước đi phù hợp",
      "Căn cứ vào đặc điểm lịch sử cụ thể của nước ta từ đó có bước đi phù hợp, đi bước nào vững bước ấy",
      "Theo bước đi và cách làm của Liên Xô"
    ],
    "correct": 2
  },
  {
    "q": "Theo Hồ Chí Minh, để xác định bước đi trong thời kỳ quá độ, chúng ta phải:",
    "options": [
      "Quán triệt các nguyên lý cơ bản của chủ nghĩa Mác – Lênin về xây dựng chế độ mới, có thể tham khảo, học tập kinh nghiệm của các nước anh em",
      "Xuất phát từ điều kiện thực tế, đặc điểm dân tộc, nhu cầu và khả năng thực tế của nhân dân",
      "Cả a và b đều đúng",
      "Cả a và b đều sai"
    ],
    "correct": 2
  },
  {
    "q": "Đảng Cộng sản Việt Nam ra đời vào ngày, tháng, năm nào, tại đâu?",
    "options": [
      "Ngày 03/2/1930 tại Hương Cảng – Trung Quốc",
      "Ngày 03/02/ 1929 tại Tân Trào – Việt Nam",
      "Ngày 26/3/1931 tại Hương Cảng – Trung Quốc",
      "Ngày 03/02/ 1929 tại Pắc Pó – Việt Nam"
    ],
    "correct": 0
  },
  {
    "q": "Nội dung của chủ trương phát triển kinh tế, xã hội, văn hóa, con người ở Việt Nam hiện nay bao gồm:",
    "options": [
      "Chủ trương phát triển kinh tế, con người.",
      "Chủ trương phát triển văn hóa, xã hội.",
      "Chủ trương phát triển văn hóa, kinh tế.",
      "Chủ trương phát triển kinh tế, xã hội, văn hóa, con người."
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, Đảng Cộng sản Việt Nam là Đảng của:",
    "options": [
      "Giai cấp công nhân",
      "Giai cấp nông dân",
      "Nhân dân lao dộng",
      "Giai cấp công nhân, nhân dân lao động và cả dân tộc Việt Nam"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, Đảng Cộng sản Việt Nam ra đời dựa quy luật nào?",
    "options": [
      "Chủ nghĩa Mác – Lê nin",
      "Phong trào công nhân",
      "Phong trào yêu nước",
      "Chủ nghĩa Mác – Lênin thâm nhập vào phong trào công nhân và phong trào yêu nước"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, mục tiêu, lý tưởng của Đảng Cộng sản Việt Nam là:;",
    "options": [
      "Vì lợi ích của giai cấp công nhân",
      "Phụng sự Tổ quốc, phụng sự nhân dân",
      "Xây dựng một nước Việt Nam giàu mạnh",
      "Đảng ta không có mục đích, lý tưởng nào"
    ],
    "correct": 1
  },
  {
    "q": "Vì sao giai cấp nông dân không thể lãnh đạo được cuộc cách mạng xã hội chủ nghĩa?",
    "options": [
      "Họ đông nhưng không mạnh",
      "Họ không có tính Đảng",
      "Họ không đại diện cho phương thức sản xuất tiên tiến",
      "Họ không có hệ tư tưởng độc lập và không đại diện cho phương thức sản xuất tiên tiến"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, vai trò lãnh đạo của giai cấp công nhân trong cách mạng Việt Nam do yếu tố nào quyết định?",
    "options": [
      "Do ý muốn của Đảng Công sản",
      "Do đặc tính của giai cấp công nhân",
      "Do số lượng của giai cấp công nhân",
      "Do ý muốn của giai cấp công nhân"
    ],
    "correct": 1
  },
  {
    "q": "Ai là người chủ trì Hội nghị thành lập Đảng Cộng sản Việt Nam?",
    "options": [
      "Nguyễn Ái Quốc",
      "Trường Trinh",
      "Lê Hồng Phong",
      "Trần Phú"
    ],
    "correct": 0
  },
  {
    "q": "Đảng ta có tên gọi là Đảng Lao động Việt Nam vào năm nào?",
    "options": [
      "1941",
      "1945",
      "1951",
      "1955"
    ],
    "correct": 2
  },
  {
    "q": "Tháng 10/1930, Đảng ta đổi tên là gì?",
    "options": [
      "Đảng Cộng sản Việt Nam",
      "Đảng lao động Việt Nam",
      "Đảng Cộng sản Đông Dương",
      "An Nam Cộng sản Đảng"
    ],
    "correct": 2
  },
  {
    "q": "Khi mới thành lập, Đảng ta có tên gọi là gì?",
    "options": [
      "Đảng Cộng sản Việt Nam",
      "Đảng lao động Việt Nam",
      "Đảng Cộng sản Đông Dương",
      "An Nam Cộng sản Đảng"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, một trong những nguyên tắc tổ chức tổ chức và sinh hoạt Đảng cơ bản là gì?",
    "options": [
      "Thiểu số phục tùng đa số",
      "Biểu quyết hoặc bỏ phiếu kín",
      "Cấp dưới phục tùng cấp trên",
      "Tập trung dân chủ"
    ],
    "correct": 3
  },
  {
    "q": "Bản chất giai cấp công nhân của Đảng Cộng sản Việt Nam thể hiện ở?",
    "options": [
      "Nền tảng lý luận, mục tiêu, nguyên tắc tổ chức của Đảng",
      "Mục tiêu của Đảng",
      "Số lượng đảng viên trong Đảng",
      "Trình độ đảng viên trong Đảng"
    ],
    "correct": 0
  },
  {
    "q": "Chọn câu trả lời đúng nhất theo tư tưởng Hồ Chí Minh.",
    "options": [
      "Đảng Cộng sản Việt Nam là Đảng của giai cấp công nhân",
      "Đảng Cộng sản Việt Nam là Đảng của Nhân dân lao động",
      "Đảng Cộng sản Việt Nam là Đảng của giai cấp công nhân, nhân dân lao động và của cả dân tộc Việt Nam",
      "Đảng Cộng sản Việt Nam là Đảng của giai cấp công – nông."
    ],
    "correct": 2
  },
  {
    "q": "Chọn phương án sai theo tư tưởng Hồ Chí Minh về nguyên tắc xây dựng Đảng Cộng sản Việt Nam",
    "options": [
      "Tập trung dân chủ",
      "Thiểu số phục tùng đa số",
      "Tự phê bình và phê bình",
      "Đoàn kết thống nhất trong Đảng"
    ],
    "correct": 1
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, Đảng Cộng sản Việt Nam phải được xây dựng theo:",
    "options": [
      "3 nguyên tắc",
      "4 nguyên tắc",
      "5 nguyên tắc",
      "6 nguyên tắc"
    ],
    "correct": 2
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, Đảng Cộng sản Việt Nam vừa là người lãnh đạo, vừa là người đầy tớ trung thành của nhân dân, Đảng phải chăm lo mối quan hệ giữa Đảng với nhân dân là nhằm:",
    "options": [
      "Xác định vị thế cầm quyền của Đảng",
      "Xác định năng lực cầm quyền cầm quyền của Đảng",
      "Xác định phương thức cầm quyền của Đảng",
      "Tất cả các phương án trên đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Nguyên tắc xây dựng Đảng kiểu mới theo tư tưởng Hồ Chí Minh là:",
    "options": [
      "Tập trung dân chủ; tập thể lãnh đạo cá nhân phụ trách",
      "Tự phê bình và phê bình",
      "Đoàn kết thống nhất trong Đảng",
      "Tất cả các nguyên tắc đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Luận điểm: “Đảng muốn vững thì phải có chủ nghĩa làm cốt, trong Đảng ai cũng phải hiểu, ai cũng phải theo chủ nghĩa ấy. Đảng không có chủ nghĩa như người không có trí khôn, tàu không có bàn chỉ nam”, được trích từ tác phẩm nào của Hồ Chí Minh?",
    "options": [
      "Tuyên ngôn độc lập",
      "Đường Cách mệnh",
      "Điều lệ vắn tắt",
      "Thường thức chính trị"
    ],
    "correct": 1
  },
  {
    "q": "Đảng Cộng sản Việt Nam trở thành Đảng cầm quyền vào năm nào?",
    "options": [
      "1930",
      "1945",
      "1951",
      "1975"
    ],
    "correct": 1
  },
  {
    "q": "“Trước hết phải có Đảng cách mệnh để trong thì vận động và tổ chức dân chúng, ngoài thì liên lạc với dân tộc bị áp bức và vô sản giai cấp mọi nơi”. Câu nói trên được Nguyễn Ái Quốc viết trong tác phẩm nào?",
    "options": [
      "Đường Cách Mệnh",
      "Sửa đối lối làm việc",
      "Đây “công lý” của thực dân Pháp ở Đông Dương",
      "V.I. Lênin và phương Đông"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh, trong quan hệ với quần chúng, Đảng phải:",
    "options": [
      "Luôn nghe theo quần chúng",
      "Thực hiện theo yêu cầu của quàn chúng",
      "Không được theo đuôi quần chúng",
      "Luôn lắng nghe và thực hiệ yêu cầu của quần chúng"
    ],
    "correct": 2
  },
  {
    "q": "Theo Hồ Chí Minh, nguy cơ lớn nhất của một đảng cầm quyền là:",
    "options": [
      "Diễn biến hòa bình",
      "Chệch hướng",
      "Sai lầm về đường lối và suy thoái đạo đức của cán bộ, đảng viên",
      "Tụt hậu"
    ],
    "correct": 2
  },
  {
    "q": "Chọn cụm từ điền vào chỗ trống… Trong Di chúc, Hồ Chí Minh khẳng định: “Đảng ta là một Đảng cầm quyền. Mỗi đảng viên phải thật sự thấm nhuần…",
    "options": [
      "Mục tiêu của Đảng",
      "Nền tảng tư tưởng của Đảng",
      "Đường lối của Đảng",
      "Đạo đức cách mạng"
    ],
    "correct": 3
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, luận điểm: Đảng Cộng sản Việt Nam là sản phẩm của sự kết hợp chủ nghĩa Mác – Lênin với phong trào công nhân và phong trào yêu nước là:",
    "options": [
      "Xác định nhiệm vụ của Đảng",
      "Xác định bản chất của Đảng",
      "Xác định nguồn gốc ra đời của Đảng",
      "Xác định năng lực của Đảng"
    ],
    "correct": 2
  },
  {
    "q": "Có mấy định hướng lớn để phát triển văn hóa, con người ở Việt Nam?",
    "options": [
      "06 định hướng",
      "07 định hướng",
      "08 định hướng",
      "09 định hướng"
    ],
    "correct": 0
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, luận điểm: Đảng Cộng sản Việt Nam là nhân tố quyết định hàng đầu để đưa cách mạng Việt Nam đi đến thắng lợi là:",
    "options": [
      "Xác định vị thế cầm quyền của Đảng",
      "Xác định bản chất của Đảng",
      "Xác định vai trò lãnh đạo của Đảng",
      "Xác định năng lực của Đảng"
    ],
    "correct": 2
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, luận điểm: Đảng Cộng sản Việt Nam là Đảng của giai cấp công nhân, đồng thời là Đảng của nhân dân lao động và của dân tộc Việt Nam nhằm:",
    "options": [
      "Xác định vị thế cầm quyền của Đảng",
      "Xác định bản chất của Đảng",
      "Xác định nguồn gốc ra đời của Đảng",
      "Xác định năng lực của Đảng"
    ],
    "correct": 1
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, Đảng Cộng sản Việt Nam phải lấy chủ nghĩa Mác – Lênin “làm cốt”, nghĩa là:",
    "options": [
      "Đảng Cộng sản Việt Nam phải lấy chủ nghĩa Mác – Lênin làm nền tảng tư tưởng",
      "Đảng Cộng sản Việt Nam phải lấy chủ nghĩa Mác – Lênin làm chủ trương, đường lối",
      "Đảng Cộng sản Việt Nam phải lấy chủ nghĩa Mác – Lênin làm học thuyết của Đảng",
      "Đảng Cộng sản Việt Nam phải căn cứ hoàn toàn vào chủ nghĩa Mác – Lênin để lãnh đạo cách mạng"
    ],
    "correct": 0
  },
  {
    "q": "“Công nông là gốc cách mệnh, còn học trò, nhà buôn nhỏ, điền chủ nhỏ,… là bầu bạn cách mệnh của công nông”, là xác định:",
    "options": [
      "Nguồn gốc của Đảng",
      "Lực lượng cách mạng",
      "Động lực của cách mạng",
      "Lực lượng chủ chốt của cách mạng"
    ],
    "correct": 1
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, mục đích, lý tưởng của Đảng cầm quyền là:",
    "options": [
      "Xây dựng một nước Việt Nam giàu mạnh",
      "Xây dựng thành công chủ nghĩa xã hội",
      "Vì lợi ích của Tổ quốc, của nhân dân",
      "Không tham ô, tham nhũng"
    ],
    "correct": 2
  },
  {
    "q": "Tại sao nói Đảng Cộng sản Việt Nam ra đời đánh dấu bước ngoặt quyết định của cách mạng Việt Nam?",
    "options": [
      "Vì đó là một tất yếu lịch sử, phản ánh đúng xu thế khách quan của lịch sử cách mạng Việt Nam",
      "Vì nó đã chấm dứt thời kỳ khủng hoảng về đường lối cứu nước của cách mạng Việt Nam, đánh dấu sự chín muồi và tự giác của phong trào cách mạng Việt Nam.",
      "Vì Đảng ra đời đã đưa giai cấp công nhân lên vũ đài chính trị nắm quyền lãnh đạo cách mạng Việt Nam, đưa cách mạng nước ta đi từ thắng lợi này đến thắng lợi khác",
      "Cả a,b,c đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Mâu thuẫn cơ bản và chủ yếu ở Việt Nam đầu thế kỷ XX là mâu thuẫn nào?",
    "options": [
      "Mâu thuẫn giữa giai cấp nông dân với địa chủ phong kiến",
      "Mâu thuẫn giữa giai cấp công nhân với giai cấp tư sản",
      "Mâu thuẫn giữa giai cấp công nhân, nông dân với đế quốc, phong kiến",
      "Mâu thuẫn giữa dân tộc Việt nam với đế quốc xâm lược và tay sai của chúng"
    ],
    "correct": 3
  },
  {
    "q": "Khi nào phong trào công nhân Việt Nam hoàn toàn trở thành một phong trào tự giác?",
    "options": [
      "Năm 1920 (Tổ chức Công hội ở sài Gòn được thành lập)",
      "Năm 1925 (Cuộc bãi công Ba Son)",
      "Năm 1929 (Sự ra đời của ba tổ chức Cộng sản)",
      "Năm 1930 (Sự ra đời Đảng Cộng sản Việt Nam)"
    ],
    "correct": 3
  },
  {
    "q": "Chọn cụm từ đúng điền vào chỗ trống… Trong xây dựng Đảng, Hồ Chí Minh xác định: “Mục đích phê bình cốt để…, giúp nhau tiến bộ”",
    "options": [
      "Sửa chữa sai lầm",
      "Giúp nhau sửa chữa",
      "Chỉ ra sai lầm",
      "Giúp nhau cải tạo"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, “Đảng có vững, … mới thành công, cũng như người cầm lái có vững thì …”.",
    "options": [
      "Cách mệnh; thuyền chạy",
      "Cách mạng; thuyền chạy",
      "Cách mạng; thuyền mới chạy",
      "Cách mệnh; thuyền mới chạy"
    ],
    "correct": 3
  },
  {
    "q": "Đông Dương Cộng sản Đảng và An Nam Cộng sản Đảng được ra đời từ tổ chức nào?",
    "options": [
      "Tân Việt cách mạng đảng",
      "Việt Nam cách mạng đồng chí hội",
      "Hội Việt Nam cách mạng thanh niên",
      "Cả a,b,c đều sai"
    ],
    "correct": 2
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, Đảng Cộng sản Việt Nam là sản phẩm của sự kết hợp giữa chủ nghĩa Mác – Lênin, phong trào công nhân và…",
    "options": [
      "Phong trào giải phóng dân tộc",
      "Phong trào yêu nước",
      "Phong trào vì hòa bình",
      "Phong trào đoàn kết dân tộc"
    ],
    "correct": 1
  },
  {
    "q": "Ai là tổng Bí thư đầu tiên của Đảng Cộng sản Việt Nam?",
    "options": [
      "Hồ Chí Minh",
      "Trần Văn Cung",
      "Trần Phú",
      "Nguyễn Văn Linh"
    ],
    "correct": 2
  },
  {
    "q": "Quan điểm nào sau đây KHÔNG PHẢI là quan điểm phát triển kinh tế - xã hội ở Việt Nam?",
    "options": [
      "Phát triển nhanh gắn liền với phát triển bền vững",
      "Mở rộng dân chủ, phát huy tối đa nhân tố con người, coi con người là chủ thể, nguồn lực chủ yếu và là mục tiêu của sự phát triển.",
      "Xây dựng nền kinh tế độc lập, tự chủ ngày càng cao trong điều kiện hội nhập quốc tế ngày càng sâu rộng.",
      "Xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc, thống nhất trong đa dạng của cộng đồng các dân tộc Việt Nam, với các đặc trưng dân tộc, nhân văn, dân chủ và khoa học."
    ],
    "correct": 3
  },
  {
    "q": "Giai cấp nào không có hệ tư tưởng riêng?",
    "options": [
      "Giai cấp tư sản",
      "Giai cấp vô sản",
      "Giai cấp phong kiến",
      "Giai cấp nông dân"
    ],
    "correct": 3
  },
  {
    "q": "Ai là người sáng lập và rèn luyện Đảng Cộng sản Việt Nam?",
    "options": [
      "Hồ Chí Minh",
      "Trần Phú",
      "Lê Hồng Phong",
      "Trần Văn Cung"
    ],
    "correct": 0
  },
  {
    "q": "Mặt trận Việt Nam độc lập đồng minh (Mặt trận Việt Minh) được thành lập vào năm nào?",
    "options": [
      "1940",
      "1941",
      "1942",
      "1943"
    ],
    "correct": 1
  },
  {
    "q": "Liên minh giữa giai cấp công nhân, nông dân và tầng lớp trí thức là do:",
    "options": [
      "Mong muốn của công nhân",
      "Đòi hỏi khách quan của giai cấp công nhân, nông dân và tầng lớp trí thức",
      "Yêu cầu của tầng lớp trí thức",
      "Yêu cầu của giai cấp nông dân"
    ],
    "correct": 1
  },
  {
    "q": "Đảng Cộng sản Việt Nam là đội tiên phong của … Việt Nam, đại biểu trung thành lợi ích của giai cấp công nhân, nhân dân lao động và của dân tộc.",
    "options": [
      "Giai cấp công nhân",
      "Giai cấp nông dân",
      "Giai cấp tư sản",
      "Tầng lớp tiểu tư sản"
    ],
    "correct": 0
  },
  {
    "q": "Theo Hồ Chí Minh: “Đảng Cộng sản Việt Nam ra đời là sản phẩm của sự kết hợp chủ nghĩa Mác – Lênin, với phong trào công nhân và … ở nước ta vào những năm cuối thập kỷ của của thế kỷ XX”",
    "options": [
      "Phong trào nông dân",
      "Phong trào yêu nước",
      "Phong trào trí thức",
      "Phong trào dân chủ"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, Đảng phải thường xuyên tự đổi mới, tự chỉnh đốn về mặt:",
    "options": [
      "Chính trị",
      "Tư tưởng",
      "Tổ chức",
      "Cả chính trị, tư tưởng và tổ chức"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, nhân tố quyết định hàng đầu để đưa cách mạng Việt Nam đi đến thắng lợi là:",
    "options": [
      "Đại đoàn kết dân tộc",
      "Đoàn kết quốc tế",
      "Sự giúp đỡ của Quốc tế Cộng sản",
      "Sự lãnh đạo của Đảng"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, luận điểm Đảng Cộng sản Việt Nam là Đảng của giai cấp công nhân, đồng thời là Đảng của nhân dân lao động và của dân tộc Việt Nam nhằm:",
    "options": [
      "Xác định vị thế cầm quyền của Đảng",
      "Xác định bản chất giai cấp công nhân của Đảng",
      "Xác định vai trò lãnh đạo của Đảng",
      "Xác định nhiệm vụ của Đảng"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, nền tảng tư tưởng của Đảng phải dựa trên:",
    "options": [
      "Chủ nghĩa Mác – Lênin",
      "nguyên tắc tập trung dân chủ",
      "Nguyên tắc tự phê bình và phê bình",
      "Đại đoàn kết dân tộc"
    ],
    "correct": 0
  },
  {
    "q": "Chủ nghĩa xã hội ở Việt Nam có bao nhiêu đặc trưng cơ bản?",
    "options": [
      "05 đặc trưng cơ bản",
      "06 đặc trưng cơ bản",
      "07 đặc trưng cơ bản",
      "08 đặc trưng cơ bản"
    ],
    "correct": 3
  },
  {
    "q": "Tư tưởng đại đoàn kết dân tộc của Hồ Chí Minh được hình thành dựa trên cơ sở:",
    "options": [
      "Từ truyền thống đoàn kết nhân ái, tinh thần cố kết cộng đồng dân tộc Việt Nam",
      "Từ quan điểm của chủ nghĩa Mác – Leenin về vai trò của quần chúng nhân dân",
      "Từ thực tiễn thành công và thất bại của phong trào cách mạng Việt Nam và thế giới",
      "Tất cả các phương sán đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Trong tư tưởng Hồ Chí Minh, đại đoàn kết dân tộc là:",
    "options": [
      "Là nhiệm vụ hàng đầu của cách mạng",
      "Là nhiệm vụ quan trọng nhất của cách mạng",
      "Là mục tiêu, nhiệm vụ hàng đầu của cách mạng, của dân tộc",
      "Là mục tiêu của của cách mạng"
    ],
    "correct": 2
  },
  {
    "q": "Trong tư tưởng Hồ Chí Minh, nền tảng của khối đại đoàn kết dân tộc là:",
    "options": [
      "Liên minh công – nông",
      "Liên minh công – nông – lao động trí óc",
      "Liên minh công – nông và các lực lượng khác",
      "Liên minh công – nông và các tầng lớp khác"
    ],
    "correct": 1
  },
  {
    "q": "Trong tư tưởng Hồ Chí Minh, lực lượng chủ yếu của khối đại đoàn kết là:",
    "options": [
      "Công nhân",
      "Công nhân – nông dân",
      "Công nhân, nông dân, lao động trí óc",
      "Học trò, nhà buôn"
    ],
    "correct": 3
  },
  {
    "q": "Sức mạnh dân tộc trong tư tưởng Hồ Chí Minh bao gồm:",
    "options": [
      "Chủ nghĩa yêu nước",
      "Văn hóa truyền thống dân tộc Việt Nam",
      "Tinh thần đoàn kết, ý thức đấu tranh chô đọc lập dân tộc",
      "Tất cả các phương án trên đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Theo Hồ Chí Minh, Mặt trận dân tộc thống nhất phải dựa trên cơ sở:",
    "options": [
      "Đảm bảo lợi ích tối cao của dân tộc, quyền lợi cơ bản của các tầng lớp nhân dân",
      "Đảm bảo quyền lợi cơ bản của công – nông",
      "Đảm bảo lợi ích của nhân dân lao động",
      "Đảm bảo lợi ích tối cao của giai cấp công nhân"
    ],
    "correct": 0
  },
  {
    "q": "Âm mưu dùng người Việt đánh người Việt, dùng người Đông Dương đánh người Đông Dương với thủ đoạn “Thay màu da trên xác chết” là chiến lược chiến tranh gì của Mĩ (giai đoạn 1969 - 1975)?",
    "options": [
      "Chiến lược “Việt Nam hóa chiến tranh”",
      "Chiến lược “Diễn biến hòa bình”",
      "Chiến lược “Chiến tranh cục bộ”",
      "Chiến lược “Chiến tranh đơn phương”"
    ],
    "correct": 0
  },
  {
    "q": "Sức mạnh đoàn kết quốc tế theo tư tưởng Hồ Chí Minh, bao gồm:",
    "options": [
      "Sức mạnh liên minh chiến đấu giữa lao động các nước thuộc địa và lao động thuộc địa với vô sản chính quốc",
      "Sức mạnh của giai cấp vô sản, cách mạng vô sản và Đảng Cộng sản",
      "Sức mạnh của ba dòng thác cách mạng và tiến bộ khoa học kỹ thuật",
      "Tất cả các phương án trên đều đúng"
    ],
    "correct": 0
  },
  {
    "q": "Tìm yếu tố không nằm trong Mặt trận Dân tộc thống nhất?",
    "options": [
      "Đảng Cộng sản",
      "Nhà nước xã hội chủ nghĩa",
      "Các tổ chức chính trị - xã hội",
      "Tòa án nhân dân"
    ],
    "correct": 1
  },
  {
    "q": "Theo Hồ Chí Minh, đoàn kết quốc tế có vai trò như thế nào đối với thắng lợi của cách mạng?",
    "options": [
      "Là vấn đề có ý nghĩa chiến lược quyết định sự thắng lợi",
      "Quyết định",
      "Vừa quan trọng, vừa quyết định",
      "Quan trọng"
    ],
    "correct": 0
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, một trong những nguyên tắc của đoàn kết quốc tế là:",
    "options": [
      "Không dùng vũ lực và đe dọa dùng vũ lực",
      "Các bên cùng có lợi",
      "Đoàn kết trên cơ sở thống nhất mục tiêu, lợi ích, có lý, có tình",
      "Có đi, có lại"
    ],
    "correct": 2
  },
  {
    "q": "Tên khối đoàn kết dân tộc do Hội nghị Trung ương Đảng lần thứ 6 (11/1939) xác định là mặt trận nào?",
    "options": [
      "Mặt trận dân tộc giải phóng",
      "Mặt trận dân chủ Đông Dương",
      "Mặt trận dân tộc thống nhất phản đế Đông Dương",
      "Mặt trận Việt Minh"
    ],
    "correct": 2
  },
  {
    "q": "Khi bắt đầu tiến hành xâm lược Việt Nam, thực dân Pháp đã thực hiện chiến lược nào?",
    "options": [
      "Dùng người Việt đánh người Việt",
      "Lấy chiến tranh nuôi chiến tranh",
      "Đánh nhanh, thắng nhanh",
      "Việt Nam hóa chiến tranh"
    ],
    "correct": 2
  },
  {
    "q": "Chọn cụm tư điền vào chỗ trống: “Cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn…”",
    "options": [
      "Tài sản của mình",
      "Nhân cách của mình",
      "Tính mạng của mình",
      "Con ngươi mắt mình"
    ],
    "correct": 3
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, một trong những nhân tố nhân tố đóng vai trò quyết định thắng lợi của cách mạng là:",
    "options": [
      "Đoàn kết quốc tế",
      "Sự giúp đỡ của các nước xã hội chủ nghĩa",
      "Đoàn kết dân tộc",
      "Đoàn kết dân tộc kết hợp với đoàn kết quốc tế"
    ],
    "correct": 2
  },
  {
    "q": "Theo tưt tưởng Hồ Chí Minh, yếu tố nào được xác định là mục tiêu, nhiệm vụ hàng đầu của Đảng, của dân tộc?",
    "options": [
      "Đoàn kết dân tộc kết hợp với đoàn kết quốc tê",
      "Đoàn kết quốc tế",
      "Giải phóng dân tộc",
      "Đại đoàn kết dân tộc"
    ],
    "correct": 3
  },
  {
    "q": "Chọn câu trả lời đúng với tư tưởng Hồ Chí Minh.",
    "options": [
      "Đại đoàn kết dân tộc là vấn đề sách lược",
      "Đại đoàn kết là vấn đề chiến lược",
      "Đại đoàn kết dân tộc là thủ đoạn chính trị",
      "Đại đoàn kết dân tộc là vấn đề cấp bách"
    ],
    "correct": 1
  },
  {
    "q": "Chủ trương trong quan hệ quốc tế hiện nay là?",
    "options": [
      "Việt Nam sẵn sang là bạn của các nước trong cộng đồng quốc tế",
      "Việt Nam muốn là bạn, là đối tác tin cậy của các nước trong cộng đòng quốc tế",
      "Việt Nam sẵn sang là bạn, là đối tác tin cậy của các nước trong cộng đồng quốc tế",
      "Việt Nam sẵn sang là bạn tin cậy của các nước trong cộng đồng quốc tế"
    ],
    "correct": 2
  },
  {
    "q": "Mặt trận Việt Nam độc lập đồng minh độc lập đồng minh (Việt Minh) được thành lập vào thời gian nào?",
    "options": [
      "19/5/1940",
      "19/5/1941",
      "19/5/1942",
      "19/5/1943"
    ],
    "correct": 1
  },
  {
    "q": "Kẻ thù chính của cách mạng Việt Nam ngay sau Cách mạng tháng Tám năm 1945 là ai?",
    "options": [
      "Tưởng Giới Thạch và tay sai",
      "Thực dân Pháp xâm lược",
      "Thực dân Anh xâm lược",
      "Giặc đói và giặc dốt"
    ],
    "correct": 1
  },
  {
    "q": "Mặt trận Liên – Việt được thành lập vào năm nào?",
    "options": [
      "1941",
      "1945",
      "1951",
      "1960"
    ],
    "correct": 2
  },
  {
    "q": "Mặt trận Tổ quốc Việt Nam được thành lập vào thời gian nào?",
    "options": [
      "1941",
      "1945",
      "1951",
      "1955"
    ],
    "correct": 3
  },
  {
    "q": "Chọn cụm từ điền vào chỗ trống để hoàn thành câu thơ của Hồ Chí Minh “Rằng đây bốn bể một nhà … đều là anh em”",
    "options": [
      "Lao động thế giới",
      "Bốn phương vô sản",
      "Đông tây nam bắc",
      "Vàng đen trắng đỏ"
    ],
    "correct": 3
  },
  {
    "q": "Trong kháng chiến chống Mỹ, Hồ Chí Minh đã thành công trong việc xây dựng loại mặt trận nào?",
    "options": [
      "Mặt trận đại đoàn kết dân tộc",
      "Mặt trận đại đoàn kết ba nước Đông Dương",
      "Mặt trận nhân dân tiến bộ thế giới đoàn kết với Việt Nam",
      "Cả a, b,c đều đúng"
    ],
    "correct": 3
  },
  {
    "q": "Động lực chủ đạo của sự phát triển đất nước ta hiện nay là gì?",
    "options": [
      "Đại đoàn kết dân tộc",
      "Sự ủng hộ quốc tế",
      "Khoa học công nghệ",
      "Vốn đầu tư nước ngoài"
    ],
    "correct": 0
  },
  {
    "q": "Trong tư tưởng Hồ Chí Minh, lực lượng chủ yếu trong khối đại đoàn kết dân tộc là:",
    "options": [
      "Công nhân",
      "Công nhân – nông dân",
      "Công nhân, nông dân, lao động trí óc",
      "Học trò, nhà buôn"
    ],
    "correct": 2
  },
  {
    "q": "Chọn phương án đúng nhất đối với tư tưởng Hồ Chí Minh: Để tranh thủ sự giúp đỡ của các nước xã hội chủ nghĩa trong đấu tranh cách mạng, cần coi trọng nhân tố:",
    "options": [
      "Có sự lãnh đạo đúng đắn của Đảng",
      "Có đường lối độc lập tự chủ",
      "Tự lực cánh sinh, dựa vào sức mình là chính",
      "Dựa vào nguồn lực ngoại sinh"
    ],
    "correct": 2
  },
  {
    "q": "Mối quan hệ giữa nội lực và ngoại lực trong phát triển kinh tế là:",
    "options": [
      "Nội lực là chính",
      "Ngoại lực trong thời kỳ đầu là chính để phá vỡ “cái vòng luẩn quẩn”",
      "Nội lực là chính, ngoại lực là quan trọng",
      "Nội lực và ngoại lực quan trọng như nhau"
    ],
    "correct": 2
  },
  {
    "q": "Chọn cụm từ điền vào chỗ trống theo tư tưởng Hồ Chí Minh: “Việt Nam muốn làm bạn với …., không gây thù oán với một ai”",
    "options": [
      "Các nước xã hội chủ nghĩa",
      "Các dân tộc thuộc địa bị áp bức",
      "Mọi nước dân chủ",
      "Các nước phát triển cao"
    ],
    "correct": 2
  },
  {
    "q": "Chọ phương án trả lời đúng theo tư tưởng Hồ Chí Minh về nguyên tác ngoại giao:",
    "options": [
      "Phải cứng rắn về nguyên tắc",
      "Vừa cứng rắn về nguyên tắc, vừa mềm dẻo về sách lược",
      "Phải mềm dẻo về sách lược",
      "“Dĩ bất biến, ứng vạn biến”"
    ],
    "correct": 1
  },
  {
    "q": "Luận điểm: “Lao động tất cả các nước đoàn kết lại” là của ai?",
    "options": [
      "Các Mác",
      "Ăngghen",
      "V.Lênin",
      "Hồ Chí Minh"
    ],
    "correct": 3
  },
  {
    "q": "Mâu thuẫn cơ bản và chủ yếu ở Việt Nam đầu thế kỷ XX là mâu thuẫn nào?",
    "options": [
      "Mâu thuẫn giữa giai cấp nông dân với giai cấp địa chủ phong kiến",
      "Mâu thuẫn giữa giai cấp công nhân với giai cấp tư sản",
      "Mâu thuẫn giữa công nhân và nông dân với đế quốc và phong kiến",
      "Mâu thuẫn giữa dân tộc Việt Nam với đế quốc xâm lược và tay sai của chúng"
    ],
    "correct": 3
  },
  {
    "q": "Trong các luận điểm sau, luận điểm nào của Hồ Chí Minh?",
    "options": [
      "Vô sản tất cả các nước, đoàn kết lại",
      "Vô sản tất cả các nước và các dân tộc bị áp bức đoàn kết lại",
      "Vô sản tất cả các nước liên hiệp lại",
      "Lao động tất cả các nước đoàn kết lại"
    ],
    "correct": 3
  },
  {
    "q": "Cơ chế vận hành của hệ thống chính trị nước ta là:",
    "options": [
      "Đảng và nhà nước lãnh đạo, quản lý, nhân dân làm chủ",
      "Đảng lãnh đạo, nhà nước quản lý, nhân dân làm chủ",
      "Nhà nước lãnh đạo, quản lý, nhân dân làm chủ",
      "Nhà nước làm chủ,Đảng lãnh đạo, nhân nhân quản lý"
    ],
    "correct": 1
  },
  {
    "q": "Theo pháp luật nước ta hiện nay, công dân từ bao nhiêu tuổi trở lên có quyền ứng cử vào đại biểu quốc hội?",
    "options": [
      "18 tuổi",
      "19 tuổi",
      "20 tuổi",
      "21 tuổi"
    ],
    "correct": 0
  },
  {
    "q": "Xây dựng nhà nước pháp quyền xã hội chủ nghĩa của dân, do dân, vì dân ở nước ta hiện nay cần phải làm gì?",
    "options": [
      "Tăng cường sự lãnh đạo của Đảng.",
      "Dân chủ hóa tổ chức và và hoạt động của bộ máy nhà nước.",
      "Xây dựng hệ thống luật pháp hoàn chỉnh và phân lập rõ các quyền lập pháp, hành pháp, tư pháp.",
      "Đưa luật pháp vào cuộc sống"
    ],
    "correct": 2
  },
  {
    "q": "Dưới đây là một số luận điểm của Hồ Chí Minh về nhà nước của dân, do dân, vì dân. Luận điểm nào trực tiếp thể hiện tư tưởng nhà nước vì dân?",
    "options": [
      "Nước ta là nước dân chủ.",
      "Cách mệnh rồi thì quyền trao cho dân chúng số nhiều, chớ để trong tay một bọn ít người.",
      "Hễ chính phủ nào mà có hại cho dân chúng thì dân chúng phải đạp đổ chính phủ ấy đi và gây nên chính phủ khác.",
      "Việc gì có lợi cho dân ta phải hết sức làm. Việc gì có hại cho dân, ta phải hết sức tránh."
    ],
    "correct": 3
  },
  {
    "q": "Theo tư tưởng Hồ Chí Minh, nhà nước ta mang bản chất của:",
    "options": [
      "Toàn dân tộc",
      "Giai cấp công – nông",
      "Giai cấp công nhân",
      "Giai cấp nông dân"
    ],
    "correct": 2
  },
  {
    "q": "Luận điểm nào sau đây là sai? Theo tư tưởng Hồ Chí Minh, Đảng lãnh đạo nhà nước bằng?",
    "options": [
      "Đường lối, chủ trương, chính sách.",
      "Qua các tổ chức Đảng và đảng viên của mình trong bộ máy nhà nước.",
      "Hiến pháp và pháp luật.",
      "Công tác kiểm tra."
    ],
    "correct": 2
  },
  {
    "q": "Nhà nước của dân theo tư tưởng Hồ Chí Minh nghĩa là:",
    "options": [
      "Chăm lo mọi mặt đời sống của nhân dân.",
      "Mọi quyền lực nhà nước và trong xã hội đều thuộc về nhân dân.",
      "Mọi công việc nhà nước đều do dân quyết định.",
      "Đại biểu nhà nước do dân bầu ra. Rất nhiều câu ôn tập nhưng chỉ thi 40 câu. Lớp cố gắng lên nhé! Thế hệ trẻ - Không gì không thể làm được."
    ],
    "correct": 1
  },
];