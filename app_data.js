const appData = {
provinces: [
'กรุงเทพมหานคร', 'กระบี่', 'กาญจนบุรี', 'กาฬสินธุ์', 'กำแพงเพชร', 'ขอนแก่น', 'จันทบุรี', 'ฉะเชิงเทรา', 'ชลบุรี', 'ชัยนาท',
'ชัยภูมิ', 'ชุมพร', 'เชียงราย', 'เชียงใหม่', 'ตรัง', 'ตราด', 'ตาก', 'นครนายก', 'นครปฐม', 'นครพนม', 'นครราชสีมา',
'นครศรีธรรมราช', 'นครสวรรค์', 'นนทบุรี', 'นราธิวาส', 'น่าน', 'บึงกาฬ', 'บุรีรัมย์', 'ปทุมธานี', 'ประจวบคีรีขันธ์',
'ปราจีนบุรี', 'ปัตตานี', 'พระนครศรีอยุธยา', 'พะเยา', 'พังงา', 'พัทลุง', 'พิจิตร', 'พิษณุโลก', 'เพชรบุรี', 'เพชรบูรณ์',
'แพร่', 'ภูเก็ต', 'มหาสารคาม', 'มุกดาหาร', 'แม่ฮ่องสอน', 'ยโสธร', 'ยะลา', 'ร้อยเอ็ด', 'ระนอง', 'ระยอง', 'ราชบุรี',
'ลพบุรี', 'ลำปาง', 'ลำพูน', 'เลย', 'ศรีสะเกษ', 'สกลนคร', 'สงขลา', 'สตูล', 'สมุทรปราการ', 'สมุทรสงคราม', 'สมุทรสาคร',
'สระแก้ว', 'สระบุรี', 'สิงห์บุรี', 'สุโขทัย', 'สุพรรณบุรี', 'สุราษฎร์ธานี', 'สุรินทร์', 'หนองคาย', 'หนองบัวลำภู',
'อ่างทอง', 'อำนาจเจริญ', 'อุดรธานี', 'อุตรดิตถ์', 'อุทัยธานี', 'อุบลราชธานี'
],
provinceMultipliers: {
'กรุงเทพมหานคร': { labor: 1.05, material: 1.0 }, 'นนทบุรี': { labor: 1.05, material: 1.0 }, 'ปทุมธานี': { labor: 1.05, material: 1.0 }, 'สมุทรปราการ': { labor: 1.05, material: 1.0 },
'ชลบุรี': { labor: 1.1, material: 1.05 }, 'ระยอง': { labor: 1.1, material: 1.05 },
'ภูเก็ต': { labor: 1.2, material: 1.15 }, 'สุราษฎร์ธานี': { labor: 1.1, material: 1.1 }, 'สงขลา': { labor: 1.1, material: 1.1 },
'เชียงใหม่': { labor: 1.05, material: 1.05 }, 'เชียงราย': { labor: 1.0, material: 1.08 },
'นครราชสีมา': { labor: 1.0, material: 1.02 }, 'ขอนแก่น': { labor: 1.0, material: 1.02 },
'default': { labor: 1.0, material: 1.03 }
},
"electrical_installation_data": [
{ "category_id": "1.0", "category_name": "งานเดินสายไฟฟ้า", "tasks": [
{ "task_id": "1.1", "task_name": "ร้อยสาย THW 2.5mm? ในท่อ (เต้ารับ)", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-11-01"}], "material_components": [{"material_id": "M-WIRE-THW-2.5-BRN", "spec": "สาย THW 2.5mm? สีน้ำตาล"}, {"material_id": "M-WIRE-THW-2.5-BLU", "spec": "สาย THW 2.5mm? สีฟ้า"}, {"material_id": "M-WIRE-THW-2.5-GRN", "spec": "สาย THW 2.5mm? สีเขียว/เหลือง"}] },
{ "task_id": "1.2", "task_name": "ร้อยสาย THW 1.5mm? ในท่อ (แสงสว่าง)", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-12-01"}], "material_components": [{"material_id": "M-WIRE-THW-1.5-BRN", "spec": "สาย THW 1.5mm? สีน้ำตาล"}, {"material_id": "M-WIRE-THW-1.5-BLU", "spec": "สาย THW 1.5mm? สีฟ้า"}, {"material_id": "M-WIRE-THW-1.5-GRN", "spec": "สาย THW 1.5mm? สีเขียว/เหลือง"}] },
{ "task_id": "1.3", "task_name": "เดินสาย VAF 2x2.5mm? ตีกิ๊ป", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-13-01"}], "material_components": [{"material_id": "M-WIRE-VAF-2.5", "spec": "สาย VAF-G 2x2.5mm?"}, {"material_id": "M-CLIP-VAF", "spec": "กิ๊ปจับสาย", "usage_logic": "5 per meter"}] },
{ "task_id": "1.4", "task_name": "ร้อยสาย THW 4.0mm? ในท่อ (L,N)", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-AC-WIRING"}], "material_components": [{"material_id": "M-WIRE-THW-4.0-BRN", "spec":"สาย THW 4.0mm? สีน้ำตาล"}, {"material_id": "M-WIRE-THW-4.0-BLU", "spec":"สาย THW 4.0mm? สีฟ้า"}] },
{ "task_id": "1.5", "task_name": "ร้อยสายดิน THW 4.0mm? ในท่อ (G)", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-GND-WIRING-4.0"}], "material_components": [{"material_id": "M-WIRE-THW-4.0-GRN", "spec":"สาย THW 4.0mm? สีเขียว/เหลือง"}] }
]},
{ "category_id": "2.0", "category_name": "งานติดตั้งท่อร้อยสาย", "tasks": [
{ "task_id": "2.1", "task_name": "เดินท่อ PVC ลอย", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-21-01"}], "material_components": [{"material_id": "M-CONDUIT-PVC-1/2", "spec": "ท่อ PVC 1/2\"", "usage_logic": "ceil(m/2.92) pipes"}, {"material_id": "M-SADDLE-PVC-1/2", "spec": "กิ๊ปจับท่อ PVC 1/2\"", "usage_logic": "1 per meter"}, {"material_id": "M-CONN-PVC-COUPLING", "spec": "ข้อต่อตรง PVC", "usage_logic": "ceil(m/2.92)-1 couplings"}] },
{ "task_id": "2.2", "task_name": "เดินท่อ EMT ลอย", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-22-01"}], "material_components": [{"material_id": "M-CONDUIT-EMT-1/2", "spec": "ท่อ EMT 1/2\"", "usage_logic": "ceil(m/3.05) pipes"}, {"material_id": "M-STRAP-EMT-1/2", "spec": "แคล้มป์จับท่อ EMT 1/2\"", "usage_logic": "1 per 1.5 meter"}, {"material_id": "M-CONN-EMT-COUPLING", "spec": "ข้อต่อตรง EMT", "usage_logic": "ceil(m/3.05)-1 couplings"}] },
{ "task_id": "2.3", "task_name": "เดินท่อ PVC ฝังผนัง (รวมกรีด/สกัด/ฉาบปูนหยาบ)", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-23-01"}], "material_components": [{"material_id": "M-CONDUIT-PVC-1/2", "spec": "ท่อ PVC 1/2\"", "usage_logic": "ceil(m/2.92) pipes"}, {"material_id": "M-CONN-PVC-COUPLING", "spec": "ข้อต่อตรง PVC", "usage_logic": "ceil(m/2.92)-1 couplings"}]}
]},
{ "category_id": "3.0", "category_name": "งานติดตั้งสวิตช์-เต้ารับ", "tasks": [
{ "task_id": "3.1", "task_name": "ติดตั้งเต้ารับแบบลอย", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-31-01"}], "material_components": [{"material_id": "M-OUTLET-DPLX-GND", "spec": "เต้ารับกราวด์คู่"}, {"material_id": "M-PLATE-2CH", "spec": "หน้ากาก 2 ช่อง"}, {"material_id": "M-BOX-SURFACE-2X4", "spec": "กล่องลอย 2x4\""}, {"material_id": "M-TAPE-ELEC", "spec": "เทปพันสายไฟ"}] },
{ "task_id": "3.2", "task_name": "ติดตั้งเต้ารับแบบฝัง", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-32-01"}], "material_components": [{"material_id": "M-OUTLET-DPLX-GND", "spec": "เต้ารับกราวด์คู่"}, {"material_id": "M-PLATE-2CH", "spec": "หน้ากาก 2 ช่อง"}, {"material_id": "M-BOX-HANDY-2X4", "spec": "กล่องฝัง 2x4\""}, {"material_id": "M-TAPE-ELEC", "spec": "เทปพันสายไฟ"}] },
{ "task_id": "3.3", "task_name": "ติดตั้งสวิตช์แบบลอย", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-33-01"}], "material_components": [{"material_id": "M-SWITCH-1WAY", "spec": "สวิตช์ทางเดียว"}, {"material_id": "M-PLATE-1CH", "spec": "หน้ากาก 1 ช่อง"}, {"material_id": "M-BOX-SURFACE-2X4", "spec": "กล่องลอย 2x4\""}, {"material_id": "M-TAPE-ELEC", "spec": "เทปพันสายไฟ"}] }
]},
{ "category_id": "4.0", "category_name": "งานติดตั้งอุปกรณ์แสงสว่าง", "tasks": [
{ "task_id": "4.1", "task_name": "ติดตั้งโคมไฟดาวน์ไลท์", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-41-01"}], "material_components": [{"material_id": "M-LIGHT-DOWNLIGHT-E27", "spec": "โคมดาวน์ไลท์ E27"}, {"material_id": "M-LIGHT-BULB-LED-9W", "spec": "หลอด LED 9W"}, {"material_id": "M-TAPE-ELEC", "spec": "เทปพันสายไฟ"}] }
]},
{ "category_id": "5.0", "category_name": "งานติดตั้งเครื่องใช้ไฟฟ้า", "tasks": [
{ "task_id": "5.1", "task_name": "ติดตั้งเครื่องปรับอากาศ (9-12k BTU)", "unit_of_measure": "เครื่อง", "labor_components": [{"labor_id": "L-AC-INSTALL-12K"}], "material_components": [{"material_id": "M-AC-BRACKET", "spec": "ขาแขวนคอยล์ร้อน"}, {"material_id": "M-AC-PIPE-4M", "spec": "ท่อน้ำยาสำเร็จ 4 เมตร"}, {"material_id": "M-AC-DUCT-2M", "spec": "รางครอบท่อแอร์ 2 เมตร", "usage_logic": "2 per unit"}, {"material_id": "M-AC-DRAINPIPE-4M", "spec": "ท่อน้ำทิ้ง PVC สีเทา 4 เมตร"}, {"material_id": "M-AC-TAPE-VINYL", "spec": "เทปพันท่อแอร์"}, {"material_id": "M-AC-PUTTY", "spec": "ดินน้ำมันสำหรับอุดรูท่อ"}, {"material_id": "M-AC-SCREWS-ANCHORS", "spec": "ชุดพุกและสกรูยึด"}] },
{ "task_id": "5.2", "task_name": "เดินสายไฟสำหรับเครื่องปรับอากาศ", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-AC-WIRING"}], "material_components": [{"material_id": "M-WIRE-THW-4.0-BRN"}, {"material_id": "M-WIRE-THW-4.0-BLU"}, {"material_id": "M-WIRE-THW-2.5-GRN"}] },
{ "task_id": "5.3", "task_name": "ติดตั้งปั๊มน้ำอัตโนมัติ", "unit_of_measure": "เครื่อง", "labor_components": [{"labor_id": "L-PUMP-INSTALL"}], "material_components": [{"material_id": "M-PUMP-BALL-VALVE", "spec": "บอลวาล์ว PVC", "usage_logic": "2 per unit"}, {"material_id": "M-PUMP-CHECK-VALVE", "spec": "เช็ควาล์วสปริง"}, {"material_id": "M-PUMP-UNION", "spec": "ข้อต่อยูเนี่ยน PVC", "usage_logic": "2 per unit"}, {"material_id": "M-TAPE-SEAL", "spec": "เทปพันเกลียว"}] },
{ "task_id": "5.4", "task_name": "ติดตั้งพัดลมเพดาน/ดูดอากาศ", "unit_of_measure": "เครื่อง", "labor_components": [{"labor_id": "L-FAN-INSTALL"}], "material_components": [{"material_id": "M-FAN-HOOK-ANCHOR", "spec": "พุก/ตะขอสำหรับยึด"}, {"material_id": "M-TAPE-ELEC", "spec": "เทปพันสายไฟ"}] }
]},
{ "category_id": "6.0", "category_name": "งานติดตั้งระบบสายดิน", "tasks": [
{ "task_id": "6.1", "task_name": "ตอกหลักดินและติดตั้งสายดิน", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-61-01"}], "material_components": [{"material_id": "M-GROUNDROD-2.4M", "spec": "แท่งกราวด์ 2.4ม."}, {"material_id": "M-GROUNDCLAMP-5/8", "spec": "แคล้มป์หัวใจ 5/8\""}, {"material_id": "M-LUG-10SQMM", "spec": "หางปลา 10mm?"}, {"material_id": "M-GROUND-PIT", "spec": "บ่อพักสายดิน (Ground Pit)"}] }
]},
{ "category_id": "7.0", "category_name": "งานติดตั้งอุปกรณ์พิเศษ", "tasks": [
{ "task_id": "7.1", "task_name": "ติดตั้งเครื่องทำน้ำอุ่น (ไม่รวมสาย)", "unit_of_measure": "เครื่อง", "labor_components": [{"labor_id": "L-71-01"}], "material_components": [{"material_id": "M-WH-RCBO-32A", "spec": "เบรกเกอร์กันดูด RCBO 32A"}, {"material_id": "M-WH-HOSE-FLEX", "spec": "สายน้ำดีถัก", "usage_logic": "2 per unit"}, {"material_id": "M-WH-VALVE", "spec": "วาล์วน้ำ"}, {"material_id": "M-TAPE-SEAL", "spec": "เทปพันเกลียว"}, {"material_id": "M-SCREWS-ANCHORS-KIT", "spec": "ชุดพุกและสกรู"}] },
{ "task_id": "7.2", "task_name": "เดินสายไฟสำหรับเครื่องทำน้ำอุ่น", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-71-02"}], "material_components": [{"material_id": "M-WIRE-THW-4.0-BRN", "spec": "สาย THW 4.0mm? สีน้ำตาล"}, {"material_id": "M-WIRE-THW-4.0-BLU", "spec": "สาย THW 4.0mm? สีฟ้า"}, {"material_id": "M-WIRE-THW-2.5-GRN", "spec": "สาย THW 2.5mm? สีเขียว/เหลือง"}] }
]},
{ "category_id": "8.0", "category_name": "งานบริการและตรวจซ่อม", "tasks": [
{ "task_id": "8.1", "task_name": "ตรวจเช็คระบบไฟฟ้าประจำปี", "unit_of_measure": "ครั้ง", "labor_components": [{"labor_id": "L-81-01"}], "material_components": [] },
{ "task_id": "8.2", "task_name": "ค้นหาจุดไฟฟ้ารั่ว", "unit_of_measure": "ครั้ง", "labor_components": [{"labor_id": "L-82-01"}], "material_components": [] },
{ "task_id": "8.3", "task_name": "ตรวจสอบสาเหตุเบรกเกอร์ทริป", "unit_of_measure": "ครั้ง", "labor_components": [{"labor_id": "L-83-01"}], "material_components": [] },
{ "task_id": "8.4", "task_name": "เปลี่ยนหลอดไฟ", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-84-01"}], "material_components": [] }
]},
{ "category_id": "9.0", "category_name": "งานเปลี่ยนตู้ควบคุมไฟฟ้า", "tasks": [
{ "task_id": "9.1", "task_name": "เปลี่ยนตู้ CU 4 ช่อง", "unit_of_measure": "ตู้", "labor_components": [{"labor_id": "L-91-01"}], "material_components": [{"material_id": "M-CU-4CH", "spec": "ตู้ CU 4 ช่อง"}, {"material_id": "M-CU-LABELS", "spec": "สติ๊กเกอร์ระบุวงจร"}] },
{ "task_id": "9.2", "task_name": "เปลี่ยนตู้ CU 6 ช่อง", "unit_of_measure": "ตู้", "labor_components": [{"labor_id": "L-91-01"}], "material_components": [{"material_id": "M-CU-6CH", "spec": "ตู้ CU 6 ช่อง"}, {"material_id": "M-CU-LABELS", "spec": "สติ๊กเกอร์ระบุวงจร"}] },
{ "task_id": "9.3", "task_name": "เปลี่ยนตู้ CU 8 ช่อง", "unit_of_measure": "ตู้", "labor_components": [{"labor_id": "L-91-01"}], "material_components": [{"material_id": "M-CU-8CH", "spec": "ตู้ CU 8 ช่อง"}, {"material_id": "M-CU-LABELS", "spec": "สติ๊กเกอร์ระบุวงจร"}] },
{ "task_id": "9.4", "task_name": "เปลี่ยนตู้ CU 10 ช่อง", "unit_of_measure": "ตู้", "labor_components": [{"labor_id": "L-91-01"}], "material_components": [{"material_id": "M-CU-10CH", "spec": "ตู้ CU 10 ช่อง"}, {"material_id": "M-CU-LABELS", "spec": "สติ๊กเกอร์ระบุวงจร"}] },
{ "task_id": "9.5", "task_name": "เปลี่ยนตู้ CU 12 ช่อง", "unit_of_measure": "ตู้", "labor_components": [{"labor_id": "L-91-01"}], "material_components": [{"material_id": "M-CU-12CH", "spec": "ตู้ CU 12 ช่อง"}, {"material_id": "M-CU-LABELS", "spec": "สติ๊กเกอร์ระบุวงจร"}] }
]},
{ "category_id": "10.0", "category_name": "วัสดุเพิ่มเติม", "tasks": [
{ "task_id": "10.1", "task_name": "เบรกเกอร์ลูกย่อย 16A", "unit_of_measure": "ตัว", "labor_components": [], "material_components": [{"material_id": "M-CB-1P-16A", "spec": "MCB 1P 16A"}] },
{ "task_id": "10.2", "task_name": "เบรกเกอร์ลูกย่อย 20A", "unit_of_measure": "ตัว", "labor_components": [], "material_components": [{"material_id": "M-CB-1P-20A", "spec": "MCB 1P 20A"}] },
{ "task_id": "10.3", "task_name": "เบรกเกอร์ลูกย่อย 32A", "unit_of_measure": "ตัว", "labor_components": [], "material_components": [{"material_id": "M-CB-1P-32A", "spec": "MCB 1P 32A"}] }
]},
{ "category_id": "11.0", "category_name": "งานระบบแรงดันต่ำและสื่อสาร", "tasks": [
{ "task_id": "11.1", "task_name": "ติดตั้งจุด LAN (Cat6)", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-LAN-POINT"}], "material_components": [{"material_id": "M-LAN-RJ45-OUTLET", "spec": "เต้ารับ LAN RJ45 Cat6"}, {"material_id": "M-PLATE-1CH", "spec": "หน้ากาก 1 ช่อง"}, {"material_id": "M-BOX-SURFACE-2X4", "spec": "กล่องลอย 2x4\""}] },
{ "task_id": "11.2", "task_name": "เดินสาย LAN (Cat6)", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-LAN-WIRING"}], "material_components": [{"material_id": "M-LAN-CABLE-CAT6", "spec": "สาย UTP Cat6"}] },
{ "task_id": "11.3", "task_name": "ติดตั้งจุด TV (RG6)", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-TV-POINT"}], "material_components": [{"material_id": "M-TV-OUTLET", "spec": "เต้ารับ TV RG6"}, {"material_id": "M-PLATE-1CH", "spec": "หน้ากาก 1 ช่อง"}, {"material_id": "M-BOX-SURFACE-2X4", "spec": "กล่องลอย 2x4\""}] },
{ "task_id": "11.4", "task_name": "เดินสาย TV (RG6)", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-TV-WIRING"}], "material_components": [{"material_id": "M-TV-CABLE-RG6", "spec": "สาย Coaxial RG6"}] },
{ "task_id": "11.5", "task_name": "ติดตั้งกล้องวงจรปิด (CCTV)", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-CCTV-POINT"}], "material_components": [{"material_id": "M-CCTV-CAMERA", "spec": "กล้อง CCTV มาตรฐาน"}, {"material_id": "M-CCTV-CABLE-10M", "spec": "สายสัญญาณสำเร็จ 10 เมตร"}, {"material_id": "M-CCTV-ADAPTER", "spec": "Adapterแปลงไฟสำหรับกล้อง"}, {"material_id": "M-CCTV-BOX-4X4", "spec": "บ็อกซ์กันน้ำ 4x4\""}] }
]},
{ "category_id": "12.0", "category_name": "งานติดตั้งเบรกเกอร์ย่อย", "tasks": [
{ "task_id": "12.1", "task_name": "ติดตั้งเบรกเกอร์ย่อยพร้อมกล่องลอย", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-BREAKER-INSTALL"}], "material_components": [{"material_id": "M-BOX-BREAKER-SURFACE-1P", "spec":"กล่องเบรกเกอร์ลอย 1 ช่อง"}] }
]},
{ "category_id": "13.0", "category_name": "อุปกรณ์ประกอบท่อ", "tasks": [
{ "task_id": "13.1", "task_name": "คอนเนคเตอร์ PVC 1/2\"", "unit_of_measure": "ตัว", "labor_components": [], "material_components": [{"material_id": "M-CONN-PVC-CONNECTOR", "spec":"คอนเนคเตอร์ท่อ PVC 1/2\""}] },
{ "task_id": "13.2", "task_name": "คอนเนคเตอร์ EMT 1/2\"", "unit_of_measure": "ตัว", "labor_components": [], "material_components": [{"material_id": "M-CONN-EMT-CONNECTOR", "spec":"คอนเนคเตอร์ท่อ EMT 1/2\""}] }
]}
,
/* ============================================================
  *** V5.0 MERGE (TRD 7.0) ***
  "เพิ่ม" electrical_installation_data ใหม่สำหรับ V5.0
  ============================================================
*/
{ "category_id": "V5-1.0", "category_name": "V5 งานสายเมนภายนอก", "tasks": [
{ "task_id": "V5-1.1", "task_name": "ค่าแรงปักเสา 6.0m", "unit_of_measure": "ต้น", "labor_components": [{"labor_id": "L-V5-POLE-6M"}], "material_components": [] },
{ "task_id": "V5-1.2", "task_name": "ค่าแรงปักเสา 8.0m", "unit_of_measure": "ต้น", "labor_components": [{"labor_id": "L-V5-POLE-8M"}], "material_components": [] },
{ "task_id": "V5-1.3", "task_name": "ค่าแรงปักเสา 9.0m", "unit_of_measure": "ต้น", "labor_components": [{"labor_id": "L-V5-POLE-9M"}], "material_components": [] },
{ "task_id": "V5-1.4", "task_name": "ค่าวัสดุแร็ค 1 ชุด", "unit_of_measure": "ชุด", "labor_components": [], "material_components": [{"material_id": "M-V5-RACK-1SET"}] },
{ "task_id": "V5-1.5", "task_name": "ค่าวัสดุแร็ค 2 ชุด", "unit_of_measure": "ชุด", "labor_components": [], "material_components": [{"material_id": "M-V5-RACK-1SET", "usage_logic": "2 per unit"}] },
{ "task_id": "V5-1.6", "task_name": "ค่าวัสดุแร็ค 3 ชุด", "unit_of_measure": "ชุด", "labor_components": [], "material_components": [{"material_id": "M-V5-RACK-1SET", "usage_logic": "3 per unit"}] },
{ "task_id": "V5-1.7", "task_name": "ค่าวัสดุแร็ค 4 ชุด", "unit_of_measure": "ชุด", "labor_components": [], "material_components": [{"material_id": "M-V5-RACK-1SET", "usage_logic": "4 per unit"}] },
{ "task_id": "V5-1.8", "task_name": "เดินสายเมน THW 10", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-MAIN-WIRING"}], "material_components": [{"material_id": "M-V5-THW-10"}] },
{ "task_id": "V5-1.9", "task_name": "เดินสายเมน THW 16", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-MAIN-WIRING"}], "material_components": [{"material_id": "M-V5-THW-16"}] },
{ "task_id": "V5-1.10", "task_name": "เดินสายเมน THW 35", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-MAIN-WIRING"}], "material_components": [{"material_id": "M-V5-THW-35"}] },
{ "task_id": "V5-1.11", "task_name": "เดินสายเมน THW-A 25", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-MAIN-WIRING"}], "material_components": [{"material_id": "M-V5-THWA-25"}] },
{ "task_id": "V5-1.12", "task_name": "เดินสายเมน THW-A 50", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-MAIN-WIRING"}], "material_components": [{"material_id": "M-V5-THWA-50"}] }
]},
{ "category_id": "V5-2.0", "category_name": "V5 งานราง PVC", "tasks": [
{ "task_id": "V5-2.1", "task_name": "เดินในราง PVC ขาว (เต้ารับ)", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-PVC-TRUNKING"}], "material_components": [{"material_id": "M-V5-PVC-TRUNKING-2040"}, {"material_id": "M-WIRE-THW-2.5-BRN"}, {"material_id": "M-WIRE-THW-2.5-BLU"}, {"material_id": "M-WIRE-THW-2.5-GRN"}] },
{ "task_id": "V5-2.2", "task_name": "เดินในราง PVC ขาว (แสงสว่าง)", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-PVC-TRUNKING"}], "material_components": [{"material_id": "M-V5-PVC-TRUNKING-2040"}, {"material_id": "M-WIRE-THW-1.5-BRN"}, {"material_id": "M-WIRE-THW-1.5-BLU"}, {"material_id": "M-WIRE-THW-1.5-GRN"}] }
]},
{ "category_id": "V5-3.0", "category_name": "V5 งานสายเฉพาะทาง", "tasks": [
{ "task_id": "V5-3.1", "task_name": "เดินสาย VCT 2x2.5 ตีกิ๊ป", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-VCT-2.5"}], "material_components": [{"material_id": "M-V5-VCT-2.5"}, {"material_id": "M-CLIP-VAF", "usage_logic": "5 per meter"}] },
{ "task_id": "V5-3.2", "task_name": "เดินสาย NYY 2x2.5 ฝังดิน", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-NYY-2.5"}], "material_components": [{"material_id": "M-V5-NYY-2.5"}, {"material_id": "M-CONDUIT-PVC-1/2", "usage_logic": "1 per meter"}, {"material_id": "M-SADDLE-PVC-1/2", "usage_logic": "1 per meter"}] },
{ "task_id": "V5-3.3", "task_name": "กล่องต่อสายกันน้ำ (สำหรับ NYY)", "unit_of_measure": "จุด", "labor_components": [], "material_components": [{"material_id": "M-V5-JUNCTION-BOX-WP"}] }
]},
{ "category_id": "V5-4.0", "category_name": "V5 งาน EV Charger", "tasks": [
{ "task_id": "V5-4.1", "task_name": "ค่าติดตั้ง EV Charger 7.4kW", "unit_of_measure": "งาน", "labor_components": [{"labor_id": "L-V5-EV-INSTALL-7KW"}], "material_components": [{"material_id": "M-V5-RCBO-B-40A"}] },
{ "task_id": "V5-4.2", "task_name": "ค่าติดตั้ง EV Charger 22kW", "unit_of_measure": "งาน", "labor_components": [{"labor_id": "L-V5-EV-INSTALL-22KW"}], "material_components": [{"material_id": "M-V5-RCBO-B-63A-3P"}] },
{ "task_id": "V5-4.3", "task_name": "เดินสายไฟ EV 7.4kW", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-EV-WIRING-7KW"}], "material_components": [{"material_id": "M-V5-THW-16"}, {"material_id": "M-V5-THW-16"}, {"material_id": "M-V5-THW-10-GND"}, {"material_id": "M-CONDUIT-PVC-3/4"}] },
{ "task_id": "V5-4.4", "task_name": "เดินสายไฟ EV 22kW", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-EV-WIRING-22KW"}], "material_components": [{"material_id": "M-V5-THW-16"}, {"material_id": "M-V5-THW-16"}, {"material_id": "M-V5-THW-16"}, {"material_id": "M-V5-THW-10-GND"}, {"material_id": "M-CONDUIT-PVC-1"}] },
{ "task_id": "V5-4.5", "task_name": "ค่าธรรมเนียมขอมิเตอร์ TOU", "unit_of_measure": "งาน", "labor_components": [], "material_components": [{"material_id": "M-V5-TOU-FEE"}] }
]},
{ "category_id": "V5-5.0", "category_name": "V5 งานรื้อถอน", "tasks": [
{ "task_id": "V5-5.1", "task_name": "ค่าแรงรื้อถอนดวงโคม", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-V5-DEMO-LIGHT"}], "material_components": [] },
{ "task_id": "V5-5.2", "task_name": "ค่าแรงรื้อถอนเต้ารับ/สวิตช์", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-V5-DEMO-SOCKET"}], "material_components": [] },
{ "task_id": "V5-5.3", "task_name": "ค่าแรงรื้อถอนสายไฟและท่อ", "unit_of_measure": "เมตร", "labor_components": [{"labor_id": "L-V5-DEMO-WIRING"}], "material_components": [] },
{ "task_id": "V5-5.4", "task_name": "ค่าแรงรื้อถอนเครื่องปรับอากาศ", "unit_of_measure": "เครื่อง", "labor_components": [{"labor_id": "L-V5-DEMO-AC"}], "material_components": [] },
{ "task_id": "V5-5.5", "task_name": "ค่าแรงอุด/ซ่อม/ฉาบผนัง", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-V5-DEMO-PATCH"}], "material_components": [] }
]},
{ "category_id": "V5-6.0", "category_name": "V5 งานแสงสว่าง (Fixture)", "tasks": [
{ "task_id": "V5-6.1", "task_name": "ติดตั้งโคมไฟฝังฝ้า LED สำเร็จรูป", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-41-01"}], "material_components": [{"material_id": "M-V5-LED-PANEL-9W"}] },
{ "task_id": "V5-6.2", "task_name": "ติดตั้งชุดโคมฟลูออเรสเซนต์ T8", "unit_of_measure": "จุด", "labor_components": [{"labor_id": "L-V5-T8-INSTALL"}], "material_components": [{"material_id": "M-V5-T8-SET"}] }
]}
/* *** END V5.0 MERGE *** */
],
"priceList": {
"L-11-01": 12, "L-12-01": 10, "L-13-01": 18,
"L-21-01": 30, "L-22-01": 45, "L-23-01": 95,
"L-31-01": 150, "L-32-01": 220, "L-33-01": 150, "L-41-01": 180,
"L-61-01": 1200, "L-71-01": 800, "L-71-02": 25,
"L-81-01": 1500, "L-82-01": 1800, "L-83-01": 1200, "L-84-01": 100,
"L-91-01": 2500,
"L-AC-INSTALL-12K": 2500, "L-AC-WIRING": 30, "L-GND-WIRING-4.0": 15, "L-PUMP-INSTALL": 1200, "L-FAN-INSTALL": 500,
"L-LAN-POINT": 450, "L-LAN-WIRING": 15, "L-TV-POINT": 400, "L-TV-WIRING": 15, "L-CCTV-POINT": 800,
"L-BREAKER-INSTALL": 250,
"M-WIRE-THW-2.5-BRN": 12, "M-WIRE-THW-2.5-BLU": 12, "M-WIRE-THW-2.5-GRN": 12,
"M-WIRE-THW-1.5-BRN": 8, "M-WIRE-THW-1.5-BLU": 8, "M-WIRE-THW-1.5-GRN": 8,
"M-WIRE-VAF-2.5": 25, "M-CLIP-VAF": 1,
"M-CONDUIT-PVC-1/2": 35, "M-SADDLE-PVC-1/2": 1, "M-CONN-PVC-COUPLING": 5,
"M-CONDUIT-EMT-1/2": 80, "M-STRAP-EMT-1/2": 3, "M-CONN-EMT-COUPLING": 10,
"M-CONN-PVC-CONNECTOR": 5, "M-CONN-EMT-CONNECTOR": 8,
"M-OUTLET-DPLX-GND": 85, "M-PLATE-2CH": 20, "M-BOX-SURFACE-2X4": 15, "M-BOX-HANDY-2X4": 25,
"M-SWITCH-1WAY": 45, "M-PLATE-1CH": 18,
"M-LIGHT-DOWNLIGHT-E27": 120, "M-LIGHT-BULB-LED-9W": 65,
"M-GROUNDROD-2.4M": 450, "M-GROUNDCLAMP-5/8": 50, "M-WIRE-GND-10SQMM": 70, "M-LUG-10SQMM": 15, "M-GROUND-PIT": 250,
"M-WIRE-THW-4.0-BRN": 20, "M-WIRE-THW-4.0-BLU": 20, "M-WIRE-THW-4.0-GRN": 20,
"M-CU-4CH": 1200, "M-CU-6CH": 1500, "M-CU-8CH": 1800, "M-CU-10CH": 2100, "M-CU-12CH": 2400, "M-CU-LABELS": 50,
"M-CB-1P-16A": 110, "M-CB-1P-20A": 120, "M-CB-1P-32A": 150,
"M-BOX-BREAKER-SURFACE-1P": 50,
"M-AC-BRACKET": 500, "M-AC-PIPE-4M": 800, "M-AC-DUCT-2M": 120, "M-AC-DRAINPIPE-4M": 80, "M-AC-TAPE-VINYL": 50, "M-AC-PUTTY": 30, "M-AC-SCREWS-ANCHORS": 100,
"M-PUMP-BALL-VALVE": 80, "M-PUMP-CHECK-VALVE": 150, "M-PUMP-UNION": 60, "M-TAPE-SEAL": 20,
"M-FAN-HOOK-ANCHOR": 100,
"M-WH-RCBO-32A": 750, "M-WH-HOSE-FLEX": 120, "M-WH-VALVE": 90, "M-SCREWS-ANCHORS-KIT": 50,
"M-LAN-RJ45-OUTLET": 150, "M-LAN-CABLE-CAT6": 20,
"M-TV-OUTLET": 90, "M-TV-CABLE-RG6": 18,
"M-CCTV-CAMERA": 1200, "M-CCTV-CABLE-10M": 250, "M-CCTV-ADAPTER": 150, "M-CCTV-BOX-4X4": 45,
"M-TAPE-ELEC": 20,
/* ============================================================
  *** V5.0 MERGE (TRD 7.0) ***
  "เพิ่ม" priceList ใหม่สำหรับ V5.0
  ============================================================
*/
// (TRD 1.2)
"L-V5-POLE-6M": 835,
"L-V5-POLE-8M": 1110,
"L-V5-POLE-9M": 1250,
"M-V5-RACK-1SET": 150, // สมมติ
"L-V5-MAIN-WIRING": 20, // สมมติ
"M-V5-THW-10": 55, // สมมติ
"M-V5-THW-16": 85, // สมมติ
"M-V5-THW-35": 160, // สมมติ
"M-V5-THWA-25": 30, // สมมติ
"M-V5-THWA-50": 60, // สมมติ
// (TRD 2.3)
"L-V5-PVC-TRUNKING": 20,
"M-V5-PVC-TRUNKING-2040": 45,
// (TRD 3.3)
"L-V5-VCT-2.5": 9,
"M-V5-VCT-2.5": 40, // สมมติ
"L-V5-NYY-2.5": 15,
"M-V5-NYY-2.5": 60, // สมมติ
"M-V5-JUNCTION-BOX-WP": 80, // สมมติ
// (TRD 4.3)
"L-V5-EV-INSTALL-7KW": 6000, // สมมติฐานค่าแรงติดตั้งและอุปกรณ์ป้องกัน
"L-V5-EV-INSTALL-22KW": 9000, // สมมติฐานค่าแรงติดตั้งและอุปกรณ์ป้องกัน
"L-V5-EV-WIRING-7KW": 40, // สมมติฐานค่าแรงเดินสาย
"L-V5-EV-WIRING-22KW": 60, // สมมติฐานค่าแรงเดินสาย
"M-V5-RCBO-B-40A": 4500, // (Type B)
"M-V5-RCBO-B-63A-3P": 8000, // (Type B)
"M-V5-THW-10-GND": 55, // (สายดินสำหรับ EV)
"M-CONDUIT-PVC-3/4": 45,
"M-CONDUIT-PVC-1": 65,
"M-V5-TOU-FEE": 4540, // (ค่ากลางจาก 3,740-5,340)
// (TRD 5.3)
"L-V5-DEMO-LIGHT": 25,
"L-V5-DEMO-SOCKET": 25,
"L-V5-DEMO-WIRING": 200,
"L-V5-DEMO-AC": 1500,
"L-V5-DEMO-PATCH": 65,
// (TRD 6.3)
"M-V5-LED-PANEL-9W": 250,
"L-V5-T8-INSTALL": 200,
"M-V5-T8-SET": 300
/* *** END V5.0 MERGE *** */
}
};
// ===================================================================
// V5.0 DATA (Refactored)
// ===================================================================
const V5_DATASTORE = {
// (TRD 1.0)
pole_labor: { "6.0": "V5-1.1", "8.0": "V5-1.2", "9.0": "V5-1.3" },
rack_tasks: { "1": "V5-1.4", "2": "V5-1.5", "3": "V5-1.6", "4": "V5-1.7" },
main_cable_tasks: {
"thw_10": "V5-1.8", "thw_16": "V5-1.9", "thw_35": "V5-1.10",
"thwa_25": "V5-1.11", "thwa_50": "V5-1.12"
},
// (TRD 2.0)
pvc_trunking_tasks: { "socket": "V5-2.1", "light": "V5-2.2" },
// (TRD 3.0)
pump_wiring_tasks: {
"vct_clip": "V5-3.1",
"nyy_bury": "V5-3.2",
"v4_conduit": "1.4" // ใช้ตรรกะ V4.1 เดิม
},
// (TRD 4.0)
ev_charger_tasks: {
"7.4kw": { base: "V5-4.1", wiring: "V5-4.3" },
"22kw": { base: "V5-4.2", wiring: "V5-4.4" }
},
ev_misc_tasks: { "new_tou": "V5-4.5" },
// (TRD 5.0)
demolition_tasks: {
"lights": "V5-5.1",
"sockets": "V5-5.2",
"wiring": "V5-5.3",
"ac": "V5-5.4",
"patching": "V5-5.5"
},
// (TRD 6.0)
fixture_tasks: {
"led_e27": "4.1", // (V4.1 เดิม)
"led_panel": "V5-6.1",
"t8_set": "V5-6.2"
}
};
// ===================================================================
// GLOBAL DATA SETUP (V4.1)
// ===================================================================
const initialPriceList = JSON.parse(JSON.stringify(appData.priceList));
const priceList = appData.priceList;
const electricalData = appData.electrical_installation_data;
const allTasks = new Map();
const allItems = new Map();
electricalData.forEach(c => {
c.tasks.forEach(t => {
allTasks.set(t.task_id, t);
t.labor_components?.forEach(l => allItems.set(l.labor_id, { desc: `ค่าแรง: ${t.task_name}`}));
t.material_components?.forEach(m => allItems.set(m.material_id, { desc: m.spec }));
});
});

