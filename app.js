document.addEventListener("DOMContentLoaded", () => {
  const viewport = document.getElementById("viewport");
  const track = document.getElementById("slidesTrack");
  const slide1 = document.getElementById("slide1Section");
  const unified3dSection = document.getElementById("unified3dSection");
  const slide2Overlay = document.getElementById("slide2Overlay");
  const slide3Overlay = document.getElementById("slide3Overlay");
  const slideOutroOverlay = document.getElementById("slideOutroOverlay");
  const swotSection = document.getElementById("swotSection");
  const stpSection = document.getElementById("stpSection");
  const p7Section = document.getElementById("p7Section");
  const monthlySection = document.getElementById("monthlySection");
  const problemsSection = document.getElementById("problemsSection");
  const indicator = document.getElementById("slideIndicator");

  // Global Top Bar Chapter Links
  const chapterBtns = document.querySelectorAll(".chapter-link[data-chapter]");
  const jumpSlideBtns = document.querySelectorAll("[data-jump-slide]");

  // Slide 2–9 Store Walkthrough Dynamic UI Elements
  const s2StepDot = document.getElementById("s2StepDot");
  const s2Eyebrow = document.getElementById("s2Eyebrow");
  const s2Title = document.getElementById("s2Title");
  const s2Subtitle = document.getElementById("s2Subtitle");
  const s2Stat1Val = document.getElementById("s2Stat1Val");
  const s2Stat1Lbl = document.getElementById("s2Stat1Lbl");
  const s2Stat2Val = document.getElementById("s2Stat2Val");
  const s2Stat2Lbl = document.getElementById("s2Stat2Lbl");
  const s2Stat3Val = document.getElementById("s2Stat3Val");
  const s2Stat3Lbl = document.getElementById("s2Stat3Lbl");
  const s2StatsGrid = document.getElementById("s2StatsGrid");
  const s2Fact1Label = document.getElementById("s2Fact1Label");
  const s2Fact1Val = document.getElementById("s2Fact1Val");
  const s2Fact2Wrap = document.getElementById("s2Fact2Wrap");
  const s2Fact2Label = document.getElementById("s2Fact2Label");
  const s2Fact2Val = document.getElementById("s2Fact2Val");
  const s2OrbitHint = document.getElementById("s2OrbitHint");
  const stepPillBtns = document.querySelectorAll("#storeStepPills .cam-pill");

  // Slide 10–12 Competitor Walkthrough Dynamic UI Elements
  const s3StepDot = document.getElementById("s3StepDot");
  const s3Eyebrow = document.getElementById("s3Eyebrow");
  const s3Title = document.getElementById("s3Title");
  const s3Subtitle = document.getElementById("s3Subtitle");
  const s3Stat1Val = document.getElementById("s3Stat1Val");
  const s3Stat1Lbl = document.getElementById("s3Stat1Lbl");
  const s3Stat2Val = document.getElementById("s3Stat2Val");
  const s3Stat2Lbl = document.getElementById("s3Stat2Lbl");
  const s3Stat3Val = document.getElementById("s3Stat3Val");
  const s3Stat3Lbl = document.getElementById("s3Stat3Lbl");
  const s3StatsGrid = document.getElementById("s3StatsGrid");
  const s3CompList = document.getElementById("s3CompList");
  const s3Switcher = document.getElementById("s3Switcher");
  const s3Rows = [
    {
      wrap: document.getElementById("s3Row1"),
      dot: document.getElementById("s3Dot1"),
      title: document.getElementById("s3Row1Title"),
      sub: document.getElementById("s3Row1Sub"),
      badge: document.getElementById("s3Badge1")
    },
    {
      wrap: document.getElementById("s3Row2"),
      dot: document.getElementById("s3Dot2"),
      title: document.getElementById("s3Row2Title"),
      sub: document.getElementById("s3Row2Sub"),
      badge: document.getElementById("s3Badge2")
    },
    {
      wrap: document.getElementById("s3Row3"),
      dot: document.getElementById("s3Dot3"),
      title: document.getElementById("s3Row3Title"),
      sub: document.getElementById("s3Row3Sub"),
      badge: document.getElementById("s3Badge3")
    }
  ];
  const s3OrbitHint = document.getElementById("s3OrbitHint");
  const compStepBtns = document.querySelectorAll("#compStepPills .comp-pill[data-slide-idx]");

  // Slide 13–16 Single-Card Stacked SWOT UI Elements
  const swotSubHeading = document.getElementById("swotSubHeading");
  const swotTabBtns = document.querySelectorAll(".swot-tab-btn[data-slide-idx]");
  const swotCards = document.querySelectorAll(".swot-stack-card[data-swot-card]");

  // Slide 17–19 Single-Card Stacked STP UI Elements
  const stpSubHeading = document.getElementById("stpSubHeading");
  const stpTabBtns = document.querySelectorAll(".stp-tab-btn[data-slide-idx]");
  const stpCards = document.querySelectorAll(".stp-stack-card[data-stp-card]");

  // Slide 20–26 Single-Card Stacked 7P Marketing UI Elements
  const p7SubHeading = document.getElementById("p7SubHeading");
  const p7TabBtns = document.querySelectorAll(".p7-tab-btn[data-slide-idx]");
  const p7Cards = document.querySelectorAll(".p7-stack-card[data-p7-card]");

  // Slide 27–31 Single-Card Stacked Monthly Internship Work UI Elements
  const monthlySubHeading = document.getElementById("monthlySubHeading");
  const monthlyTabBtns = document.querySelectorAll(".monthly-tab-btn[data-slide-idx]");
  const monthlyCards = document.querySelectorAll(".monthly-stack-card[data-monthly-card]");

  // =========================================================================
  // SEQUENTIAL PRESENTATION DECK (26 SLIDES TOTAL)
  //   0:  Slide 1  — หน้าปกแนะนำตัว (Cover)
  //   1:  Slide 2  — ภายนอกอาคาร & บริบทด้านหน้า (exterior)
  //   2:  Slide 3  — ผังชั้น 2 ทั้งชั้น (floor2)
  //   3:  Slide 4  — ซูมโซนแผนกของสดรวม (fresh)
  //   4:  Slide 5  — แผนกเบเกอรี่ (bakery)
  //   5:  Slide 6  — แผนกผักและผลไม้ (produce)
  //   6:  Slide 7  — แผนกเนื้อสัตว์ (meat)
  //   7:  Slide 8  — แผนกปลาและซีฟู้ด (seafood)
  //   8:  Slide 9  — โซนห้องเย็นและห้องเตรียมหลังร้าน (coldroom)
  //   9:  Slide 10 — ภาพรวมแผนที่คู่แข่ง 3 ห้าง (route)
  //   10: Slide 11 — ซูม เซ็นทรัล ลาดพร้าว & Tops Food Hall (central)
  //   11: Slide 12 — ซูม บิ๊กซี เอ็กซ์ตร้า ลาดพร้าว 2 + โฮมโปร (bigc)
  //   12: Slide 13 — SWOT การ์ดใบที่ 1: S • Strengths
  //   13: Slide 14 — SWOT การ์ดใบที่ 2: W • Weaknesses
  //   14: Slide 15 — SWOT การ์ดใบที่ 3: O • Opportunities
  //   15: Slide 16 — SWOT การ์ดใบที่ 4: T • Threats
  //   16: Slide 17 — STP การ์ดใบที่ 1: S • Segmentation
  //   17: Slide 18 — STP การ์ดใบที่ 2: T • Targeting
  //   18: Slide 19 — STP การ์ดใบที่ 3: P • Positioning
  //   19: Slide 20 — 7P การ์ดใบที่ 1: Product
  //   20: Slide 21 — 7P การ์ดใบที่ 2: Price
  //   21: Slide 22 — 7P การ์ดใบที่ 3: Place
  //   22: Slide 23 — 7P การ์ดใบที่ 4: Promotion
  //   23: Slide 24 — 7P การ์ดใบที่ 5: People
  //   24: Slide 25 — 7P การ์ดใบที่ 6: Process
  //   25: Slide 26 — 7P การ์ดใบที่ 7: Physical Evidence
  // =========================================================================
  const STORE_SLIDE_STEPS = {
    1: {
      mode: "exterior",
      dotColor: "#00a69c",
      eyebrow: "02 • EXTERIOR & SURROUNDINGS",
      titleHtml: "Lotus’s Ladprao",
      subtitle: "ภาพรวมอาคารโลตัส สาขาลาดพร้าว & บริบทพื้นที่ด้านหน้า",
      stats: [
        { valHtml: "120<small>m</small>", lbl: "ความยาวอาคาร" },
        { valHtml: "70<small>m</small>", lbl: "หน้ากว้างติดถนน" },
        { valHtml: "3<small>ชั้น</small>", lbl: "ความสูงตัวอาคาร" }
      ],
      fact1Label: "ด้านหน้ามีอะไร & ติดกับอะไร (ทิศตะวันตก)",
      fact1Val:
        "ติด ถ.พหลโยธิน และแนวรถไฟฟ้า BTS สายสีเขียว • โซนร้านเช่าหน้าอาคาร (CQK Hot Pot, Watsons, Fuji, MR.D.I.Y. ชั้น 3)",
      fact2Label: "พื้นที่รอบข้างสาขา (ซ้าย • ขวา • ด้านหลัง)",
      fact2Val:
        "• ด้านซ้าย: คอนโด ไลฟ์ ลาดพร้าว (Life Ladprao)\n• ด้านขวา: คอนโด LIFE พหลฯ - ลาดพร้าว (LIFE Phahon - Ladprao)\n• ด้านหลัง: เดอะ ไลน์ พหลโยธิน พาร์ค และทางออกด้านหลังติดชุมชน",
      isPlaceholder: false,
      hint: "🖱️ ลากเมาส์หมุนดูรอบอาคาร • คลิกซีกขวาเพื่อเปิดดูชั้น 2 ทั้งชั้น"
    },
    2: {
      mode: "floor2",
      dotColor: "#0ea5e9",
      eyebrow: "03 • FLOOR 2 FULL LAYOUT",
      titleHtml: "Floor 2 Overview",
      subtitle:
        "พื้นที่ขายหลักของโลตัสตั้งอยู่บนชั้น 2 ครอบคลุมสัดส่วนประมาณ 2 ใน 3 ของชั้นทั้งหมด (และมีแผนขยายเป็น 3 ใน 4 ในอนาคต)",
      hideStats: true,
      stats: [],
      fact1Label: "สัดส่วนพื้นที่และแผนการขยายตัวบนชั้น 2",
      fact1Val:
        "• ปัจจุบันพื้นที่ไฮเปอร์มาร์เก็ตโลตัสครอบคลุม 2 ใน 3 ของชั้น 2 โดยแบ่งพื้นที่ร่วมกับโซนร้านเช่าพลาซ่าด้านหน้า\n• ในอนาคตหลังการปรับปรุงสาขา จะขยายพื้นที่เป็น 3 ใน 4 ของชั้น เพื่อเพิ่มความหลากหลายของสินค้าและรองรับลูกค้าได้ดียิ่งขึ้น",
      fact2Label: "การจัดแบ่งโซนหลักภายในชั้น 2",
      fact2Val:
        "• โซนหน้าห้าง (พลาซ่า): บันไดเลื่อนและพื้นที่ร้านเช่าบริการต่าง ๆ\n• โซนกลาง (พื้นที่ขายหลัก): แผนกอาหารสด (เบเกอรี่ ผักผลไม้ เนื้อและซีฟู้ด) สินค้าอุปโภคบริโภค และแนวแคชเชียร์\n• โซนหลังร้าน (Backroom): จุดรับสินค้า ห้องเตรียมอาหารสด และห้องเย็นควบคุมอุณหภูมิ",
      isPlaceholder: false,
      hint: "🖱️ คลิกซีกขวาเพื่อดูรายละเอียดโซนแผนกของสดรวม"
    },
    3: {
      mode: "fresh",
      dotColor: "#76bc21",
      eyebrow: "04 • FRESH FOOD HALL",
      titleHtml: "Fresh Food Zone",
      subtitle: "ภาพรวมโซนแผนกอาหารสด (เบเกอรี่ • ผักผลไม้ • เนื้อสัตว์ • ซีฟู้ด)",
      stats: [
        { valHtml: "4<small>โซนย่อย</small>", lbl: "เบเกอรี่ • ผัก • เนื้อ • ซีฟู้ด" },
        { valHtml: "9<small>แท่นวาง</small>", lbl: "ผัก 6 ช่อง + เนื้อ 3 ช่อง" },
        { valHtml: "BOH<small>เชื่อม</small>", lbl: "ติดห้องเตรียม & ห้องเย็น" }
      ],
      fact1Label: "ผังความเชื่อมโยงแผนกอาหารสด",
      fact1Val:
        "เรียงต่อเนื่องจากซ้ายไปขวา: แถบยาวเบเกอรี่ → แท่นวางผักผลไม้ 6 ช่อง → แท่นเนื้อสัตว์ 3 ช่อง → เคาน์เตอร์สี่เหลี่ยมปลาและซีฟู้ด ช่วยให้ลูกค้าเดินเลือกซื้อของสดครบทุกหมวดในเส้นทางเดียว",
      fact2Label: "ลักษณะเด่นของโซนอาหารสด",
      fact2Val:
        "• ออกแบบพื้นที่เปิดโล่งพร้อมไฟส่องสว่างเน้นสีสันความสดของวัตถุดิบ\n• เชื่อมต่อโดยตรงกับห้องเตรียมสินค้าและห้องเย็นด้านหลัง (Back of House) เพื่อความรวดเร็วในการเติมสินค้าและรักษาอุณหภูมิความสด",
      isPlaceholder: false,
      hint: "🖱️ คลิกซีกขวาเพื่อดูรายละเอียดแผนกเบเกอรี่"
    },
    4: {
      mode: "bakery",
      dotColor: "#d4a857",
      eyebrow: "05 • BAKERY DEPARTMENT",
      titleHtml: "Bakery Zone",
      subtitle: "แผนกเบเกอรี่ — เคาน์เตอร์โชว์ขนมอบสดด้านซ้ายของโซนอาหารสด",
      stats: [
        { valHtml: "1<small>แนวยาว</small>", lbl: "เคาน์เตอร์เบเกอรี่หน้าโซน" },
        { valHtml: "3<small>เตาอบ</small>", lbl: "เชื่อมห้อง Bakery Prep" },
        { valHtml: "2<small>กะงาน</small>", lbl: "กะเช้า 05:00 & กะบ่าย" }
      ],
      fact1Label: "ตำแหน่งและลักษณะพื้นที่แผนกเบเกอรี่",
      fact1Val:
        "ตั้งอยู่ฝั่งซ้ายสุดของโซนอาหารสด ทอดตัวยาวรับลูกค้าจากฝั่งพลาซ่า โดดเด่นด้วยตู้กระจกใสโชว์ขนมอบสดใหม่และกลิ่นหอมดึงดูดลูกค้าตั้งแต่ทางเข้า พร้อมห้องเตรียมแป้งและเตาอบด้านหลัง",
      fact2Label: "ลักษณะสินค้าและการจัดวางในแผนก",
      fact2Val:
        "• แบ่งจัดวางเป็นกลุ่มขนมปังอบสด พัฟ/พาย ครัวซองต์ และเบเกอรี่แพ็กพร้อมทาน พร้อมป้ายโปรโมชั่นชัดเจน (เช่น ซื้อ 3 ฟรี 1)\n• เน้นการจัดเรียงให้เต็มตู้ช่วงเช้า ตรวจคัดวันหมดอายุอย่างเคร่งครัด และจัดบรรจุทำ RTC ช่วงเย็นตามรอบเวลา",
      isPlaceholder: false,
      hint: "🖱️ คลิกซีกขวาเพื่อไปต่อที่แผนกผักและผลไม้"
    },
    5: {
      mode: "produce",
      dotColor: "#16a34a",
      eyebrow: "06 • PRODUCE DEPARTMENT",
      titleHtml: "Produce Zone",
      subtitle: "แผนกผักและผลไม้ — แท่นวางสินค้า 6 ช่องขนานแนวเบเกอรี่",
      stats: [
        { valHtml: "6<small>ช่อง</small>", lbl: "แท่นวางผักและผลไม้สด" },
        { valHtml: "2×3<small>แถว</small>", lbl: "ขนานกับแนวเบเกอรี่" },
        { valHtml: "ตู้แช่<small>สลัด</small>", lbl: "ตู้เย็นแนวผนังด้านหลัง" }
      ],
      fact1Label: "ตำแหน่งและลักษณะพื้นที่แผนกผักและผลไม้",
      fact1Val:
        "จัดเรียงแท่นวางสินค้าด้านยาวขนานกับแนวเบเกอรี่จำนวน 6 ช่อง มีทางเดินกว้างรองรับรถเข็น พร้อมจุดชั่งน้ำหนักบริการลูกค้า และแนวตู้แช่เย็นด้านหลังสำหรับผักสลัด เห็ด และผักแพ็กพร้อมปรุง",
      fact2Label: "ลักษณะการจัดเรียงและการดูแลความสด",
      fact2Val:
        "• แยกหมวดหมู่ชัดเจนระหว่างผักใบ ผักหัว (แครอท หัวไชเท้า) พริก–มะเขือเทศ–มะนาว และผลไม้ตามฤดูกาล พร้อมป้ายราคาอ่านง่าย\n• เติมสินค้าจากห้องเย็น Produce Cooler ตามหลัก FIFO คัดแยกสินค้าช้ำหรือใกล้หมดอายุและทำ RTC เพื่อลดความสูญเสีย",
      isPlaceholder: false,
      hint: "🖱️ คลิกซีกขวาเพื่อไปต่อที่แผนกเนื้อสัตว์"
    },
    6: {
      mode: "meat",
      dotColor: "#c96b78",
      eyebrow: "07 • MEAT DEPARTMENT",
      titleHtml: "Meat Zone",
      subtitle: "แผนกเนื้อสัตว์ — แท่นแช่เนื้อ 3 ช่องติดฝั่งเคาน์เตอร์ซีฟู้ด",
      stats: [
        { valHtml: "3<small>ช่อง</small>", lbl: "แท่นแช่เนื้อสัตว์" },
        { valHtml: "0–4<small>°C</small>", lbl: "ควบคุมอุณหภูมิความสด" },
        { valHtml: "ค้าปลีก<small>& ส่ง</small>", lbl: "รองรับทั้งปลีกและ 5 กก.+" }
      ],
      fact1Label: "ตำแหน่งและลักษณะพื้นที่แผนกเนื้อสัตว์",
      fact1Val:
        "ตั้งอยู่ 3 ช่องขวาสุดของกลุ่มแท่นวาง 9 ช่อง ติดกับโซนซีฟู้ดและเชื่อมกับแนวตู้แช่เนื้อสัตว์และห้องตัดแต่ง (Meat Prep) ด้านหลัง ช่วยให้ลำเลียงสินค้าเติมหน้าร้านได้สะดวกและต่อเนื่อง",
      fact2Label: "ลักษณะการจัดวางและมาตรฐานความสด",
      fact2Val:
        "• จัดเรียงชิ้นส่วนเนื้อหมูและเนื้อไก่ (น่อง ปีก อก สะโพก) เป็นแถวเรียบร้อยบนตู้แช่ควบคุมอุณหภูมิ 0–4°C พร้อมป้ายราคาปลีก–ขายส่งชัดเจน\n• ควบคุมสินค้า Red Zone และวันหมดอายุอย่างเข้มงวด พร้อมจัดเก็บเนื้อสัตว์ที่ผ่านเกณฑ์กลับเข้าห้องเย็นหลังปิดแผนกเวลา 21.00 น.",
      isPlaceholder: false,
      hint: "🖱️ คลิกซีกขวาเพื่อไปต่อที่แผนกปลาและซีฟู้ด"
    },
    7: {
      mode: "seafood",
      dotColor: "#0284c7",
      eyebrow: "08 • SEAFOOD DEPARTMENT",
      titleHtml: "Seafood Zone",
      subtitle: "แผนกปลาและซีฟู้ด — ชุดเคาน์เตอร์สี่เหลี่ยมต่อกันและตู้แช่ด้านข้าง",
      stats: [
        { valHtml: "3<small>ชุด</small>", lbl: "เคาน์เตอร์สี่เหลี่ยมต่อกัน" },
        { valHtml: "น้ำแข็ง<small>สด</small>", lbl: "รักษาอุณหภูมิอาหารทะเล" },
        { valHtml: "บริการ<small>ฟรี</small>", lbl: "ขอดเกล็ด • แล่ • ทอด/นึ่ง/ย่าง" }
      ],
      fact1Label: "ตำแหน่งและลักษณะพื้นที่แผนกปลาและซีฟู้ด",
      fact1Val:
        "ชุดเคาน์เตอร์สี่เหลี่ยมต่อกันสำหรับจัดเรียงปลาและอาหารทะเลสดบนเตียงน้ำแข็งเกล็ด ขนาบด้วยตู้แช่ด้านขวาและโซนเตรียมปลาพร้อมบริการปรุงสุก (ทอด นึ่ง ย่าง ฟรี) ด้านหลัง",
      fact2Label: "ลักษณะการดูแลความสดและการบริการ",
      fact2Val:
        "• เปลี่ยนและเติมน้ำแข็งใหม่อย่างสม่ำเสมอเพื่อคงความสดของปลา กุ้ง และอาหารทะเลตลอดวัน\n• มีพนักงานบริการเตรียมปลาในรูปแบบต่าง ๆ ตามความต้องการลูกค้า พร้อมล้างทำความสะอาดเคาน์เตอร์และพื้นหลังปิดแผนกทุกวัน",
      isPlaceholder: false,
      hint: "🖱️ คลิกซีกขวาเพื่อไปต่อที่โซนห้องเย็นหลังร้าน"
    },
    8: {
      mode: "coldroom",
      dotColor: "#0891b2",
      eyebrow: "09 • COLD ROOMS & BACK OF HOUSE",
      titleHtml: "Cold Chain &amp; Prep",
      subtitle: "โซนห้องเย็นและห้องเตรียมสินค้าหลังร้าน (ทิศใต้ตามแปลนจริง)",
      stats: [
        { valHtml: "4<small>ห้องเย็น</small>", lbl: "Meat • Freezer • ผัก • ซีฟู้ด" },
        { valHtml: "3<small>ห้องเตรียม</small>", lbl: "เบเกอรี่ • เนื้อ • ซีฟู้ด" },
        { valHtml: "-18–8<small>°C</small>", lbl: "ช่วงควบคุมอุณหภูมิ" }
      ],
      fact1Label: "ผังห้องเย็นและห้องปฏิบัติงานหลังร้าน",
      fact1Val:
        "ประกอบด้วย Bakery Prep, Meat Prep, ห้องเย็นเรียงติดกัน (Meat Cooler, Meat Freezer, Produce Cooler), Seafood Service & Cooler และทางเดินหนีไฟแยกเป็นสัดส่วนชัดเจน",
      fact2Label: "ลักษณะการทำงานและมาตรฐาน Cold Chain",
      fact2Val:
        "• แยกห้องเย็นตามประเภทสินค้าและช่วงอุณหภูมิ เพื่อป้องกันการปนเปื้อนข้าม (Cross-contamination)\n• จัดเรียงสต็อกตามลำดับวันหมดอายุ (FIFO/FEFO) ตั้งแต่ขั้นตอนรับสินค้าตอนเช้า ทำให้เบิกเติมหน้าร้านได้รวดเร็วและแม่นยำ",
      isPlaceholder: false,
      hint: "🖱️ คลิกซีกขวาเพื่อไปต่อที่ภาพรวมคู่แข่งรอบสาขา (หน้า 10)"
    }
  };

  const COMPETITOR_SLIDE_STEPS = {
    9: {
      mode: "route",
      dotColor: "#00a69c",
      eyebrow: "10 • COMPETITOR OVERVIEW",
      titleHtml: "Competitor Overview",
      subtitle:
        "ภาพรวมคู่แข่งหลักรอบสาขา ได้แก่ เซ็นทรัล ลาดพร้าว (Tops Food Hall) ฝั่งตรงข้าม ถ.พหลโยธิน และ บิ๊กซี เอ็กซ์ตร้า ลาดพร้าว 2 (+ HomePro) บน ถ.ลาดพร้าว",
      hideStats: true,
      hidePills: true,
      rows: [
        {
          cls: "comp-row comp-self",
          dot: "#00a69c",
          title: "โลตัส ลาดพร้าว (สาขาของเรา)",
          sub: "ติด ถ.พหลโยธิน และ BTS ห้าแยกลาดพร้าว เดินทางสะดวก รองรับกลุ่มคนทำงาน ครอบครัว และผู้พักอาศัยรอบพื้นที่",
          badge: "สาขาของเรา",
          badgeSelf: true
        },
        {
          cls: "comp-row",
          dot: "#fbb016",
          title: "เซ็นทรัล ลาดพร้าว + Tops Food Hall",
          sub: "เยื้องฝั่งตรงข้าม ถ.พหลโยธิน — คู่แข่งกลุ่มพรีเมียมและซูเปอร์มาร์เก็ตอาหารสดคัดเกรด",
          badge: "~220 ม.",
          badgeSelf: false
        },
        {
          cls: "comp-row",
          dot: "#c96b78",
          title: "บิ๊กซี เอ็กซ์ตร้า ลาดพร้าว 2 + โฮมโปร",
          sub: "เส้น ถ.ลาดพร้าว — คู่แข่งไฮเปอร์มาร์เก็ตระดับเดียวกัน เน้นอาหารสดคุ้มค่าและสินค้าตกแต่งบ้าน",
          badge: "1.59 กม.",
          badgeSelf: false
        }
      ],
      hint: "🖱️ คลิกซีกขวาเพื่อวิเคราะห์เจาะจง เซ็นทรัล ลาดพร้าว & Tops (หน้า 11)"
    },
    10: {
      mode: "central",
      dotColor: "#d4a857",
      eyebrow: "11 • COMPETITOR 01 — CENTRAL LADPRAO & TOPS",
      titleHtml: "Central &amp; Tops Hall",
      subtitle:
        "วิเคราะห์คู่แข่งแบบเจาะจง — ศูนย์การค้าใหญ่ระยะประชิด (~220 ม.) ที่มี Tops Food Hall แข่งขันด้านอาหารสดโดยตรง",
      hideStats: true,
      hidePills: true,
      rows: [
        {
          cls: "comp-row",
          dot: "#d4a857",
          title: "จุดแข็งของ Central & Tops Food Hall",
          sub: "ทราฟฟิกหนาแน่นเชื่อม BTS/MRT • Tops เด่นด้านอาหารสดคัดเกรด สินค้านำเข้า และเบเกอรี่พรีเมียม (The Baker)",
          badge: "คู่แข่งพรีเมียม",
          badgeSelf: false
        },
        {
          cls: "comp-row comp-self",
          dot: "#00a69c",
          title: "จุดที่ Lotus’s ลาดพร้าว ได้เปรียบ",
          sub: "ราคาเข้าถึงง่ายและคุ้มค่ากว่า • ตอบโจทย์การซื้อของสดและของใช้ประจำวันครบจบในที่เดียวของครอบครัวและคนทำงาน",
          badge: "คุ้มค่ากว่า",
          badgeSelf: true
        },
        {
          cls: "comp-row comp-highlight",
          dot: "#76bc21",
          title: "แนวทางรับมือ (แผนกอาหารสด)",
          sub: "รักษามาตรฐานความสด-สะอาด จัดโปรโมชั่นคุ้มค่า และเพิ่มความรวดเร็วในการให้บริการลูกค้าหน้าร้าน",
          badge: "กลยุทธ์สาขา",
          badgeSelf: false
        }
      ],
      hint: "🖱️ คลิกซีกขวาเพื่อวิเคราะห์เจาะจง Big C Extra ลาดพร้าว 2 (หน้า 12)"
    },
    11: {
      mode: "bigc",
      dotColor: "#c96b78",
      eyebrow: "12 • COMPETITOR 02 — BIG C EXTRA LADPRAO 2",
      titleHtml: "Big C Extra Ladprao 2",
      subtitle:
        "วิเคราะห์คู่แข่งแบบเจาะจง — ไฮเปอร์มาร์เก็ตระดับเดียวกันบน ถ.ลาดพร้าว (1.59 กม.) ที่แข่งขันด้านราคาและอาหารสดโดยตรง",
      hideStats: true,
      hidePills: true,
      rows: [
        {
          cls: "comp-row",
          dot: "#c96b78",
          title: "จุดแข็งของ Big C Extra ลาดพร้าว 2",
          sub: "มีข้อได้เปรียบด้านพื้นที่แนวราบขนาดใหญ่ ความครบครันของสินค้าตกแต่งและซ่อมแซมบ้านจากโฮมโปร รวมถึงลานจอดรถในร่มที่รองรับกลุ่มครอบครัวที่ขับรถยนต์ส่วนตัวมาซื้อสินค้าปริมาณมาก (Stock-up Shopping)",
          badge: "Stock-up",
          badgeSelf: false
        },
        {
          cls: "comp-row comp-self",
          dot: "#00a69c",
          title: "จุดที่ Lotus’s ลาดพร้าว ได้เปรียบ",
          sub: "ทำเลติดห้าแยกลาดพร้าวและ BTS เดินทางสะดวกกว่า • มีฐานลูกค้าคนทำงานและคอนโดรอบ ถ.พหลโยธินหนาแน่น",
          badge: "ทำเลได้เปรียบ",
          badgeSelf: true
        },
        {
          cls: "comp-row comp-highlight",
          dot: "#76bc21",
          title: "แนวทางรับมือ (แผนกอาหารสด)",
          sub: "เน้นความสดใหม่ เติมสินค้าสม่ำเสมอ จัดโปรโมชั่นร่วมสมาชิก My Lotus’s และควบคุมคุณภาพตามรอบเวลา",
          badge: "กลยุทธ์สาขา",
          badgeSelf: false
        }
      ],
      hint: "🖱️ คลิกซีกขวาเพื่อไปสู่หน้า SWOT Analysis การ์ดที่ 1 (หน้า 13)"
    }
  };

  const SWOT_CARD_SUBTITLES = [
    "การ์ดที่ 1 / 4 — วิเคราะห์จุดแข็งภายในสาขา (Strengths)",
    "การ์ดที่ 2 / 4 — วิเคราะห์จุดอ่อนและข้อจำกัดภายใน (Weaknesses)",
    "การ์ดที่ 3 / 4 — วิเคราะห์โอกาสทางธุรกิจจากภายนอก (Opportunities)",
    "การ์ดที่ 4 / 4 — วิเคราะห์อุปสรรคและภาวะการแข่งขัน (Threats)"
  ];

  const STP_CARD_SUBTITLES = [
    "การ์ดที่ 1 / 3 — การแบ่งส่วนตลาดออกเป็น 4 กลุ่มหลัก (Segmentation)",
    "การ์ดที่ 2 / 3 — การเลือกกลุ่มเป้าหมายหลักและกลุ่มเป้าหมายรอง (Targeting)",
    "การ์ดที่ 3 / 3 — การวางตำแหน่งทางการตลาดและกราฟเปรียบเทียบ (Positioning)"
  ];

  const P7_CARD_SUBTITLES = [
    "การ์ดที่ 1 / 7 — กลยุทธ์ด้านผลิตภัณฑ์และความครบครันของสินค้า (Product)",
    "การ์ดที่ 2 / 7 — กลยุทธ์ด้านราคาและการแข่งขันในพื้นที่ (Price)",
    "การ์ดที่ 3 / 7 — ช่องทางการจัดจำหน่ายและทำเลที่ตั้งสาขา (Place)",
    "การ์ดที่ 4 / 7 — กลยุทธ์การส่งเสริมการตลาดและดึง Traffic (Promotion)",
    "การ์ดที่ 5 / 7 — โครงสร้างบุคลากรและทีมงานสาขาลาดพร้าว (People)",
    "การ์ดที่ 6 / 7 — กระบวนการดูแลคุณภาพของสด การชำระเงิน และจัดส่ง (Process)",
    "การ์ดที่ 7 / 7 — ลักษณะทางกายภาพ สิ่งอำนวยความสะดวก และพื้นที่รีโนเวท (Physical Evidence)"
  ];

  const MONTHLY_CARD_SUBTITLES = [
    "เดือนที่ 1 / แผนกผัก — กะเช้า 07.00 น. รับสินค้าและจัดเก็บ",
    "เดือนที่ 1 / งานหน้าร้าน — แผนกผัก กะเช้า บริการลูกค้าและควบคุมคุณภาพ",
    "เดือนที่ 2 / Meat & Seafood — กะบ่าย 13.00 น. บริหารสินค้าและสต็อก",
    "เดือนที่ 2 / การปิดแผนก — Meat & Seafood 21.00 น. ดูแลหน้าร้านและปิดงาน",
    "เดือนที่ 3 / Bakery — ครึ่งเดือนแรกกะเช้า 05.00 น. • ครึ่งเดือนหลังกะบ่าย"
  ];

  let currentIndex = 0;
  const totalSlides = 33;

  // Initialize Unified 1:1 3D World shared across Slides 2–12!
  const world3D =
    typeof window.initUnifiedWorld3D === "function" ? window.initUnifiedWorld3D() : null;

  function applySwotStepUI(swotIdx) {
    const safeIdx = Math.max(0, Math.min(3, swotIdx));
    if (swotSubHeading) {
      swotSubHeading.textContent = SWOT_CARD_SUBTITLES[safeIdx];
    }

    swotCards.forEach((card) => {
      const cardNum = Number(card.dataset.swotCard);
      const stackPos = (cardNum - safeIdx + 4) % 4;
      card.setAttribute("data-stack-pos", String(stackPos));
    });

    swotTabBtns.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.slideIdx) === 12 + safeIdx);
    });
  }

  function applyStpStepUI(stpIdx) {
    const safeIdx = Math.max(0, Math.min(2, stpIdx));
    if (stpSubHeading) {
      stpSubHeading.textContent = STP_CARD_SUBTITLES[safeIdx];
    }

    stpCards.forEach((card) => {
      const cardNum = Number(card.dataset.stpCard);
      const stackPos = (cardNum - safeIdx + 3) % 3;
      card.setAttribute("data-stack-pos", String(stackPos));
    });

    stpTabBtns.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.slideIdx) === 16 + safeIdx);
    });
  }

  function applyP7StepUI(p7Idx) {
    const safeIdx = Math.max(0, Math.min(6, p7Idx));
    if (p7SubHeading) {
      p7SubHeading.textContent = P7_CARD_SUBTITLES[safeIdx];
    }

    p7Cards.forEach((card) => {
      const cardNum = Number(card.dataset.p7Card);
      const stackPos = (cardNum - safeIdx + 7) % 7;
      card.setAttribute("data-stack-pos", String(stackPos));
    });

    p7TabBtns.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.slideIdx) === 19 + safeIdx);
    });
  }

  function applyMonthlyStepUI(mIdx) {
    const safeIdx = Math.max(0, Math.min(4, mIdx));
    if (monthlySubHeading) {
      monthlySubHeading.textContent = MONTHLY_CARD_SUBTITLES[safeIdx];
    }

    monthlyCards.forEach((card) => {
      const cardNum = Number(card.dataset.monthlyCard);
      const stackPos = (cardNum - safeIdx + 5) % 5;
      card.setAttribute("data-stack-pos", String(stackPos));
    });

    monthlyTabBtns.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.slideIdx) === 26 + safeIdx);
    });
  }

  // Initialize SWOT, STP, 7P & Monthly stack positions immediately
  applySwotStepUI(0);
  applyStpStepUI(0);
  applyP7StepUI(0);
  applyMonthlyStepUI(0);

  // Replay Slide 1 entrance animation cleanly on initial load
  slide1.classList.remove("is-active");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      slide1.classList.add("is-active");
    });
  });

  function applyStoreStepUI(stepIdx) {
    const cfg = STORE_SLIDE_STEPS[stepIdx];
    if (!cfg) return;

    if (s2StepDot) {
      s2StepDot.style.background = cfg.dotColor;
    }
    if (s2Eyebrow) s2Eyebrow.textContent = cfg.eyebrow;
    if (s2Title) s2Title.innerHTML = cfg.titleHtml;
    if (s2Subtitle) s2Subtitle.textContent = cfg.subtitle;

    if (s2StatsGrid) {
      s2StatsGrid.style.display = cfg.hideStats ? "none" : "";
    }
    if (!cfg.hideStats && cfg.stats && cfg.stats.length >= 3) {
      if (s2Stat1Val) s2Stat1Val.innerHTML = cfg.stats[0].valHtml;
      if (s2Stat1Lbl) s2Stat1Lbl.textContent = cfg.stats[0].lbl;
      if (s2Stat2Val) s2Stat2Val.innerHTML = cfg.stats[1].valHtml;
      if (s2Stat2Lbl) s2Stat2Lbl.textContent = cfg.stats[1].lbl;
      if (s2Stat3Val) s2Stat3Val.innerHTML = cfg.stats[2].valHtml;
      if (s2Stat3Lbl) s2Stat3Lbl.textContent = cfg.stats[2].lbl;
    }

    if (s2Fact1Label) s2Fact1Label.textContent = cfg.fact1Label;
    if (s2Fact1Val) s2Fact1Val.textContent = cfg.fact1Val;
    if (s2Fact2Label) s2Fact2Label.textContent = cfg.fact2Label;
    if (s2Fact2Val) s2Fact2Val.textContent = cfg.fact2Val;
    if (s2Fact2Wrap) s2Fact2Wrap.classList.toggle("is-placeholder", Boolean(cfg.isPlaceholder));
    if (s2OrbitHint) s2OrbitHint.textContent = cfg.hint;

    stepPillBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.slideIdx) === stepIdx);
    });
  }

  function applyCompetitorStepUI(stepIdx) {
    const cfg = COMPETITOR_SLIDE_STEPS[stepIdx];
    if (!cfg) return;

    if (s3StepDot) {
      s3StepDot.style.background = cfg.dotColor;
    }
    if (s3Eyebrow) s3Eyebrow.textContent = cfg.eyebrow;
    if (s3Title) s3Title.innerHTML = cfg.titleHtml;
    if (s3Subtitle) {
      s3Subtitle.textContent = cfg.subtitle;
      s3Subtitle.classList.toggle("is-featured", Boolean(cfg.featuredSubtitle));
      if (s3Subtitle.parentElement) {
        s3Subtitle.parentElement.classList.toggle("is-minimal", Boolean(cfg.featuredSubtitle));
      }
    }

    if (s3StatsGrid) {
      s3StatsGrid.style.display = cfg.hideStats ? "none" : "";
    }
    if (!cfg.hideStats && cfg.stats && cfg.stats.length >= 3) {
      if (s3Stat1Val) s3Stat1Val.innerHTML = cfg.stats[0].valHtml;
      if (s3Stat1Lbl) s3Stat1Lbl.textContent = cfg.stats[0].lbl;
      if (s3Stat2Val) s3Stat2Val.innerHTML = cfg.stats[1].valHtml;
      if (s3Stat2Lbl) s3Stat2Lbl.textContent = cfg.stats[1].lbl;
      if (s3Stat3Val) s3Stat3Val.innerHTML = cfg.stats[2].valHtml;
      if (s3Stat3Lbl) s3Stat3Lbl.textContent = cfg.stats[2].lbl;
    }

    if (s3CompList) {
      s3CompList.style.display = cfg.rows && cfg.rows.length > 0 ? "" : "none";
    }
    if (s3Switcher) {
      s3Switcher.style.display = cfg.hidePills ? "none" : "";
    }

    s3Rows.forEach((ui, i) => {
      if (!ui || !ui.wrap) return;
      const r = cfg.rows[i];
      if (!r) {
        ui.wrap.style.display = "none";
        return;
      }
      ui.wrap.style.display = "";
      ui.wrap.className = r.cls;
      if (ui.dot) ui.dot.style.background = r.dot;
      if (ui.title) ui.title.textContent = r.title;
      if (ui.sub) ui.sub.textContent = r.sub;
      if (ui.badge) {
        ui.badge.style.display = r.badge ? "" : "none";
        ui.badge.textContent = r.badge || "";
        ui.badge.className = r.badgeSelf ? "comp-dist dist-self" : "comp-dist";
      }
    });

    if (s3OrbitHint) s3OrbitHint.textContent = cfg.hint;

    compStepBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.slideIdx) === stepIdx);
    });
  }

  function updateGlobalTopbar(idx) {
    const activeChapter =
      idx === 0
        ? "cover"
        : idx <= 8
          ? "store"
          : idx <= 11
            ? "competitor"
            : idx <= 15
              ? "swot"
              : idx <= 18
                ? "stp"
                : idx <= 25
                  ? "7p"
                  : idx <= 30
                    ? "monthly"
                    : "problems";
    chapterBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.chapter === activeChapter);
    });
  }

  function goToSlide(index) {
    const wrapped = ((index % totalSlides) + totalSlides) % totalSlides;
    if (wrapped === currentIndex) {
      return;
    }
    currentIndex = wrapped;

    // Pane 0 = Slide 1 (0%)
    // Pane 1 = Unified 3D Stage (-100% for Slides 2..12 & Slide 33 Outro!)
    // Pane 2 = SWOT Stack (-200% for Slides 13..16)
    // Pane 3 = STP Stack (-300% for Slides 17..19)
    // Pane 4 = 7P Stack (-400% for Slides 20..26)
    // Pane 5 = Monthly Work Stack (-500% for Slides 27..31)
    // Pane 6 = Problems & Solutions (-600% for Slide 32)
    const isOutroSlide = currentIndex === 32;
    const trackPane =
      currentIndex === 0
        ? 0
        : (currentIndex >= 1 && currentIndex <= 11) || isOutroSlide
          ? 1
          : currentIndex <= 15
            ? 2
            : currentIndex <= 18
              ? 3
              : currentIndex <= 25
                ? 4
                : currentIndex <= 30
                  ? 5
                  : 6;
    track.style.transform = `translateX(-${trackPane * 100}%)`;
    indicator.textContent = `${currentIndex + 1} / ${totalSlides}`;
    document.body.classList.toggle("is-cover-slide", currentIndex === 0 || isOutroSlide);
    document.body.classList.toggle("is-outro-slide", isOutroSlide);
    updateGlobalTopbar(currentIndex);

    const isStoreWalkthrough = currentIndex >= 1 && currentIndex <= 8;
    const isCompetitorWalkthrough = currentIndex >= 9 && currentIndex <= 11;
    const isSwotWalkthrough = currentIndex >= 12 && currentIndex <= 15;
    const isStpWalkthrough = currentIndex >= 16 && currentIndex <= 18;
    const isP7Walkthrough = currentIndex >= 19 && currentIndex <= 25;
    const isMonthlyWalkthrough = currentIndex >= 26 && currentIndex <= 30;
    const isProblemsSlide = currentIndex === 31;

    slide1.classList.toggle("is-active", currentIndex === 0);
    unified3dSection.classList.toggle(
      "is-active",
      (currentIndex >= 1 && currentIndex <= 11) || isOutroSlide
    );
    slide2Overlay.classList.toggle("is-active", isStoreWalkthrough);
    slide3Overlay.classList.toggle("is-active", isCompetitorWalkthrough);
    if (slideOutroOverlay) {
      slideOutroOverlay.classList.toggle("is-active", isOutroSlide);
    }
    if (swotSection) {
      swotSection.classList.toggle("is-active", isSwotWalkthrough);
    }
    if (stpSection) {
      stpSection.classList.toggle("is-active", isStpWalkthrough);
    }
    if (p7Section) {
      p7Section.classList.toggle("is-active", isP7Walkthrough);
    }
    if (monthlySection) {
      monthlySection.classList.toggle("is-active", isMonthlyWalkthrough);
    }
    if (problemsSection) {
      problemsSection.classList.toggle("is-active", isProblemsSlide);
    }

    if (isSwotWalkthrough) {
      applySwotStepUI(currentIndex - 12);
    }

    if (isStpWalkthrough) {
      applyStpStepUI(currentIndex - 16);
    }

    if (isP7Walkthrough) {
      applyP7StepUI(currentIndex - 19);
    }

    if (isMonthlyWalkthrough) {
      applyMonthlyStepUI(currentIndex - 26);
    }

    if (world3D) {
      requestAnimationFrame(() => world3D.resize());
      if (isStoreWalkthrough) {
        const stepCfg = STORE_SLIDE_STEPS[currentIndex];
        applyStoreStepUI(currentIndex);
        world3D.enterSlide2(stepCfg.mode);
      } else if (isCompetitorWalkthrough) {
        const compCfg = COMPETITOR_SLIDE_STEPS[currentIndex];
        applyCompetitorStepUI(currentIndex);
        world3D.enterSlide3(compCfg.mode);
      } else if (isOutroSlide) {
        world3D.enterOutro();
      }
    }
  }

  window.goToPresentationSlide = goToSlide;

  jumpSlideBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const idx = Number(btn.dataset.jumpSlide);
      if (!Number.isNaN(idx)) {
        goToSlide(idx);
      }
    });
  });

  stepPillBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const idx = Number(btn.dataset.slideIdx);
      if (!Number.isNaN(idx)) {
        goToSlide(idx);
      }
    });
  });

  compStepBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const idx = Number(btn.dataset.slideIdx);
      if (!Number.isNaN(idx)) {
        goToSlide(idx);
      }
    });
  });

  swotTabBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const idx = Number(btn.dataset.slideIdx);
      if (!Number.isNaN(idx)) {
        goToSlide(idx);
      }
    });
  });

  stpTabBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const idx = Number(btn.dataset.slideIdx);
      if (!Number.isNaN(idx)) {
        goToSlide(idx);
      }
    });
  });

  p7TabBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const idx = Number(btn.dataset.slideIdx);
      if (!Number.isNaN(idx)) {
        goToSlide(idx);
      }
    });
  });

  monthlyTabBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const idx = Number(btn.dataset.slideIdx);
      if (!Number.isNaN(idx)) {
        goToSlide(idx);
      }
    });
  });

  // Click left half of screen -> previous slide, right half -> next slide
  viewport.addEventListener("click", (event) => {
    if (window.__lotusSuppressNextSlideClick) {
      window.__lotusSuppressNextSlideClick = false;
      return;
    }

    if (event.target.closest("a, button, input, textarea, select, [data-no-nav]")) {
      return;
    }

    const midpoint = window.innerWidth / 2;
    if (event.clientX >= midpoint) {
      goToSlide(currentIndex + 1);
    } else {
      goToSlide(currentIndex - 1);
    }
  });

  // Update cursor hint dynamically
  viewport.addEventListener("mousemove", (event) => {
    if (event.target.closest("a, button, input, textarea, select, [data-no-nav]")) {
      viewport.style.cursor = "pointer";
      return;
    }
    if (currentIndex >= 1 && currentIndex <= 11 && event.target.id === "unified3dCanvas") {
      viewport.style.cursor = "grab";
      return;
    }
    const isRightHalf = event.clientX >= window.innerWidth / 2;
    viewport.style.cursor = isRightHalf ? "e-resize" : "w-resize";
  });

  // Keyboard & Wireless Presentation Pointer / Clicker support
  // (Supports Logitech, Baseus, Ugreen & standard clickers: PageDown/PageUp, Arrows, Space, Enter, Backspace, Home/End)
  document.addEventListener("keydown", (event) => {
    const tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.target?.isContentEditable) {
      return;
    }

    const key = event.key;
    const isNext =
      key === "PageDown" ||
      key === "ArrowRight" ||
      key === "ArrowDown" ||
      key === " " ||
      key === "Enter" ||
      key === "n" ||
      key === "N" ||
      key === "MediaTrackNext";

    const isPrev =
      key === "PageUp" ||
      key === "ArrowLeft" ||
      key === "ArrowUp" ||
      key === "Backspace" ||
      key === "p" ||
      key === "P" ||
      key === "MediaTrackPrevious";

    if (isNext) {
      event.preventDefault();
      if (document.activeElement && document.activeElement.tagName === "BUTTON") {
        document.activeElement.blur();
      }
      goToSlide(currentIndex + 1);
    } else if (isPrev) {
      event.preventDefault();
      if (document.activeElement && document.activeElement.tagName === "BUTTON") {
        document.activeElement.blur();
      }
      goToSlide(currentIndex - 1);
    } else if (key === "Home") {
      event.preventDefault();
      goToSlide(0);
    } else if (key === "End") {
      event.preventDefault();
      goToSlide(totalSlides - 1);
    }
  });
});