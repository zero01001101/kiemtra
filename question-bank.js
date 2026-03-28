// Dữ liệu ngân hàng câu hỏi Hóa 10 bám theo ma trận khảo sát

export const MCQ_BANK = [
  {
    "id": "mcq_atomic_01",
    "topic": "atomic",
    "subtopic": "Thành phần nguyên tử",
    "level": "biet",
    "prompt": "Hạt nào mang điện tích dương trong nguyên tử?",
    "options": [
      "Electron",
      "Proton",
      "Neutron",
      "Photon"
    ],
    "answer": 1,
    "explanation": "Proton mang điện tích +1, electron mang điện tích -1, còn neutron không mang điện."
  },
  {
    "id": "mcq_atomic_02",
    "topic": "atomic",
    "subtopic": "Nguyên tố hóa học",
    "level": "biet",
    "prompt": "Số hiệu nguyên tử Z của một nguyên tố bằng",
    "options": [
      "Số neutron",
      "Số proton trong hạt nhân",
      "Tổng số proton và neutron",
      "Số lớp electron"
    ],
    "answer": 1,
    "explanation": "Số hiệu nguyên tử Z được xác định bằng số proton trong hạt nhân nguyên tử."
  },
  {
    "id": "mcq_atomic_03",
    "topic": "atomic",
    "subtopic": "Nguyên tố hóa học",
    "level": "hieu",
    "prompt": "Hai nguyên tử được gọi là đồng vị khi chúng có cùng",
    "options": [
      "Số proton nhưng khác số neutron",
      "Số neutron nhưng khác số proton",
      "Số khối giống nhau",
      "Số electron hóa trị khác nhau"
    ],
    "answer": 0,
    "explanation": "Đồng vị là các nguyên tử cùng nguyên tố nên cùng số proton nhưng khác số neutron."
  },
  {
    "id": "mcq_atomic_04",
    "topic": "atomic",
    "subtopic": "Vỏ nguyên tử",
    "level": "biet",
    "prompt": "Nguyên tử Na trung hòa có bao nhiêu electron?",
    "options": [
      "10",
      "11",
      "12",
      "23"
    ],
    "answer": 1,
    "explanation": "Na có Z = 11 nên nguyên tử trung hòa có 11 proton và 11 electron."
  },
  {
    "id": "mcq_atomic_05",
    "topic": "atomic",
    "subtopic": "Vỏ nguyên tử",
    "level": "biet",
    "prompt": "Lớp electron thứ hai chứa tối đa bao nhiêu electron?",
    "options": [
      "2",
      "8",
      "18",
      "32"
    ],
    "answer": 1,
    "explanation": "Theo công thức 2n², với n = 2 thì số electron tối đa là 8."
  },
  {
    "id": "mcq_atomic_06",
    "topic": "atomic",
    "subtopic": "Vỏ nguyên tử",
    "level": "hieu",
    "prompt": "Cấu hình electron đúng của nguyên tử O (Z = 8) là",
    "options": [
      "1s2 2s2 2p4",
      "1s2 2s2 2p6",
      "1s2 2s1 2p5",
      "1s2 2s2 3p4"
    ],
    "answer": 0,
    "explanation": "O có 8 electron nên phân bố lần lượt là 1s² 2s² 2p⁴."
  },
  {
    "id": "mcq_atomic_07",
    "topic": "atomic",
    "subtopic": "Thành phần nguyên tử",
    "level": "hieu",
    "prompt": "Trong nguyên tử 23Na, số neutron là",
    "options": [
      "11",
      "12",
      "23",
      "34"
    ],
    "answer": 1,
    "explanation": "Số neutron = số khối A - số proton Z = 23 - 11 = 12."
  },
  {
    "id": "mcq_atomic_08",
    "topic": "atomic",
    "subtopic": "Nguyên tố hóa học",
    "level": "van_dung",
    "prompt": "Nguyên tố có cấu hình electron 1s2 2s2 2p6 3s1 là",
    "options": [
      "Mg",
      "Na",
      "Al",
      "Ne"
    ],
    "answer": 1,
    "explanation": "Cấu hình có tổng 11 electron, tương ứng nguyên tố Na."
  },
  {
    "id": "mcq_periodic_01",
    "topic": "periodic",
    "subtopic": "Cấu tạo bảng tuần hoàn",
    "level": "hieu",
    "prompt": "Nguyên tố Mg (Z = 12) thuộc",
    "options": [
      "Chu kì 2, nhóm IIA",
      "Chu kì 3, nhóm IIA",
      "Chu kì 3, nhóm IA",
      "Chu kì 2, nhóm IIIA"
    ],
    "answer": 1,
    "explanation": "Mg có cấu hình 1s² 2s² 2p⁶ 3s² nên thuộc chu kì 3, nhóm IIA."
  },
  {
    "id": "mcq_periodic_02",
    "topic": "periodic",
    "subtopic": "Xu hướng biến đổi tính chất",
    "level": "biet",
    "prompt": "Trong một chu kì, bán kính nguyên tử nhìn chung",
    "options": [
      "Tăng dần từ trái sang phải",
      "Giảm dần từ trái sang phải",
      "Không đổi",
      "Tăng rồi giảm"
    ],
    "answer": 1,
    "explanation": "Khi đi từ trái sang phải trong một chu kì, điện tích hạt nhân tăng làm bán kính nguyên tử giảm."
  },
  {
    "id": "mcq_periodic_03",
    "topic": "periodic",
    "subtopic": "Cấu tạo bảng tuần hoàn",
    "level": "biet",
    "prompt": "Các nguyên tố F, Cl, Br thuộc nhóm",
    "options": [
      "Khí hiếm",
      "Kim loại kiềm",
      "Halogen",
      "Kim loại kiềm thổ"
    ],
    "answer": 2,
    "explanation": "F, Cl, Br là các halogen, thuộc nhóm VIIA (nhóm 17)."
  },
  {
    "id": "mcq_periodic_04",
    "topic": "periodic",
    "subtopic": "Định luật tuần hoàn",
    "level": "biet",
    "prompt": "Định luật tuần hoàn cho biết tính chất các nguyên tố biến đổi tuần hoàn theo",
    "options": [
      "Số neutron",
      "Số lớp electron",
      "Điện tích hạt nhân nguyên tử",
      "Số khối"
    ],
    "answer": 2,
    "explanation": "Tính chất các nguyên tố biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân nguyên tử (hay số hiệu nguyên tử)."
  },
  {
    "id": "mcq_periodic_05",
    "topic": "periodic",
    "subtopic": "Xu hướng biến đổi tính chất",
    "level": "hieu",
    "prompt": "Trong nhóm IA, nguyên tố có tính kim loại mạnh nhất là",
    "options": [
      "Li",
      "Na",
      "K",
      "Cs"
    ],
    "answer": 3,
    "explanation": "Trong một nhóm, đi từ trên xuống tính kim loại tăng dần, nên Cs mạnh nhất trong các lựa chọn."
  },
  {
    "id": "mcq_periodic_06",
    "topic": "periodic",
    "subtopic": "Xu hướng biến đổi tính chất",
    "level": "hieu",
    "prompt": "So sánh độ âm điện của Na và Cl trong cùng chu kì 3, nhận xét đúng là",
    "options": [
      "Na lớn hơn Cl",
      "Na bằng Cl",
      "Cl lớn hơn Na",
      "Không so sánh được"
    ],
    "answer": 2,
    "explanation": "Trong một chu kì, độ âm điện tăng dần từ trái sang phải nên Cl có độ âm điện lớn hơn Na."
  },
  {
    "id": "mcq_bonding_01",
    "topic": "bonding",
    "subtopic": "Quy tắc octet",
    "level": "biet",
    "prompt": "Theo quy tắc octet, nguyên tử Na có xu hướng",
    "options": [
      "Nhận 1 electron",
      "Nhường 1 electron",
      "Nhận 2 electron",
      "Dùng chung 2 electron"
    ],
    "answer": 1,
    "explanation": "Na có 1 electron lớp ngoài cùng nên dễ nhường 1 electron để đạt cấu hình bền kiểu khí hiếm."
  },
  {
    "id": "mcq_bonding_02",
    "topic": "bonding",
    "subtopic": "Liên kết ion",
    "level": "biet",
    "prompt": "Liên kết ion được hình thành chủ yếu do",
    "options": [
      "Lực hút tĩnh điện giữa các ion trái dấu",
      "Sự dùng chung electron giữa hai nguyên tử",
      "Lực hút giữa các phân tử",
      "Sự xen phủ obitan tạo liên kết đôi"
    ],
    "answer": 0,
    "explanation": "Liên kết ion hình thành do lực hút tĩnh điện giữa cation và anion."
  },
  {
    "id": "mcq_bonding_03",
    "topic": "bonding",
    "subtopic": "Liên kết cộng hóa trị",
    "level": "biet",
    "prompt": "Phân tử nào sau đây có liên kết cộng hóa trị không cực?",
    "options": [
      "HCl",
      "O2",
      "H2O",
      "NH3"
    ],
    "answer": 1,
    "explanation": "Trong O₂, hai nguyên tử giống nhau nên cặp electron chung không bị lệch về phía nào, liên kết không cực."
  },
  {
    "id": "mcq_bonding_04",
    "topic": "bonding",
    "subtopic": "Liên kết cộng hóa trị",
    "level": "hieu",
    "prompt": "Phân tử nào sau đây chứa liên kết cộng hóa trị có cực?",
    "options": [
      "Cl2",
      "H2",
      "HCl",
      "N2"
    ],
    "answer": 2,
    "explanation": "Trong HCl, độ âm điện giữa H và Cl khác nhau đáng kể nên liên kết là cộng hóa trị có cực."
  },
  {
    "id": "mcq_bonding_05",
    "topic": "bonding",
    "subtopic": "Liên kết hydrogen và tương tác van der Waals",
    "level": "biet",
    "prompt": "Chất nào sau đây có thể tạo liên kết hydrogen giữa các phân tử?",
    "options": [
      "CH4",
      "CO2",
      "H2O",
      "O2"
    ],
    "answer": 2,
    "explanation": "Phân tử H₂O có liên kết O-H và cặp electron tự do trên O nên hình thành liên kết hydrogen giữa các phân tử."
  },
  {
    "id": "mcq_bonding_06",
    "topic": "bonding",
    "subtopic": "Liên kết hydrogen và tương tác van der Waals",
    "level": "hieu",
    "prompt": "Lực tương tác chủ yếu giữa các phân tử I2 ở trạng thái rắn là",
    "options": [
      "Liên kết ion",
      "Liên kết cộng hóa trị",
      "Liên kết hydrogen",
      "Tương tác van der Waals"
    ],
    "answer": 3,
    "explanation": "I₂ là phân tử không cực nên giữa các phân tử chủ yếu tồn tại lực van der Waals."
  },
  {
    "id": "mcq_bonding_07",
    "topic": "bonding",
    "subtopic": "Liên kết cộng hóa trị",
    "level": "hieu",
    "prompt": "Trong phân tử CO2, giữa C và mỗi O có",
    "options": [
      "1 liên kết đơn",
      "1 liên kết đôi",
      "1 liên kết ba",
      "1 liên kết ion"
    ],
    "answer": 1,
    "explanation": "CO₂ có công thức cấu tạo O=C=O nên giữa C và mỗi O là một liên kết đôi."
  },
  {
    "id": "mcq_bonding_08",
    "topic": "bonding",
    "subtopic": "Liên kết cộng hóa trị",
    "level": "van_dung",
    "prompt": "Trong phân tử N2 có bao nhiêu cặp electron dùng chung?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "explanation": "N₂ có liên kết ba giữa hai nguyên tử N nên có 3 cặp electron dùng chung."
  },
  {
    "id": "mcq_redox_01",
    "topic": "redox",
    "subtopic": "Phản ứng oxi hóa - khử",
    "level": "biet",
    "prompt": "Số oxi hóa của S trong H2SO4 là",
    "options": [
      "+4",
      "+6",
      "-2",
      "0"
    ],
    "answer": 1,
    "explanation": "Gọi số oxi hóa của S là x: 2(+1) + x + 4(-2) = 0, suy ra x = +6."
  },
  {
    "id": "mcq_redox_02",
    "topic": "redox",
    "subtopic": "Phản ứng oxi hóa - khử",
    "level": "biet",
    "prompt": "Quá trình oxi hóa là quá trình",
    "options": [
      "Nhận electron",
      "Giảm số oxi hóa",
      "Tăng số oxi hóa",
      "Không đổi số oxi hóa"
    ],
    "answer": 2,
    "explanation": "Oxi hóa là quá trình nhường electron nên số oxi hóa tăng."
  },
  {
    "id": "mcq_redox_03",
    "topic": "redox",
    "subtopic": "Phản ứng oxi hóa - khử",
    "level": "hieu",
    "prompt": "Trong phản ứng oxi hóa - khử, chất oxi hóa là chất",
    "options": [
      "Nhường electron",
      "Nhận electron",
      "Không tham gia nhận - nhường electron",
      "Luôn là kim loại"
    ],
    "answer": 1,
    "explanation": "Chất oxi hóa là chất nhận electron và bị khử trong phản ứng."
  },
  {
    "id": "mcq_redox_04",
    "topic": "redox",
    "subtopic": "Phản ứng oxi hóa - khử",
    "level": "van_dung",
    "prompt": "Trong phản ứng Zn + CuSO4 → ZnSO4 + Cu, chất bị oxi hóa là",
    "options": [
      "Cu2+",
      "SO42-",
      "Zn",
      "Cu"
    ],
    "answer": 2,
    "explanation": "Zn có số oxi hóa từ 0 lên +2 nên bị oxi hóa."
  },
  {
    "id": "mcq_enthalpy_01",
    "topic": "enthalpy",
    "subtopic": "Biến thiên enthalpy",
    "level": "biet",
    "prompt": "Phản ứng tỏa nhiệt có giá trị ΔH",
    "options": [
      "Âm",
      "Dương",
      "Bằng 0",
      "Luôn bằng 1"
    ],
    "answer": 0,
    "explanation": "Phản ứng tỏa nhiệt giải phóng nhiệt ra môi trường nên ΔH < 0."
  },
  {
    "id": "mcq_enthalpy_02",
    "topic": "enthalpy",
    "subtopic": "Biến thiên enthalpy",
    "level": "biet",
    "prompt": "Phản ứng đốt cháy metan là phản ứng",
    "options": [
      "Thu nhiệt",
      "Tỏa nhiệt",
      "Phân hủy",
      "Trao đổi"
    ],
    "answer": 1,
    "explanation": "Đốt cháy là quá trình giải phóng nhiều nhiệt nên là phản ứng tỏa nhiệt."
  },
  {
    "id": "mcq_enthalpy_03",
    "topic": "enthalpy",
    "subtopic": "Biến thiên enthalpy",
    "level": "hieu",
    "prompt": "Nếu ΔH của phản ứng lớn hơn 0, phản ứng đó là",
    "options": [
      "Tỏa nhiệt",
      "Thu nhiệt",
      "Không xảy ra",
      "Không đổi enthalpy"
    ],
    "answer": 1,
    "explanation": "ΔH > 0 nghĩa là hệ hấp thụ nhiệt từ môi trường, đó là phản ứng thu nhiệt."
  },
  {
    "id": "mcq_enthalpy_04",
    "topic": "enthalpy",
    "subtopic": "Biến thiên enthalpy",
    "level": "hieu",
    "prompt": "Biến thiên enthalpy của phản ứng phụ thuộc chủ yếu vào",
    "options": [
      "Trạng thái đầu và trạng thái cuối của hệ",
      "Màu sắc chất tham gia",
      "Khối lượng riêng của dung môi",
      "Số nhóm trong bảng tuần hoàn"
    ],
    "answer": 0,
    "explanation": "Theo định luật Hess, enthalpy là hàm trạng thái nên ΔH phụ thuộc vào trạng thái đầu và cuối."
  },
  {
    "id": "mcq_rate_01",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "biet",
    "prompt": "Khi tăng nhiệt độ, tốc độ phản ứng hóa học thường",
    "options": [
      "Giảm",
      "Không đổi",
      "Tăng",
      "Bằng 0"
    ],
    "answer": 2,
    "explanation": "Nhiệt độ tăng làm tăng số va chạm hiệu quả giữa các tiểu phân nên tốc độ phản ứng thường tăng."
  },
  {
    "id": "mcq_rate_02",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "biet",
    "prompt": "Chất xúc tác làm tăng tốc độ phản ứng vì",
    "options": [
      "Làm tăng enthalpy phản ứng",
      "Làm giảm năng lượng hoạt hóa",
      "Làm tăng khối lượng chất phản ứng",
      "Làm tạo sản phẩm mới"
    ],
    "answer": 1,
    "explanation": "Chất xúc tác tạo cơ chế phản ứng có năng lượng hoạt hóa thấp hơn."
  },
  {
    "id": "mcq_rate_03",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "hieu",
    "prompt": "Yếu tố nào sau đây thường làm tốc độ phản ứng tăng lên?",
    "options": [
      "Giảm nồng độ chất phản ứng",
      "Giảm diện tích bề mặt tiếp xúc",
      "Tăng nồng độ chất phản ứng",
      "Loại bỏ chất xúc tác"
    ],
    "answer": 2,
    "explanation": "Nồng độ cao hơn làm tăng tần số va chạm giữa các tiểu phân, từ đó tốc độ phản ứng tăng."
  },
  {
    "id": "mcq_rate_04",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "hieu",
    "prompt": "Đá vôi dạng bột phản ứng với dung dịch HCl nhanh hơn đá vôi dạng viên do",
    "options": [
      "Có màu trắng hơn",
      "Có diện tích bề mặt tiếp xúc lớn hơn",
      "Có khối lượng nhỏ hơn",
      "Có liên kết mạnh hơn"
    ],
    "answer": 1,
    "explanation": "Dạng bột có diện tích tiếp xúc lớn hơn nên số va chạm hiệu quả tăng, phản ứng diễn ra nhanh hơn."
  },
  {
    "id": "mcq_rate_05",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "biet",
    "prompt": "Đơn vị thường dùng của tốc độ phản ứng trong dung dịch là",
    "options": [
      "mol",
      "mol/L",
      "mol/(L.s)",
      "g/L"
    ],
    "answer": 2,
    "explanation": "Tốc độ phản ứng thường được biểu diễn bằng độ biến thiên nồng độ theo thời gian, đơn vị thường là mol/(L.s)."
  },
  {
    "id": "mcq_rate_06",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "van_dung",
    "prompt": "Trong nhiều phản ứng, tốc độ phản ứng giảm dần theo thời gian chủ yếu vì",
    "options": [
      "Nồng độ chất phản ứng giảm",
      "Nhiệt độ luôn tăng",
      "Khối lượng chất xúc tác tăng",
      "Sản phẩm luôn bay hơi"
    ],
    "answer": 0,
    "explanation": "Khi phản ứng diễn ra, nồng độ chất phản ứng giảm nên số va chạm hiệu quả cũng giảm."
  }
];

export const TRUE_FALSE_BANK = [
  {
    "id": "tf_bonding_01",
    "topic": "bonding",
    "subtopic": "Liên kết hóa học",
    "level": "biet",
    "prompt": "Xác định Đúng/Sai cho các nhận định về liên kết hóa học.",
    "statements": [
      {
        "text": "Liên kết ion hình thành do lực hút tĩnh điện giữa ion trái dấu.",
        "answer": true,
        "explanation": "Đây là bản chất của liên kết ion."
      },
      {
        "text": "Trong phân tử Cl2, liên kết giữa hai nguyên tử là liên kết cộng hóa trị không cực.",
        "answer": true,
        "explanation": "Hai nguyên tử Cl giống nhau nên cặp electron chung phân bố đều."
      },
      {
        "text": "Phân tử CH4 có thể tạo liên kết hydrogen mạnh giữa các phân tử.",
        "answer": false,
        "explanation": "CH₄ không có liên kết H với N, O hoặc F nên không tạo liên kết hydrogen mạnh."
      },
      {
        "text": "Quy tắc octet cho rằng nhiều nguyên tử có xu hướng đạt 8 electron lớp ngoài cùng khi liên kết.",
        "answer": true,
        "explanation": "Đó là nội dung cơ bản của quy tắc octet."
      }
    ]
  },
  {
    "id": "tf_bonding_02",
    "topic": "bonding",
    "subtopic": "Liên kết hóa học",
    "level": "hieu",
    "prompt": "Xác định Đúng/Sai cho các nhận định về độ cực và kiểu liên kết.",
    "statements": [
      {
        "text": "Liên kết trong HCl là liên kết cộng hóa trị có cực.",
        "answer": true,
        "explanation": "Do độ âm điện của Cl lớn hơn H nên liên kết bị phân cực."
      },
      {
        "text": "Trong NaCl, Na nhận 1 electron từ Cl để tạo ion Na+.",
        "answer": false,
        "explanation": "Na nhường 1 electron cho Cl để tạo Na⁺ và Cl⁻."
      },
      {
        "text": "Trong phân tử O2 có 2 cặp electron dùng chung giữa hai nguyên tử O.",
        "answer": true,
        "explanation": "O₂ có liên kết đôi nên có 2 cặp electron dùng chung."
      },
      {
        "text": "Lực van der Waals thường yếu hơn liên kết hydrogen.",
        "answer": true,
        "explanation": "Về độ mạnh tương tác, van der Waals thường yếu hơn liên kết hydrogen."
      }
    ]
  },
  {
    "id": "tf_redox_01",
    "topic": "redox",
    "subtopic": "Phản ứng oxi hóa - khử",
    "level": "hieu",
    "prompt": "Xác định Đúng/Sai cho các nhận định về số oxi hóa và phản ứng oxi hóa - khử.",
    "statements": [
      {
        "text": "Trong đơn chất, số oxi hóa của nguyên tố luôn bằng 0.",
        "answer": true,
        "explanation": "Đây là quy tắc cơ bản khi xác định số oxi hóa."
      },
      {
        "text": "Quá trình khử là quá trình nhường electron.",
        "answer": false,
        "explanation": "Khử là quá trình nhận electron."
      },
      {
        "text": "Chất khử là chất nhường electron cho chất khác.",
        "answer": true,
        "explanation": "Chất khử cho electron nên bản thân bị oxi hóa."
      },
      {
        "text": "Trong phản ứng Zn + Cu2+ → Zn2+ + Cu, ion Cu2+ là chất oxi hóa.",
        "answer": true,
        "explanation": "Cu²⁺ nhận electron để tạo Cu nên là chất oxi hóa."
      }
    ]
  },
  {
    "id": "tf_redox_02",
    "topic": "redox",
    "subtopic": "Phản ứng oxi hóa - khử",
    "level": "van_dung",
    "prompt": "Xác định Đúng/Sai cho các nhận định sau.",
    "statements": [
      {
        "text": "Trong H2O, số oxi hóa của O là -2.",
        "answer": true,
        "explanation": "Trong đa số hợp chất, O có số oxi hóa -2."
      },
      {
        "text": "Trong phản ứng 2Mg + O2 → 2MgO, Mg bị khử.",
        "answer": false,
        "explanation": "Mg nhường electron, số oxi hóa tăng từ 0 lên +2 nên bị oxi hóa."
      },
      {
        "text": "Một phản ứng không có sự thay đổi số oxi hóa thì không phải phản ứng oxi hóa - khử.",
        "answer": true,
        "explanation": "Đây là dấu hiệu nhận biết cơ bản của phản ứng oxi hóa - khử."
      },
      {
        "text": "Trong phản ứng oxi hóa - khử, số electron chất khử nhường bằng số electron chất oxi hóa nhận.",
        "answer": true,
        "explanation": "Đó là nguyên tắc bảo toàn electron."
      }
    ]
  },
  {
    "id": "tf_enthalpy_01",
    "topic": "enthalpy",
    "subtopic": "Biến thiên enthalpy",
    "level": "biet",
    "prompt": "Xác định Đúng/Sai cho các nhận định về biến thiên enthalpy.",
    "statements": [
      {
        "text": "Phản ứng thu nhiệt là phản ứng có ΔH > 0.",
        "answer": true,
        "explanation": "Phản ứng thu nhiệt hấp thụ nhiệt nên enthalpy tăng."
      },
      {
        "text": "Phản ứng tỏa nhiệt luôn có ΔH > 0.",
        "answer": false,
        "explanation": "Phản ứng tỏa nhiệt có ΔH < 0."
      },
      {
        "text": "Đốt cháy nhiên liệu là ví dụ điển hình của phản ứng tỏa nhiệt.",
        "answer": true,
        "explanation": "Quá trình đốt cháy giải phóng nhiệt ra môi trường."
      },
      {
        "text": "Enthalpy là một hàm trạng thái của hệ.",
        "answer": true,
        "explanation": "Giá trị enthalpy chỉ phụ thuộc trạng thái của hệ, không phụ thuộc đường đi."
      }
    ]
  },
  {
    "id": "tf_enthalpy_02",
    "topic": "enthalpy",
    "subtopic": "Biến thiên enthalpy",
    "level": "hieu",
    "prompt": "Xác định Đúng/Sai cho các nhận định sau.",
    "statements": [
      {
        "text": "Nếu sản phẩm có enthalpy thấp hơn chất phản ứng thì phản ứng là tỏa nhiệt.",
        "answer": true,
        "explanation": "Khi đó ΔH âm nên phản ứng tỏa nhiệt."
      },
      {
        "text": "Giá trị ΔH của phản ứng có thể phụ thuộc vào trạng thái vật lí của chất tham gia và sản phẩm.",
        "answer": true,
        "explanation": "Trạng thái vật lí khác nhau dẫn tới enthalpy khác nhau."
      },
      {
        "text": "Phản ứng hòa tan NH4NO3 trong nước thường làm cốc nóng lên rõ rệt nên là phản ứng tỏa nhiệt.",
        "answer": false,
        "explanation": "Quá trình này thường làm lạnh cốc vì là quá trình thu nhiệt."
      },
      {
        "text": "Định luật Hess cho thấy ΔH không phụ thuộc vào các giai đoạn trung gian của phản ứng.",
        "answer": true,
        "explanation": "Tổng biến thiên enthalpy chỉ phụ thuộc trạng thái đầu và cuối."
      }
    ]
  },
  {
    "id": "tf_rate_01",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "hieu",
    "prompt": "Xác định Đúng/Sai cho các nhận định về tốc độ phản ứng.",
    "statements": [
      {
        "text": "Tăng nhiệt độ thường làm tăng tốc độ phản ứng.",
        "answer": true,
        "explanation": "Nhiệt độ cao hơn làm tăng số va chạm hiệu quả."
      },
      {
        "text": "Chất xúc tác làm thay đổi ΔH của phản ứng.",
        "answer": false,
        "explanation": "Chất xúc tác chỉ làm thay đổi cơ chế và giảm năng lượng hoạt hóa, không đổi ΔH."
      },
      {
        "text": "Nghiền nhỏ chất rắn thường làm phản ứng xảy ra nhanh hơn.",
        "answer": true,
        "explanation": "Do tăng diện tích bề mặt tiếp xúc."
      },
      {
        "text": "Khi nồng độ chất phản ứng giảm, tốc độ phản ứng thường có xu hướng giảm.",
        "answer": true,
        "explanation": "Nồng độ nhỏ hơn làm giảm tần số va chạm giữa các tiểu phân."
      }
    ]
  },
  {
    "id": "tf_rate_02",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "van_dung",
    "prompt": "Xác định Đúng/Sai cho các nhận định sau.",
    "statements": [
      {
        "text": "Ở cùng điều kiện, bột Zn phản ứng với dung dịch HCl nhanh hơn lá Zn có cùng khối lượng.",
        "answer": true,
        "explanation": "Bột Zn có diện tích tiếp xúc lớn hơn."
      },
      {
        "text": "Nếu thêm chất xúc tác vào hệ sau khi phản ứng đã kết thúc thì lượng sản phẩm cuối cùng chắc chắn tăng thêm.",
        "answer": false,
        "explanation": "Khi phản ứng đã kết thúc, chất xúc tác không thể tạo thêm chất phản ứng để tăng sản phẩm."
      },
      {
        "text": "Tốc độ phản ứng có thể được xác định qua độ giảm nồng độ chất phản ứng theo thời gian.",
        "answer": true,
        "explanation": "Đó là một cách biểu diễn định lượng của tốc độ phản ứng."
      },
      {
        "text": "Một phản ứng xảy ra càng chậm thì thời gian hoàn thành phản ứng thường càng dài.",
        "answer": true,
        "explanation": "Tốc độ nhỏ thì cần thời gian dài hơn để tiêu thụ chất phản ứng."
      }
    ]
  }
];

export const SHORT_BANK = [
  {
    "id": "short_atomic_01",
    "topic": "atomic",
    "subtopic": "Nguyên tố hóa học",
    "level": "biet",
    "prompt": "Nguyên tử Mg có số hiệu nguyên tử Z = 12. Hãy nhập số proton của Mg.",
    "answerType": "number",
    "acceptedAnswers": [
      12
    ],
    "tolerance": 0,
    "sampleAnswer": "12",
    "explanation": "Số proton bằng số hiệu nguyên tử nên Mg có 12 proton."
  },
  {
    "id": "short_atomic_02",
    "topic": "atomic",
    "subtopic": "Nguyên tố hóa học",
    "level": "hieu",
    "prompt": "Nguyên tố có số hiệu nguyên tử 17 có kí hiệu hóa học là gì?",
    "answerType": "text",
    "acceptedAnswers": [
      "cl"
    ],
    "sampleAnswer": "Cl",
    "explanation": "Nguyên tố có Z = 17 là clo, kí hiệu hóa học là Cl."
  },
  {
    "id": "short_periodic_01",
    "topic": "periodic",
    "subtopic": "Cấu tạo bảng tuần hoàn",
    "level": "biet",
    "prompt": "F, Cl, Br cùng thuộc nhóm nguyên tố nào? Hãy nhập tên nhóm ngắn gọn.",
    "answerType": "text",
    "acceptedAnswers": [
      "halogen"
    ],
    "sampleAnswer": "Halogen",
    "explanation": "F, Cl, Br thuộc nhóm halogen."
  },
  {
    "id": "short_periodic_02",
    "topic": "periodic",
    "subtopic": "Cấu tạo bảng tuần hoàn",
    "level": "hieu",
    "prompt": "Nguyên tố có cấu hình electron theo lớp là 2,8,1 thuộc chu kì số mấy?",
    "answerType": "number",
    "acceptedAnswers": [
      3
    ],
    "tolerance": 0,
    "sampleAnswer": "3",
    "explanation": "Nguyên tố có 3 lớp electron nên thuộc chu kì 3."
  },
  {
    "id": "short_bonding_01",
    "topic": "bonding",
    "subtopic": "Liên kết ion",
    "level": "biet",
    "prompt": "Trong Na2O, kiểu liên kết chính là liên kết gì?",
    "answerType": "text",
    "acceptedAnswers": [
      "lien ket ion",
      "ion"
    ],
    "sampleAnswer": "Liên kết ion",
    "explanation": "Na₂O được tạo từ kim loại Na và phi kim O nên liên kết chính là liên kết ion."
  },
  {
    "id": "short_bonding_02",
    "topic": "bonding",
    "subtopic": "Liên kết cộng hóa trị",
    "level": "hieu",
    "prompt": "Trong phân tử O2 có bao nhiêu cặp electron dùng chung?",
    "answerType": "number",
    "acceptedAnswers": [
      2
    ],
    "tolerance": 0,
    "sampleAnswer": "2",
    "explanation": "O₂ có liên kết đôi nên có 2 cặp electron dùng chung."
  },
  {
    "id": "short_redox_01",
    "topic": "redox",
    "subtopic": "Phản ứng oxi hóa - khử",
    "level": "biet",
    "prompt": "Số oxi hóa của Fe trong Fe2O3 bằng bao nhiêu?",
    "answerType": "number",
    "acceptedAnswers": [
      3
    ],
    "tolerance": 0,
    "sampleAnswer": "+3",
    "explanation": "Gọi số oxi hóa của Fe là x: 2x + 3(-2) = 0 nên x = +3."
  },
  {
    "id": "short_redox_02",
    "topic": "redox",
    "subtopic": "Phản ứng oxi hóa - khử",
    "level": "hieu",
    "prompt": "Trong phản ứng Zn + CuSO4 → ZnSO4 + Cu, chất nào bị oxi hóa? Hãy nhập công thức hóa học ngắn gọn.",
    "answerType": "text",
    "acceptedAnswers": [
      "zn"
    ],
    "sampleAnswer": "Zn",
    "explanation": "Zn tăng số oxi hóa từ 0 lên +2 nên là chất bị oxi hóa."
  },
  {
    "id": "short_enthalpy_01",
    "topic": "enthalpy",
    "subtopic": "Biến thiên enthalpy",
    "level": "biet",
    "prompt": "Phản ứng thu nhiệt có ΔH mang dấu gì? Hãy nhập 'dương' hoặc dấu '+' .",
    "answerType": "text",
    "acceptedAnswers": [
      "duong",
      "+",
      "dau +"
    ],
    "sampleAnswer": "Dương (+)",
    "explanation": "Phản ứng thu nhiệt hấp thụ nhiệt nên ΔH > 0, tức mang dấu dương."
  },
  {
    "id": "short_enthalpy_02",
    "topic": "enthalpy",
    "subtopic": "Biến thiên enthalpy",
    "level": "hieu",
    "prompt": "Quá trình giải phóng nhiệt ra môi trường được gọi là quá trình gì?",
    "answerType": "text",
    "acceptedAnswers": [
      "toa nhiet",
      "phan ung toa nhiet"
    ],
    "sampleAnswer": "Tỏa nhiệt",
    "explanation": "Quá trình giải phóng nhiệt ra môi trường là quá trình tỏa nhiệt."
  },
  {
    "id": "short_rate_01",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "biet",
    "prompt": "Với cùng khối lượng, CaCO3 dạng bột hay dạng viên phản ứng với HCl nhanh hơn? Hãy nhập 1 từ ngắn gọn.",
    "answerType": "text",
    "acceptedAnswers": [
      "bot",
      "dang bot"
    ],
    "sampleAnswer": "Bột",
    "explanation": "Dạng bột có diện tích tiếp xúc lớn hơn nên phản ứng nhanh hơn."
  },
  {
    "id": "short_rate_02",
    "topic": "rate",
    "subtopic": "Tốc độ phản ứng",
    "level": "hieu",
    "prompt": "Khi tăng nhiệt độ, tốc độ phản ứng thường tăng hay giảm? Hãy nhập 1 từ.",
    "answerType": "text",
    "acceptedAnswers": [
      "tang"
    ],
    "sampleAnswer": "Tăng",
    "explanation": "Nhiệt độ tăng làm tăng số va chạm hiệu quả nên tốc độ phản ứng thường tăng."
  }
];
