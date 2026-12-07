/**
 * MURALISANKAR PROVISIONAL STORE
 * முரளிசங்கர் மளிகை அங்காடி
 * Central Production JavaScript Engine
 * Bilingual: Tamil (Master) & English (Secondary)
 */

// ==========================================
// 1. DEFAULT DATA & CONFIGURATION
// ==========================================
const DEFAULT_SETTINGS = {
  storeNameTa: "முரளிசங்கர் மளிகை அங்காடி",
  storeNameEn: "Muralisankar Provisional Store",
  addressTa: "45 பஜார் தெரு, சங்கராபுரம், கள்ளக்குறிச்சி மாவட்டம், தமிழ்நாடு - 606401 இந்தியா",
  addressEn: "45 Bazzar Street Sankarapuram Kallakurichi District Tamil Nadu - 606401 India",
  phone: "+91 98425 67890",
  whatsapp: "+91 98425 67890",
  openingHoursTa: "திங்கள் - ஞாயிறு: காலை 7:00 - இரவு 10:00 (முன்பதிவு 24x7)",
  openingHoursEn: "Mon - Sun: 7:00 AM - 10:00 PM (Orders 24x7)",
  storeStatus: "open", // 'open', 'closed', 'temporarily_closed'
  bannerTextTa: "வணக்கம்! எங்கள் கடையில் உயர்தர மளிகைப் பொருட்கள் சில்லறை மற்றும் மொத்த விலையில் கிடைக்கும். கடையில் மட்டுமே நேரடி விநியோகம்!",
  bannerTextEn: "Welcome! Premium quality groceries available at retail & wholesale prices. Store Pickup Only!",
  mapsLink: "https://www.google.com/maps?q=45+Bazzar+Street+Sankarapuram+Kallakurichi+Tamil+Nadu"
};

const DEFAULT_PRODUCTS = [
  {
    id: "PROD-001",
    nameTa: "கர்நாடகா பொன்னி புழுங்கல் அரிசி (25 கிலோ)",
    nameEn: "Karnataka Ponni Boiled Rice (25kg Bag)",
    category: "rice",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
    retailPrice: 1350,
    wholesalePrice: 1240,
    retailStock: 45,
    wholesaleStock: 120,
    showRetail: true,
    showWholesale: true,
    unitTa: "மூட்டை",
    unitEn: "Bag"
  },
  {
    id: "PROD-002",
    nameTa: "முதல் தர துவரம் பருப்பு (1 கிலோ)",
    nameEn: "Premium Toor Dal (1kg)",
    category: "pulses",
    image: "https://images.unsplash.com/photo-1585994192701-f1a505c8574a?auto=format&fit=crop&w=600&q=80",
    retailPrice: 165,
    wholesalePrice: 148,
    retailStock: 60,
    wholesaleStock: 250,
    showRetail: true,
    showWholesale: true,
    unitTa: "கிலோ",
    unitEn: "Kg"
  },
  {
    id: "PROD-003",
    nameTa: "மரச்செக்கு சுத்தமான கடலை எண்ணெய் (1 லிட்டர்)",
    nameEn: "Cold Pressed Pure Groundnut Oil (1 Litre)",
    category: "oil",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80",
    retailPrice: 210,
    wholesalePrice: 190,
    retailStock: 35,
    wholesaleStock: 140,
    showRetail: true,
    showWholesale: true,
    unitTa: "லிட்டர்",
    unitEn: "Litre"
  },
  {
    id: "PROD-004",
    nameTa: "மரச்செக்கு நல்லெண்ணெய் (1 லிட்டர்)",
    nameEn: "Pure Gingelly / Sesame Oil (1 Litre)",
    category: "oil",
    image: "https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?auto=format&fit=crop&w=600&q=80",
    retailPrice: 380,
    wholesalePrice: 345,
    retailStock: 18, // Triggers low stock alert (<20)
    wholesaleStock: 80,
    showRetail: true,
    showWholesale: true,
    unitTa: "லிட்டர்",
    unitEn: "Litre"
  },
  {
    id: "PROD-005",
    nameTa: "உடைத்த உளுத்தம் பருப்பு (1 கிலோ)",
    nameEn: "Split Urad Dal (1kg)",
    category: "pulses",
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=600&q=80",
    retailPrice: 140,
    wholesalePrice: 125,
    retailStock: 40,
    wholesaleStock: 42, // Triggers low wholesale stock (<50)
    showRetail: true,
    showWholesale: true,
    unitTa: "கிலோ",
    unitEn: "Kg"
  },
  {
    id: "PROD-006",
    nameTa: "தூய நாட்டுச் சர்க்கரை (1 கிலோ)",
    nameEn: "Organic Country Jaggery Powder (1kg)",
    category: "sugar",
    image: "https://images.unsplash.com/photo-1610450949065-1f28425862b1?auto=format&fit=crop&w=600&q=80",
    retailPrice: 85,
    wholesalePrice: 72,
    retailStock: 50,
    wholesaleStock: 180,
    showRetail: true,
    showWholesale: true,
    unitTa: "கிலோ",
    unitEn: "Kg"
  },
  {
    id: "PROD-007",
    nameTa: "சுத்திகரிக்கப்பட்ட வெள்ளை சர்க்கரை (1 கிலோ)",
    nameEn: "Refined White Crystal Sugar (1kg)",
    category: "sugar",
    image: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=600&q=80",
    retailPrice: 44,
    wholesalePrice: 38,
    retailStock: 80,
    wholesaleStock: 300,
    showRetail: true,
    showWholesale: true,
    unitTa: "கிலோ",
    unitEn: "Kg"
  },
  {
    id: "PROD-008",
    nameTa: "ஆசீர்வாத் முழு கோதுமை மாவு (5 கிலோ)",
    nameEn: "Aashirvaad Whole Wheat Atta (5kg)",
    category: "flour",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    retailPrice: 275,
    wholesalePrice: 245,
    retailStock: 30,
    wholesaleStock: 95,
    showRetail: true,
    showWholesale: true,
    unitTa: "பை",
    unitEn: "Pack"
  },
  {
    id: "PROD-009",
    nameTa: "முதல் ரக சீரக சம்பா அரிசி (5 கிலோ)",
    nameEn: "Seeraga Samba Aromatic Rice (5kg)",
    category: "rice",
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=600&q=80",
    retailPrice: 550,
    wholesalePrice: 490,
    retailStock: 25,
    wholesaleStock: 70,
    showRetail: true,
    showWholesale: true,
    unitTa: "பை",
    unitEn: "Pack"
  },
  {
    id: "PROD-010",
    nameTa: "மணமணக்கும் சீரகம் & சோம்பு கலவை (500 கிராம்)",
    nameEn: "Premium Cumin & Fennel Spices (500g)",
    category: "spices",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80",
    retailPrice: 190,
    wholesalePrice: 165,
    retailStock: 15, // Low stock (<20)
    wholesaleStock: 60,
    showRetail: true,
    showWholesale: true,
    unitTa: "பாக்கெட்",
    unitEn: "Pkt"
  },
  {
    id: "PROD-011",
    nameTa: "நாட்டுத் தூய மஞ்சள் தூள் (500 கிராம்)",
    nameEn: "Pure Native Turmeric Powder (500g)",
    category: "spices",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
    retailPrice: 120,
    wholesalePrice: 105,
    retailStock: 40,
    wholesaleStock: 110,
    showRetail: true,
    showWholesale: true,
    unitTa: "பாக்கெட்",
    unitEn: "Pkt"
  },
  {
    id: "PROD-012",
    nameTa: "பாசிப் பருப்பு (1 கிலோ)",
    nameEn: "Yellow Moong Dal (1kg)",
    category: "pulses",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
    retailPrice: 130,
    wholesalePrice: 115,
    retailStock: 35,
    wholesaleStock: 90,
    showRetail: true,
    showWholesale: true,
    unitTa: "கிலோ",
    unitEn: "Kg"
  }
];

const DEFAULT_ORDERS = [
  {
    orderId: "MSPS-20261115-1001",
    orderNo: "MSPS-1001",
    customerName: "க. சரவணன் (K. Saravanan)",
    mobile: "9842112233",
    type: "retail",
    products: [
      { id: "PROD-001", nameTa: "கர்நாடகா பொன்னி புழுங்கல் அரிசி (25 கிலோ)", nameEn: "Karnataka Ponni Boiled Rice (25kg Bag)", qty: 1, price: 1350 },
      { id: "PROD-002", nameTa: "முதல் தர துவரம் பருப்பு (1 கிலோ)", nameEn: "Premium Toor Dal (1kg)", qty: 2, price: 165 }
    ],
    total: 1680,
    status: "ready_for_pickup",
    createdAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString()
  },
  {
    orderId: "MSPS-20261115-1002",
    orderNo: "MSPS-1002",
    customerName: "மு. ரமேஷ் குமார் (M. Ramesh Kumar)",
    mobile: "9789123456",
    type: "wholesale",
    products: [
      { id: "PROD-001", nameTa: "கர்நாடகா பொன்னி புழுங்கல் அரிசி (25 கிலோ)", nameEn: "Karnataka Ponni Boiled Rice (25kg Bag)", qty: 10, price: 1240 },
      { id: "PROD-003", nameTa: "மரச்செக்கு சுத்தமான கடலை எண்ணெய் (1 லிட்டர்)", nameEn: "Cold Pressed Pure Groundnut Oil (1 Litre)", qty: 15, price: 190 }
    ],
    total: 15250,
    status: "preparing",
    createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString()
  },
  {
    orderId: "MSPS-20261111-0985",
    orderNo: "MSPS-0985",
    customerName: "[தனியுரிமை பாதுகாப்பு]", // Anonymized via 3-day privacy policy test
    mobile: "[பாதுகாக்கப்பட்டது]",
    type: "retail",
    products: [
      { id: "PROD-006", nameTa: "தூய நாட்டுச் சர்க்கரை (1 கிலோ)", nameEn: "Organic Country Jaggery Powder (1kg)", qty: 3, price: 85 }
    ],
    total: 255,
    status: "completed",
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString() // 5 days old
  }
];

// ==========================================
// 2. BILINGUAL TRANSLATION DICTIONARY
// Master: Tamil (ta), Secondary: English (en)
// ==========================================
const TRANSLATIONS = {
  ta: {
    // Brand & Store Info
    store_title: "முரளிசங்கர் மளிகை அங்காடி",
    store_subtitle: "சில்லறை & மொத்த விற்பனை மளிகை அங்காடி",
    store_tagline: "தரம், தூய்மை, நியாயமான விலை - 24x7 முன்பதிவு",
    store_address_label: "முகவரி:",
    store_phone_label: "அலைபேசி:",
    store_whatsapp_label: "வாட்ஸ்அப்:",
    store_hours_label: "பணி நேரம்:",
    pickup_only_badge: "கடையில் நேரடி விநியோகம் மட்டுமே",
    no_home_delivery: "வீட்டு விநியோகம் கிடையாது",
    orders_24x7_badge: "24x7 முன்பதிவு ஏற்றுக்கொள்ளப்படும்",
    store_status_open: "கடை திறந்துள்ளது",
    store_status_closed: "கடை மூடப்பட்டுள்ளது",
    store_status_temp_closed: "தற்காலிகமாக மூடப்பட்டுள்ளது",
    
    // Navigation
    nav_home: "முகப்பு",
    nav_retail: "சில்லறை விற்பனை",
    nav_wholesale: "மொத்த விற்பனை",
    nav_cart: "கூடை",
    nav_contact: "தொடர்பு",
    nav_admin: "நிர்வாகி உள்நுழைவு",
    nav_dashboard: "முதன்மை பலகை",
    nav_products: "பொருட்கள் மேலாண்மை",
    nav_stock: "கையிருப்பு மேலாண்மை",
    nav_orders: "முன்பதிவுகள்",
    nav_settings: "கடை அமைப்புகள்",
    nav_security: "பாதுகாப்பு & தனியுரிமை",
    nav_logout: "வெளியேறு",
    
    // Hero & Home Section
    hero_title: "சங்கராபுரத்தின் முன்னணி மளிகைக் கடை",
    hero_desc: "எங்கள் கடையில் தூய தானியங்கள், முதல் ரக பருப்புகள், மரச்செக்கு எண்ணெய்கள், நறுமண மசாலாப் பொருட்கள் சில்லறை மற்றும் மொத்த விலையில் கிடைக்கும்.",
    btn_shop_retail: "சில்லறை அங்காடி செல்ல",
    btn_shop_wholesale: "மொத்த விற்பனை அங்காடி செல்ல",
    section_categories: "பொருட்கள் பிரிவுகள்",
    section_featured: "முக்கிய பொருட்கள்",
    section_contact: "கடையின் முகவரி & தொடர்பு விவரங்கள்",
    cat_all: "அனைத்தும்",
    cat_rice: "அரிசி வகைகள்",
    cat_pulses: "பருப்பு வகைகள்",
    cat_oil: "எண்ணெய் வகைகள்",
    cat_spices: "மசாலா பொருட்கள்",
    cat_sugar: "சர்க்கரை & வெல்லம்",
    cat_flour: "மாவு வகைகள்",
    
    // Store Notice Card
    notice_title: "முக்கிய தகவல்: வாடிக்கையாளர் கவனத்திற்கு",
    notice_text: "எங்கள் கடையில் முன்பதிவு செய்யப்பட்ட பொருட்களை கடையில் நேரில் வந்து மட்டுமே பெற்றுக்கொள்ள முடியும் (Store Pickup Only). வீட்டு விநியோகம் கிடையாது. எந்த நேரத்திலும் 24 மணி நேரமும் ஆன்லைனில் முன்பதிவு செய்யலாம்.",
    
    // Product Cards
    price_retail: "சில்லறை விலை:",
    price_wholesale: "மொத்த விலை:",
    stock_avail: "கையிருப்பு:",
    stock_low: "குறைந்த கையிருப்பு!",
    stock_out: "கையிருப்பு இல்லை",
    btn_add_cart: "கூடையில் சேர்க்க",
    qty: "அளவு",
    search_placeholder: "பொருளின் பெயர் அல்லது வகையைத் தேடுக...",
    no_products_found: "பொருட்கள் எதுவும் கிடைக்கவில்லை.",
    bulk_min_note: "மொத்த விற்பனையில் குறைந்தபட்ச கொள்முதல் பொருந்தும்.",
    
    // Cart & Checkout
    cart_title: "உங்கள் கொள்முதல் கூடை",
    cart_empty: "உங்கள் கூடை காலியாக உள்ளது.",
    cart_total: "மொத்த தொகை:",
    btn_checkout: "முன்பதிவு செய்ய தொடரவும்",
    btn_clear_cart: "கூடையை காலி செய்",
    btn_continue_shopping: "மேலும் பொருட்கள் வாங்க",
    checkout_title: "வாடிக்கையாளர் விவரங்கள் & முன்பதிவு",
    cust_info_notice: "முன்பதிவு உறுதிப்படுத்தல் மற்றும் கடையில் பொருட்களை சரிபார்த்துப் பெறுவதற்கு வாடிக்கையாளர் பெயர் மற்றும் சரியான அலைபேசி எண் கட்டாயமாகும்.",
    label_cust_name: "வாடிக்கையாளர் பெயர் (கட்டாயம்):",
    placeholder_cust_name: "உங்கள் முழுப் பெயரை உள்ளிடவும்",
    label_cust_mobile: "அலைபேசி எண் (கட்டாயம் 10 இலக்கங்கள்):",
    placeholder_cust_mobile: "எ.கா: 9842567890 (6, 7, 8, 9 இல் தொடங்க வேண்டும்)",
    label_pickup_confirm: "நான் கடையில் நேரில் வந்து பொருட்களைப் பெற்றுக் கொள்கிறேன் என்பதை உறுதி செய்கிறேன் (Store Pickup Only).",
    btn_submit_order: "முன்பதிவை உறுதி செய்",
    
    // Validation Messages
    err_name_required: "தயவுசெய்து வாடிக்கையாளர் பெயரை உள்ளிடவும்.",
    err_mobile_invalid: "அலைபேசி எண் சரியாக 10 இலக்கங்களாக இருக்க வேண்டும் மற்றும் 6, 7, 8 அல்லது 9 இல் தொடங்க வேண்டும்.",
    err_pickup_required: "கடையில் நேரில் வந்து பெற்றுக்கொள்வதை உறுதி செய்ய வேண்டும்.",
    err_cart_empty: "கூடையில் பொருட்கள் எதுவும் இல்லை.",
    
    // Order Confirmation Screen & Print Slip
    confirm_title: "முன்பதிவு வெற்றிகரமாக முடிந்தது!",
    confirm_subtitle: "உங்கள் முன்பதிவு பதிவு செய்யப்பட்டுள்ளது. கடையில் ரசீது எண்ணைக் காட்டி பொருட்களைப் பெற்றுக்கொள்ளவும்.",
    order_number_label: "முன்பதிவு எண்:",
    order_date_label: "தேதி & நேரம்:",
    pickup_instruction: "கடை முகவரிக்கு நேரில் வந்து இந்த ரசீது எண்ணைத் தெரிவித்து உங்கள் மளிகைப் பொட்டலத்தைப் பெற்றுக்கொள்ளவும்.",
    print_slip_title: "முரளிசங்கர் மளிகை அங்காடி - முன்பதிவு ரசீது",
    print_slip_subtitle: "நேரடி கடை விநியோகச் சீட்டு (Store Pickup Slip)",
    print_btn: "ரசீதை அச்சிடுக (Print Slip)",
    btn_back_home: "முகப்பிற்கு செல்ல",
    items_ordered: "கோரப்பட்ட பொருட்கள்:",
    item_name: "பொருளின் பெயர்",
    item_qty: "அளவு",
    pickup_rule_slip: "கவனத்திற்கு: பொருட்கள் கடையில் மட்டுமே விநியோகிக்கப்படும். கட்டணம் கடையில் பொருட்களைப் பெறும்போது ரொக்கமாகவோ / UPI மூலமாகவோ செலுத்தலாம்.",
    
    // Admin Login & OTP
    admin_login_title: "நிர்வாகி உள்நுழைவு",
    admin_login_subtitle: "கடை நிர்வாகம் மற்றும் பாதுகாப்பு தளம்",
    label_username: "நிர்வாக பயனர் பெயர்:",
    label_password: "கடவுச்சொல்:",
    btn_login: "அடுத்து செல்ல (OTP பெற)",
    otp_screen_title: "இருபடி பாதுகாப்பு சரிபார்ப்பு (OTP)",
    otp_screen_subtitle: "உங்கள் பதிவு செய்யப்பட்ட அலைபேசிக்கு அனுப்பப்பட்ட 4 இலக்க OTP-ஐ உள்ளிடவும்.",
    otp_demo_hint: "பரிசோதனைக்கான ரகசிய OTP: ",
    label_otp: "OTP குறியீடு (4 இலக்கங்கள்):",
    btn_verify_otp: "OTP சரிபார்த்து நுழையவும்",
    otp_attempts_left: "மீதமுள்ள வாய்ப்புகள்:",
    security_status_label: "பாதுகாப்பு நிலை:",
    status_active: "பாதுகாப்பானது / இயங்குகிறது",
    status_locked: "கணக்கு 4 மணி நேரம் முடக்கப்பட்டுள்ளது!",
    countdown_timer_label: "முடக்கம் நீங்கும் நேரம்:",
    err_invalid_creds: "தவறான பயனர் பெயர் அல்லது கடவுச்சொல்!",
    err_invalid_otp: "தவறான OTP! எச்சரிக்கை: அதிகபட்சம் 10 வாய்ப்புகள் மட்டுமே.",
    err_locked: "10 முறை தவறான OTP உள்ளிடப்பட்டதால் கணக்கு 4 மணி நேரம் முடக்கப்பட்டுள்ளது.",
    
    // Admin Dashboard
    dash_total_products: "மொத்த பொருட்கள்",
    dash_retail_stock: "சில்லறை கையிருப்பு",
    dash_wholesale_stock: "மொத்த விற்பனை கையிருப்பு",
    dash_total_orders: "மொத்த முன்பதிவுகள்",
    dash_pending_orders: "நிலுவையில் உள்ளவை",
    dash_completed_orders: "நிறைவடைந்தவை",
    dash_today_sales: "இன்றைய விற்பனை மதிப்பு",
    dash_low_stock_alerts: "குறைந்த கையிருப்பு எச்சரிக்கைகள்",
    recent_orders: "சமீபத்திய முன்பதிவுகள்",
    view_all: "அனைத்தையும் பார்",
    
    // Product Management
    prod_add_new: "+ புதிய பொருள் சேர்க்க",
    prod_edit: "திருத்து",
    prod_delete: "நீக்கு",
    prod_id: "பொருள் குறியீடு",
    prod_name_ta: "தமிழ் பெயர்",
    prod_name_en: "ஆங்கில பெயர்",
    prod_category: "பிரிவு",
    prod_retail_price: "சில்லறை விலை (₹)",
    prod_wholesale_price: "மொத்த விலை (₹)",
    prod_retail_stock: "சில்லறை கையிருப்பு",
    prod_wholesale_stock: "மொத்த கையிருப்பு",
    prod_image: "படத்தின் முகவரி / பதிவேற்றம்",
    prod_retail_vis: "சில்லறை பார்வை",
    prod_wholesale_vis: "மொத்த விற்பனை பார்வை",
    prod_actions: "செயல்கள்",
    modal_add_product: "புதிய மளிகைப் பொருள் சேர்த்தல்",
    modal_edit_product: "பொருள் விவரங்களை திருத்துதல்",
    btn_save: "சேமிக்கவும்",
    btn_cancel: "ரத்து செய்",
    confirm_delete_prod: "இந்த பொருளை நிச்சயமாக நீக்க விரும்புகிறீர்களா?",
    
    // Stock Management
    stock_title: "கையிருப்பு மேலாண்மை & இருப்பு பரிமாற்றம்",
    stock_status_normal: "போதுமான இருப்பு",
    stock_status_low: "குறைந்த இருப்பு எச்சரிக்கை!",
    action_add_ret: "+ சில்லறை சேர்",
    action_rem_ret: "- சில்லறை குறை",
    action_add_who: "+ மொத்த சேர்",
    action_rem_who: "- மொத்த குறை",
    action_who_to_ret: "மொத்தம் ➔ சில்லறை மாற்றுக",
    action_ret_to_who: "சில்லறை ➔ மொத்தம் மாற்றுக",
    transfer_qty_label: "பரிமாற்ற வேண்டிய அளவு:",
    btn_transfer: "பரிமாற்றத்தை உறுதி செய்",
    err_negative_stock: "கையிருப்பு எதிர்மறையாக (Negative) குறைய அனுமதி இல்லை!",
    err_insufficient_stock: "பரிமாற்றத்திற்கு போதுமான கையிருப்பு இல்லை!",
    stock_rule_desc: "விதி: சில்லறை கையிருப்பு 20 க்குக் கீழேயும், மொத்த கையிருப்பு 50 க்குக் கீழேயும் சென்றால் சிவப்பு எச்சரிக்கை காட்டப்படும்.",
    
    // Order Management
    order_mgr_title: "முன்பதிவு மேலாண்மை",
    col_order_no: "முன்பதிவு எண்",
    col_customer: "வாடிக்கையாளர்",
    col_mobile: "அலைபேசி",
    col_type: "வகை",
    col_date: "தேதி",
    col_total: "தொகை",
    col_status: "நிலை",
    type_retail: "சில்லறை",
    type_wholesale: "மொத்த விற்பனை",
    status_pending: "நிலுவையில்",
    status_preparing: "தயாராகிறது",
    status_ready_pickup: "நேரடி வரவுக்கு தயார்",
    status_completed: "நிறைவடைந்தது",
    filter_all: "அனைத்து முன்பதிவுகள்",
    filter_retail: "சில்லறை மட்டும்",
    filter_wholesale: "மொத்த விற்பனை மட்டும்",
    filter_pending: "நிலுவையில் உள்ளவை",
    filter_completed: "நிறைவடைந்தவை",
    search_orders_placeholder: "முன்பதிவு எண், பெயர் அல்லது அலைபேசியைத் தேடுக...",
    order_details_title: "முன்பதிவு முழு விவரங்கள் (நிர்வாக பார்வை)",
    
    // Store Settings
    settings_title: "கடை பொது அமைப்புகள்",
    set_name_ta: "கடையின் பெயர் (தமிழ்):",
    set_name_en: "கடையின் பெயர் (English):",
    set_addr_ta: "முகவரி (தமிழ்):",
    set_addr_en: "முகவரி (English):",
    set_phone: "தொடர்பு அலைபேசி எண்:",
    set_whatsapp: "வாட்ஸ்அப் எண்:",
    set_hours_ta: "வேலை நேரம் (தமிழ்):",
    set_hours_en: "வேலை நேரம் (English):",
    set_status: "கடையின் தற்போதைய நிலை:",
    set_banner_ta: "முகப்பு அறிவிப்பு வாசகம் (தமிழ்):",
    set_banner_en: "முகப்பு அறிவிப்பு வாசகம் (English):",
    set_maps: "கூகிள் வரைபட இணைப்பு (Google Maps Link):",
    btn_save_settings: "அமைப்புகளைப் புதுப்பிக்கவும்",
    settings_saved_msg: "கடை அமைப்புகள் வெற்றிகரமாக சேமிக்கப்பட்டன!",
    
    // Security & Privacy
    sec_title: "பாதுகாப்பு & வாடிக்கையாளர் தனியுரிமை கண்காணிப்பு",
    sec_privacy_rule_title: "தானியங்கி தனியுரிமை கொள்கை (Automatic 3-Day Privacy Rule)",
    sec_privacy_desc: "விதிமுறை: ஒரு முன்பதிவு செய்யப்பட்டு 3 நாட்கள் (72 மணிநேரம்) கடந்தவுடன், வாடிக்கையாளரின் பெயர் மற்றும் அலைபேசி எண் தானாகவே தரவுத்தளத்தில் இருந்து அழிக்கப்படும். முன்பதிவு எண், பொருட்கள் பட்டியல், தேதி, நிலை மற்றும் மொத்த தொகை மட்டுமே கணக்கு மற்றும் தணிக்கைக்காக வைக்கப்படும்.",
    sec_btn_run_cleanup: "தனியுரிமை துப்புரவை உடனே இயக்குக (Run Privacy Cleanup Now)",
    sec_cleanup_success: "தனியுரிமை துப்புரவு வெற்றிகரமாக முடிந்தது! 3 நாட்களுக்கு முந்தைய வாடிக்கையாளர் விவரங்கள் நீக்கப்பட்டன.",
    sec_attempts_info: "நிர்வாகி OTP உள்நுழைவு பாதுகாப்பு கண்காணிப்பு",
    sec_btn_reset_lockout: "பாதுகாப்பு முடக்கத்தை மீட்டமை (Reset Lockout)",
    
    // General
    success: "வெற்றி!",
    error: "பிழை!",
    warning: "எச்சரிக்கை!",
    close: "மூடு"
  },
  
  en: {
    // Brand & Store Info
    store_title: "Muralisankar Provisional Store",
    store_subtitle: "Retail & Wholesale Grocery Supermarket",
    store_tagline: "Quality, Purity, Fair Prices - Orders Accepted 24x7",
    store_address_label: "Address:",
    store_phone_label: "Phone:",
    store_whatsapp_label: "WhatsApp:",
    store_hours_label: "Opening Hours:",
    pickup_only_badge: "Store Pickup Only",
    no_home_delivery: "Home Delivery Not Available",
    orders_24x7_badge: "Orders Accepted 24x7",
    store_status_open: "Store Open",
    store_status_closed: "Store Closed",
    store_status_temp_closed: "Temporarily Closed",
    
    // Navigation
    nav_home: "Home",
    nav_retail: "Retail Sales",
    nav_wholesale: "Wholesale Sales",
    nav_cart: "Cart",
    nav_contact: "Contact",
    nav_admin: "Admin Login",
    nav_dashboard: "Dashboard",
    nav_products: "Products",
    nav_stock: "Stock Management",
    nav_orders: "Orders",
    nav_settings: "Store Settings",
    nav_security: "Security & Privacy",
    nav_logout: "Logout",
    
    // Hero & Home Section
    hero_title: "Sankarapuram's Premier Grocery Store",
    hero_desc: "Providing unadulterated grains, premium pulses, cold-pressed oils, and authentic aromatic spices at unmatched retail and wholesale prices.",
    btn_shop_retail: "Shop Retail Store",
    btn_shop_wholesale: "Shop Wholesale Store",
    section_categories: "Product Categories",
    section_featured: "Featured Products",
    section_contact: "Store Address & Contact Details",
    cat_all: "All",
    cat_rice: "Rice",
    cat_pulses: "Pulses",
    cat_oil: "Oil",
    cat_spices: "Spices",
    cat_sugar: "Sugar & Jaggery",
    cat_flour: "Flour",
    
    // Store Notice Card
    notice_title: "Important Notice: Store Pickup Only",
    notice_text: "All items ordered through this platform must be picked up directly at our physical store. Home delivery is NOT available. We accept orders online 24 hours a day, 7 days a week.",
    
    // Product Cards
    price_retail: "Retail Price:",
    price_wholesale: "Wholesale Price:",
    stock_avail: "In Stock:",
    stock_low: "Low Stock Alert!",
    stock_out: "Out of Stock",
    btn_add_cart: "Add to Cart",
    qty: "Qty",
    search_placeholder: "Search product name or category...",
    no_products_found: "No products found matching your search.",
    bulk_min_note: "Wholesale purchases are subject to bulk pack sizes.",
    
    // Cart & Checkout
    cart_title: "Your Shopping Cart",
    cart_empty: "Your cart is currently empty.",
    cart_total: "Total Amount:",
    btn_checkout: "Proceed to Checkout",
    btn_clear_cart: "Clear Cart",
    btn_continue_shopping: "Continue Shopping",
    checkout_title: "Customer Details & Confirmation",
    cust_info_notice: "Customer name and mobile number are required for order confirmation and pickup verification.",
    label_cust_name: "Customer Name (Mandatory):",
    placeholder_cust_name: "Enter customer full name",
    label_cust_mobile: "Mobile Number (10 Digits Mandatory):",
    placeholder_cust_mobile: "e.g. 9842567890 (Must start with 6, 7, 8, or 9)",
    label_pickup_confirm: "I confirm that I will pick up this order directly from the store (Store Pickup Only).",
    btn_submit_order: "Confirm & Submit Order",
    
    // Validation Messages
    err_name_required: "Customer name cannot be blank.",
    err_mobile_invalid: "Mobile number must be exactly 10 digits and start with 6, 7, 8, or 9.",
    err_pickup_required: "Store pickup confirmation checkbox is mandatory.",
    err_cart_empty: "Your cart is empty. Please add products first.",
    
    // Order Confirmation Screen & Print Slip
    confirm_title: "Order Placed Successfully!",
    confirm_subtitle: "Your order has been recorded. Please present your Order Number at the store counter for pickup.",
    order_number_label: "Order Number:",
    order_date_label: "Order Date & Time:",
    pickup_instruction: "Please visit our store counter and quote this order number to receive your pre-packed groceries.",
    print_slip_title: "Muralisankar Provisional Store - Order Pickup Slip",
    print_slip_subtitle: "Store Pickup Verification Slip",
    print_btn: "Print Pickup Slip",
    btn_back_home: "Back to Home",
    items_ordered: "Ordered Items:",
    item_name: "Product Name",
    item_qty: "Quantity",
    pickup_rule_slip: "Notice: Store pickup only. No home delivery. Payment can be settled at the store counter via Cash or UPI.",
    
    // Admin Login & OTP
    admin_login_title: "Admin Portal Login",
    admin_login_subtitle: "Store Management & Security Control",
    label_username: "Admin Username:",
    label_password: "Password:",
    btn_login: "Proceed to OTP Verification",
    otp_screen_title: "Two-Factor OTP Verification",
    otp_screen_subtitle: "Enter the 4-digit security OTP sent to your registered store device.",
    otp_demo_hint: "Testing Demo OTP: ",
    label_otp: "Security OTP (4 Digits):",
    btn_verify_otp: "Verify OTP & Access Dashboard",
    otp_attempts_left: "Attempts Remaining:",
    security_status_label: "Security Status:",
    status_active: "Active & Secure",
    status_locked: "Account Locked for 4 Hours!",
    countdown_timer_label: "Unlock Countdown:",
    err_invalid_creds: "Invalid username or password!",
    err_invalid_otp: "Invalid OTP! Warning: Maximum 10 attempts allowed.",
    err_locked: "Account is temporarily locked for 4 hours due to 10 failed OTP attempts.",
    
    // Admin Dashboard
    dash_total_products: "Total Products",
    dash_retail_stock: "Total Retail Stock",
    dash_wholesale_stock: "Total Wholesale Stock",
    dash_total_orders: "Total Orders",
    dash_pending_orders: "Pending Orders",
    dash_completed_orders: "Completed Orders",
    dash_today_sales: "Today's Sales Value",
    dash_low_stock_alerts: "Low Stock Alerts",
    recent_orders: "Recent Customer Orders",
    view_all: "View All",
    
    // Product Management
    prod_add_new: "+ Add New Product",
    prod_edit: "Edit",
    prod_delete: "Delete",
    prod_id: "Product ID",
    prod_name_ta: "Tamil Name",
    prod_name_en: "English Name",
    prod_category: "Category",
    prod_retail_price: "Retail Price (₹)",
    prod_wholesale_price: "Wholesale Price (₹)",
    prod_retail_stock: "Retail Stock",
    prod_wholesale_stock: "Wholesale Stock",
    prod_image: "Image URL / Upload",
    prod_retail_vis: "Retail Visibility",
    prod_wholesale_vis: "Wholesale Visibility",
    prod_actions: "Actions",
    modal_add_product: "Add Grocery Product",
    modal_edit_product: "Edit Product Details",
    btn_save: "Save",
    btn_cancel: "Cancel",
    confirm_delete_prod: "Are you sure you want to delete this product?",
    
    // Stock Management
    stock_title: "Stock Management & Warehouse Transfer",
    stock_status_normal: "Adequate Stock",
    stock_status_low: "Low Stock Warning!",
    action_add_ret: "+ Add Retail",
    action_rem_ret: "- Reduce Retail",
    action_add_who: "+ Add Wholesale",
    action_rem_who: "- Reduce Wholesale",
    action_who_to_ret: "Wholesale ➔ Retail Transfer",
    action_ret_to_who: "Retail ➔ Wholesale Transfer",
    transfer_qty_label: "Quantity to Transfer:",
    btn_transfer: "Confirm Stock Transfer",
    err_negative_stock: "Negative stock levels are not permitted!",
    err_insufficient_stock: "Insufficient source stock for transfer!",
    stock_rule_desc: "Rule: Red alerts trigger when Retail stock falls below 20 or Wholesale stock falls below 50.",
    
    // Order Management
    order_mgr_title: "Order Management",
    col_order_no: "Order Number",
    col_customer: "Customer Name",
    col_mobile: "Mobile Number",
    col_type: "Type",
    col_date: "Date",
    col_total: "Total",
    col_status: "Status",
    type_retail: "Retail",
    type_wholesale: "Wholesale",
    status_pending: "Pending",
    status_preparing: "Preparing",
    status_ready_pickup: "Ready For Pickup",
    status_completed: "Completed",
    filter_all: "All Orders",
    filter_retail: "Retail Orders",
    filter_wholesale: "Wholesale Orders",
    filter_pending: "Pending Orders",
    filter_completed: "Completed Orders",
    search_orders_placeholder: "Search by Order #, Customer Name, or Mobile...",
    order_details_title: "Order Full Details (Admin View)",
    
    // Store Settings
    settings_title: "Store Settings Configuration",
    set_name_ta: "Store Name (Tamil):",
    set_name_en: "Store Name (English):",
    set_addr_ta: "Address (Tamil):",
    set_addr_en: "Address (English):",
    set_phone: "Contact Phone:",
    set_whatsapp: "WhatsApp Number:",
    set_hours_ta: "Opening Hours (Tamil):",
    set_hours_en: "Opening Hours (English):",
    set_status: "Current Store Status:",
    set_banner_ta: "Homepage Banner Notice (Tamil):",
    set_banner_en: "Homepage Banner Notice (English):",
    set_maps: "Google Maps Link:",
    btn_save_settings: "Save Settings",
    settings_saved_msg: "Store settings updated successfully!",
    
    // Security & Privacy
    sec_title: "Security & Customer Privacy System",
    sec_privacy_rule_title: "Automatic 3-Day Customer Privacy Policy",
    sec_privacy_desc: "Policy: 3 days (72 hours) after order creation, customer name and phone number are automatically and permanently purged. Only Order ID, product list, date, order type, and totals are preserved for audit purposes.",
    sec_btn_run_cleanup: "Run Privacy Cleanup Now",
    sec_cleanup_success: "Privacy cleanup completed successfully! Expired customer identities anonymized.",
    sec_attempts_info: "Admin Login & OTP Security Monitor",
    sec_btn_reset_lockout: "Reset Security Lockout",
    
    // General
    success: "Success!",
    error: "Error!",
    warning: "Warning!",
    close: "Close"
  }
};

// ==========================================
// 3. STORAGE & STATE HELPERS
// ==========================================
const STORAGE_KEYS = {
  LANG: "murali_lang",
  PRODUCTS: "products",
  ORDERS: "orders",
  SETTINGS: "storeSettings",
  CART: "murali_cart",
  ADMIN_AUTH: "murali_admin_auth",
  PRIVACY_LOG: "murali_privacy_log"
};

// Initialize LocalStorage Data if not present
function initializeStoreData() {
  if (!localStorage.getItem(STORAGE_KEYS.LANG)) {
    localStorage.setItem(STORAGE_KEYS.LANG, "ta"); // Tamil is Master Default!
  }
  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.CART)) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH)) {
    localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, JSON.stringify({
      isLoggedIn: false,
      failedOtpAttempts: 0,
      lockedUntil: null,
      currentOtp: "7890" // Standard testing OTP
    }));
  }

  // Always run privacy cleanup on initialization!
  runPrivacyCleanup();
}

// Language helpers
function getCurrentLanguage() {
  return localStorage.getItem(STORAGE_KEYS.LANG) || "ta";
}

function setLanguage(lang) {
  if (lang !== "ta" && lang !== "en") lang = "ta";
  localStorage.setItem(STORAGE_KEYS.LANG, lang);
  document.documentElement.lang = lang;
  applyTranslations();
  
  // Trigger custom event so page components re-render if needed
  window.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang } }));
}

function t(key) {
  const lang = getCurrentLanguage();
  if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
    return TRANSLATIONS[lang][key];
  }
  if (TRANSLATIONS["ta"] && TRANSLATIONS["ta"][key]) {
    return TRANSLATIONS["ta"][key];
  }
  return key;
}

function applyTranslations() {
  const lang = getCurrentLanguage();
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) {
      el.setAttribute("placeholder", t(key));
    }
  });

  // Update active state of language toggle buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    const targetLang = btn.getAttribute("data-lang");
    if (targetLang === lang) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Update page header store titles dynamically from settings
  const settings = getStoreSettings();
  document.querySelectorAll(".store-name-display").forEach(el => {
    el.textContent = lang === "ta" ? settings.storeNameTa : settings.storeNameEn;
  });
  document.querySelectorAll(".store-address-display").forEach(el => {
    el.textContent = lang === "ta" ? settings.addressTa : settings.addressEn;
  });
}

// Settings helpers
function getStoreSettings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS)) || DEFAULT_SETTINGS;
  } catch (e) {
    return DEFAULT_SETTINGS;
  }
}

function saveStoreSettings(settings) {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

// Products helpers
function getProducts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
  } catch (e) {
    return [];
  }
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function getProductById(id) {
  return getProducts().find(p => p.id === id);
}

// Orders helpers
function getOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
  } catch (e) {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

// Cart helpers
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, type = "retail", quantity = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const availableStock = type === "retail" ? product.retailStock : product.wholesaleStock;
  const cart = getCart();
  const existing = cart.find(item => item.id === productId && item.type === type);

  const currentCartQty = existing ? existing.qty : 0;
  if (currentCartQty + quantity > availableStock) {
    showToast(
      getCurrentLanguage() === "ta" 
        ? `மன்னிக்கவும்! போதுமான கையிருப்பு இல்லை. (மீதம்: ${availableStock})` 
        : `Sorry! Insufficient stock available. (Only ${availableStock} left)`,
      "error"
    );
    return false;
  }

  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({
      id: productId,
      type: type,
      qty: quantity,
      price: type === "retail" ? product.retailPrice : product.wholesalePrice,
      nameTa: product.nameTa,
      nameEn: product.nameEn,
      image: product.image
    });
  }

  saveCart(cart);
  const lang = getCurrentLanguage();
  showToast(
    lang === "ta" 
      ? `"${lang === 'ta' ? product.nameTa : product.nameEn}" கூடையில் சேர்க்கப்பட்டது!` 
      : `Added to cart successfully!`,
    "success"
  );
  return true;
}

function updateCartQuantity(productId, type, newQty) {
  let cart = getCart();
  const product = getProductById(productId);
  if (!product) return;

  const maxStock = type === "retail" ? product.retailStock : product.wholesaleStock;

  if (newQty <= 0) {
    cart = cart.filter(i => !(i.id === productId && i.type === type));
  } else {
    if (newQty > maxStock) {
      showToast(
        getCurrentLanguage() === "ta" ? `அதிகபட்ச இருப்பு: ${maxStock}` : `Maximum stock: ${maxStock}`,
        "warning"
      );
      newQty = maxStock;
    }
    const item = cart.find(i => i.id === productId && i.type === type);
    if (item) item.qty = newQty;
  }

  saveCart(cart);
  renderCartModal();
}

function removeFromCart(productId, type) {
  let cart = getCart();
  cart = cart.filter(i => !(i.id === productId && i.type === type));
  saveCart(cart);
  renderCartModal();
}

function clearCart() {
  saveCart([]);
  renderCartModal();
}

function updateCartBadge() {
  const cart = getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count-badge").forEach(el => {
    el.textContent = totalCount;
    el.style.display = totalCount > 0 ? "inline-flex" : "none";
  });
}

// ==========================================
// 4. CUSTOMER PRIVACY ENGINE (3-DAY POLICY)
// ==========================================
function runPrivacyCleanup() {
  const orders = getOrders();
  const now = Date.now();
  const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000; // 72 hours
  let cleanedCount = 0;

  const updatedOrders = orders.map(order => {
    const orderDate = new Date(order.createdAt).getTime();
    if (now - orderDate > THREE_DAYS_MS) {
      // Clean privacy fields if not already anonymized
      if (order.customerName !== "[தனியுரிமை பாதுகாப்பு / Data Anonymized]") {
        order.customerName = "[தனியுரிமை பாதுகாப்பு / Data Anonymized]";
        order.mobile = "[பாதுகாக்கப்பட்டது / Protected]";
        cleanedCount++;
      }
    }
    return order;
  });

  if (cleanedCount > 0) {
    saveOrders(updatedOrders);
    const log = {
      timestamp: new Date().toISOString(),
      ordersAnonymized: cleanedCount,
      reason: "Automatic 3-Day Privacy Compliance"
    };
    try {
      const logs = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRIVACY_LOG)) || [];
      logs.unshift(log);
      localStorage.setItem(STORAGE_KEYS.PRIVACY_LOG, JSON.stringify(logs.slice(0, 50)));
    } catch (e) {}
  }

  return cleanedCount;
}

// ==========================================
// 5. TOAST NOTIFICATIONS & UI HELPERS
// ==========================================
function showToast(message, type = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
    <span class="toast-msg">${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("toast-show");
  }, 10);

  setTimeout(() => {
    toast.classList.remove("toast-show");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Format Currency
function formatCurrency(num) {
  return "₹" + Number(num || 0).toLocaleString("en-IN");
}

// Format Date
function formatDate(isoString) {
  if (!isoString) return "-";
  const date = new Date(isoString);
  const lang = getCurrentLanguage();
  return date.toLocaleString(lang === "ta" ? "ta-IN" : "en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

// ==========================================
// 6. GLOBAL NAVBAR & HEADER SETUP
// ==========================================
function setupNavigation() {
  const lang = getCurrentLanguage();
  
  // Mobile Hamburger Menu Toggle
  const toggleBtn = document.querySelector(".mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      navLinks.classList.toggle("nav-open");
      toggleBtn.classList.toggle("open");
    });
  }

  // Setup Language Buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-lang");
      setLanguage(selected);
    });
  });

  // Cart Button Click
  document.querySelectorAll(".btn-cart-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      openCartModal();
    });
  });

  updateCartBadge();
  applyTranslations();
}

// ==========================================
// 7. CART & CHECKOUT MODAL IMPLEMENTATION
// ==========================================
function openCartModal() {
  let modal = document.getElementById("cartModal");
  if (!modal) {
    createCartModalDOM();
    modal = document.getElementById("cartModal");
  }
  renderCartModal();
  modal.classList.add("modal-open");
}

function closeCartModal() {
  const modal = document.getElementById("cartModal");
  if (modal) modal.classList.remove("modal-open");
}

function createCartModalDOM() {
  const div = document.createElement("div");
  div.id = "cartModal";
  div.className = "modal-overlay";
  div.innerHTML = `
    <div class="modal-card cart-modal-card">
      <div class="modal-header">
        <h3 class="modal-title" data-i18n="cart_title">${t('cart_title')}</h3>
        <button class="modal-close-btn" onclick="closeCartModal()">✕</button>
      </div>
      <div class="modal-body" id="cartModalBody">
        <!-- Injected via renderCartModal -->
      </div>
    </div>
  `;
  document.body.appendChild(div);
}

function renderCartModal() {
  const body = document.getElementById("cartModalBody");
  if (!body) return;

  const cart = getCart();
  const lang = getCurrentLanguage();

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <p class="empty-text" data-i18n="cart_empty">${t('cart_empty')}</p>
        <button class="btn btn-primary" onclick="closeCartModal(); window.location.href='retail.html'">${t('btn_continue_shopping')}</button>
      </div>
    `;
    return;
  }

  let totalAmount = 0;
  let itemsHtml = `
    <div class="cart-items-list">
  `;

  cart.forEach(item => {
    const itemTotal = item.qty * item.price;
    totalAmount += itemTotal;
    const displayName = lang === "ta" ? item.nameTa : item.nameEn;
    const typeLabel = item.type === "retail" ? (lang === "ta" ? "சில்லறை" : "Retail") : (lang === "ta" ? "மொத்த விற்பனை" : "Wholesale");

    itemsHtml += `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${displayName}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80'" />
        <div class="cart-item-details">
          <div class="cart-item-name">${displayName}</div>
          <span class="badge ${item.type === 'retail' ? 'badge-retail' : 'badge-wholesale'}">${typeLabel}</span>
          <div class="cart-item-unit-price">${formatCurrency(item.price)} × ${item.qty} = <strong>${formatCurrency(itemTotal)}</strong></div>
        </div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button class="qty-btn" onclick="updateCartQuantity('${item.id}', '${item.type}', ${item.qty - 1})">-</button>
            <span class="qty-display">${item.qty}</span>
            <button class="qty-btn" onclick="updateCartQuantity('${item.id}', '${item.type}', ${item.qty + 1})">+</button>
          </div>
          <button class="btn-remove-item" onclick="removeFromCart('${item.id}', '${item.type}')" title="Remove">🗑</button>
        </div>
      </div>
    `;
  });

  itemsHtml += `
    </div>
    <div class="cart-summary-box">
      <div class="cart-summary-total">
        <span data-i18n="cart_total">${t('cart_total')}</span>
        <span class="total-price-tag">${formatCurrency(totalAmount)}</span>
      </div>
      <div class="cart-modal-buttons">
        <button class="btn btn-outline-danger" onclick="clearCart()">${t('btn_clear_cart')}</button>
        <button class="btn btn-primary btn-checkout" onclick="openCheckoutModal()">${t('btn_checkout')}</button>
      </div>
    </div>
  `;

  body.innerHTML = itemsHtml;
}

// ==========================================
// 8. CHECKOUT & VALIDATION WORKFLOW
// ==========================================
function openCheckoutModal() {
  closeCartModal();
  let modal = document.getElementById("checkoutModal");
  if (!modal) {
    createCheckoutModalDOM();
    modal = document.getElementById("checkoutModal");
  }
  modal.classList.add("modal-open");
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkoutModal");
  if (modal) modal.classList.remove("modal-open");
}

function createCheckoutModalDOM() {
  const div = document.createElement("div");
  div.id = "checkoutModal";
  div.className = "modal-overlay";
  div.innerHTML = `
    <div class="modal-card checkout-modal-card">
      <div class="modal-header">
        <h3 class="modal-title" data-i18n="checkout_title">${t('checkout_title')}</h3>
        <button class="modal-close-btn" onclick="closeCheckoutModal()">✕</button>
      </div>
      <div class="modal-body">
        <div class="alert-box alert-warning">
          <strong>⚠️ ${t('pickup_only_badge')}:</strong> ${t('no_home_delivery')}.
          <div class="pickup-notice-sub">${t('cust_info_notice')}</div>
        </div>

        <form id="checkoutForm" onsubmit="handleCheckoutSubmit(event)">
          <div class="form-group">
            <label class="form-label" for="custName" data-i18n="label_cust_name">${t('label_cust_name')}</label>
            <input type="text" id="custName" class="form-input" required placeholder="${t('placeholder_cust_name')}" />
            <div id="nameError" class="field-error"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="custMobile" data-i18n="label_cust_mobile">${t('label_cust_mobile')}</label>
            <input type="tel" id="custMobile" class="form-input" maxlength="10" required placeholder="${t('placeholder_cust_mobile')}" />
            <div id="mobileError" class="field-error"></div>
          </div>

          <div class="form-group-checkbox">
            <input type="checkbox" id="pickupConfirm" required />
            <label for="pickupConfirm" class="checkbox-label" data-i18n="label_pickup_confirm">
              ${t('label_pickup_confirm')}
            </label>
          </div>
          <div id="pickupError" class="field-error"></div>

          <div class="checkout-actions">
            <button type="button" class="btn btn-secondary" onclick="closeCheckoutModal(); openCartModal();">${t('btn_cancel')}</button>
            <button type="submit" class="btn btn-primary btn-submit-order" data-i18n="btn_submit_order">${t('btn_submit_order')}</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.body.appendChild(div);
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById("custName");
  const mobileInput = document.getElementById("custMobile");
  const pickupInput = document.getElementById("pickupConfirm");

  const nameError = document.getElementById("nameError");
  const mobileError = document.getElementById("mobileError");
  const pickupError = document.getElementById("pickupError");

  nameError.textContent = "";
  mobileError.textContent = "";
  pickupError.textContent = "";

  const name = nameInput.value.trim();
  const mobile = mobileInput.value.trim();
  const pickupConfirmed = pickupInput.checked;

  // Validation Rules:
  // 1. Customer Name cannot be blank
  if (!name) {
    nameError.textContent = t("err_name_required");
    nameInput.focus();
    return;
  }

  // 2. Mobile Number must be exactly 10 digits and start with 6, 7, 8, or 9
  const mobilePattern = /^[6-9]\d{9}$/;
  if (!mobilePattern.test(mobile)) {
    mobileError.textContent = t("err_mobile_invalid");
    mobileInput.focus();
    return;
  }

  // 3. Store Pickup Confirmation Checkbox is mandatory
  if (!pickupConfirmed) {
    pickupError.textContent = t("err_pickup_required");
    return;
  }

  const cart = getCart();
  if (cart.length === 0) {
    showToast(t("err_cart_empty"), "error");
    return;
  }

  // Determine dominant order type
  const hasWholesale = cart.some(i => i.type === "wholesale");
  const hasRetail = cart.some(i => i.type === "retail");
  const orderType = (hasWholesale && !hasRetail) ? "wholesale" : (hasRetail && !hasWholesale) ? "retail" : "mixed";

  // Calculate total (used for admin records; strictly hidden from customer confirmation/slip)
  const totalAmount = cart.reduce((sum, item) => sum + (item.qty * item.price), 0);

  // Generate Unique Order Number
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, "");
  const orderNo = `MSPS-${randomSuffix}`;
  const orderId = `MSPS-${dateStr}-${randomSuffix}`;

  const newOrder = {
    orderId: orderId,
    orderNo: orderNo,
    customerName: name,
    mobile: mobile,
    type: orderType,
    products: cart.map(i => ({
      id: i.id,
      nameTa: i.nameTa,
      nameEn: i.nameEn,
      qty: i.qty,
      price: i.price,
      type: i.type
    })),
    total: totalAmount,
    status: "pending",
    createdAt: now.toISOString()
  };

  // Deduct Stock
  const allProducts = getProducts();
  cart.forEach(cartItem => {
    const prod = allProducts.find(p => p.id === cartItem.id);
    if (prod) {
      if (cartItem.type === "retail") {
        prod.retailStock = Math.max(0, prod.retailStock - cartItem.qty);
      } else {
        prod.wholesaleStock = Math.max(0, prod.wholesaleStock - cartItem.qty);
      }
    }
  });
  saveProducts(allProducts);

  // Save Order
  const orders = getOrders();
  orders.unshift(newOrder);
  saveOrders(orders);

  // Clear Cart
  clearCart();

  // Close Checkout Modal & Display Order Confirmation Screen
  closeCheckoutModal();
  showOrderConfirmationScreen(newOrder);
}

// ==========================================
// 9. ORDER CONFIRMATION & PRINT SLIP (STRICT: NO PRICES)
// ==========================================
function showOrderConfirmationScreen(order) {
  let modal = document.getElementById("orderConfirmationModal");
  if (!modal) {
    const div = document.createElement("div");
    div.id = "orderConfirmationModal";
    div.className = "modal-overlay";
    document.body.appendChild(div);
    modal = div;
  }

  const lang = getCurrentLanguage();
  const settings = getStoreSettings();
  const storeAddress = lang === "ta" ? settings.addressTa : settings.addressEn;
  const storeName = lang === "ta" ? settings.storeNameTa : settings.storeNameEn;

  modal.innerHTML = `
    <div class="modal-card confirmation-card">
      <div class="confirmation-header">
        <div class="confirmation-icon">✓</div>
        <h2 class="confirm-title" data-i18n="confirm_title">${t('confirm_title')}</h2>
        <p class="confirm-subtitle" data-i18n="confirm_subtitle">${t('confirm_subtitle')}</p>
      </div>

      <div class="order-slip-container" id="printableSlip">
        <div class="slip-header">
          <div class="slip-store-name">${storeName}</div>
          <div class="slip-badge">${t('pickup_only_badge')}</div>
          <div class="slip-address"><strong>${t('store_address_label')}</strong> ${storeAddress}</div>
          <div class="slip-phone"><strong>${t('store_phone_label')}</strong> ${settings.phone}</div>
        </div>

        <div class="slip-meta-grid">
          <div class="slip-meta-item">
            <span class="slip-meta-label" data-i18n="order_number_label">${t('order_number_label')}</span>
            <span class="slip-meta-val order-highlight">${order.orderNo}</span>
          </div>
          <div class="slip-meta-item">
            <span class="slip-meta-label" data-i18n="order_date_label">${t('order_date_label')}</span>
            <span class="slip-meta-val">${formatDate(order.createdAt)}</span>
          </div>
        </div>

        <div class="slip-items-section">
          <div class="slip-items-title" data-i18n="items_ordered">${t('items_ordered')}</div>
          <table class="slip-table">
            <thead>
              <tr>
                <th style="width: 70%" data-i18n="item_name">${t('item_name')}</th>
                <th style="width: 30%; text-align: center;" data-i18n="item_qty">${t('item_qty')}</th>
              </tr>
            </thead>
            <tbody>
              ${order.products.map(item => `
                <tr>
                  <td>${lang === 'ta' ? item.nameTa : item.nameEn}</td>
                  <td style="text-align: center; font-weight: bold;">${item.qty}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <!-- NOTE: FINANCIAL INFORMATION, UNIT PRICES, AND TOTAL AMOUNTS ARE STRICTLY HIDDEN AS SPECIFIED -->
        </div>

        <div class="slip-notice-box">
          <div class="slip-notice-text">
            ⚠️ <strong>${t('pickup_only_badge')}!</strong> ${t('pickup_rule_slip')}
          </div>
        </div>
      </div>

      <div class="confirmation-actions">
        <button class="btn btn-primary" onclick="printSlip()"><span class="btn-icon">🖨️</span> ${t('print_btn')}</button>
        <button class="btn btn-secondary" onclick="closeConfirmationAndRedirect()">${t('btn_back_home')}</button>
      </div>
    </div>
  `;

  modal.classList.add("modal-open");
}

function printSlip() {
  window.print();
}

function closeConfirmationAndRedirect() {
  const modal = document.getElementById("orderConfirmationModal");
  if (modal) modal.classList.remove("modal-open");
  window.location.href = "index.html";
}

// ==========================================
// 10. ADMIN AUTHENTICATION & OTP SECURITY ENGINE
// ==========================================
function getAdminAuthState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH)) || {
      isLoggedIn: false,
      failedOtpAttempts: 0,
      lockedUntil: null,
      currentOtp: "7890"
    };
  } catch (e) {
    return { isLoggedIn: false, failedOtpAttempts: 0, lockedUntil: null, currentOtp: "7890" };
  }
}

function saveAdminAuthState(state) {
  localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, JSON.stringify(state));
}

function checkAdminAuth(requireLogin = true) {
  const auth = getAdminAuthState();
  if (requireLogin && !auth.isLoggedIn) {
    window.location.href = "admin.html";
    return false;
  }
  return true;
}

function adminLogout() {
  const auth = getAdminAuthState();
  auth.isLoggedIn = false;
  saveAdminAuthState(auth);
  window.location.href = "admin.html";
}

// ==========================================
// 11. INITIALIZATION ON DOM READY
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initializeStoreData();
  setupNavigation();
});
