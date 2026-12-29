
import { createContext, useContext, useState } from "react";

const LanguageContext = createContext(null);

const translations = {
  en: {
    // NAVBAR
    home: "Home",
    about: "About Us",
    products: "Products",
    services: "Services",
    contact: "Contact Us",

    // HERO
    hero_image_alt: "Integra technology team",
    hero_label: "INNOVATION · STRATEGY · IMPACT",
    hero_title_line1: "Technology",
    hero_title_line2: "That Drives",
    hero_title_line3: "Your Business",
    hero_title: "Technology That Drives Your Business",
    hero_description:
      "Connecting technology, strategy, and business needs to deliver relevant and sustainable solutions.",
    our_services: "Our Services",
    contact_us: "Contact Us",
    trusted_clients: "Trusted Clients",
    years_experience: "Years of Experience",
    projects_completed: "Projects Completed",

    // SERVICES
    services_label: "OUR SERVICES",
    services_title: "Solutions for Your Needs.",
    services_description:
      "We combine technology, creativity, and strategy to create solutions that are relevant to each client's needs.",
    power_quality_audit: "Power Quality Audit",
    power_quality_description:
      "Activities carried out to determine the safety status and efficiency of an electrical system.",
    electrical_documentation: "Electrical System Documentation",
    electrical_documentation_description:
      "Activities include surveying, recording, labeling, and mapping the electrical system.",
    maintenance: "Maintenance",
    maintenance_description:
      "Activities performed to maintain equipment or restore it to a specific operating condition.",
    preventive_maintenance: "Preventive Maintenance",
    preventive_description:
      "Maintenance services performed according to scheduled intervals or established criteria.",
    corrective_maintenance: "Corrective Maintenance",
    corrective_description:
      "Maintenance services performed after a malfunction or failure has been identified.",
    integrated_it: "Integrated IT Solutions",
    integrated_it_description:
      "Supporting infrastructure, security, and IT management to support your business growth.",
    service_label: "SERVICE",
    service_overview: "Service Overview",
    about_this_service: "About This Service",
    service_about_prefix: "This service",
    service_about_suffix:
      "is part of Integra's solutions and can be tailored to each client's needs and system conditions.",
    need_consultation: "Need a Consultation?",
    consultation_description: "Discuss your needs with the Integra Team.",
    close_service_detail: "Close service details",

    // ABOUT
    about_label: "ABOUT US",
    about_title: "About Integra",
    about_description_1:
      "PT Integra Gemilang Nusantara is a company committed to delivering professional and innovative solutions to support business needs in the digital era.",
    about_description_2:
      "We believe that technology, creativity, and collaboration form the foundation for developing solutions that create meaningful value for our customers and partners.",
    about_hero_label: "ABOUT INTEGRA",
    about_hero_title: "Technology Solutions for a Better Future",
    about_hero_description:
      "Connecting innovation, expertise, and technology to deliver reliable solutions for businesses and industries.",
    about_company_label: "WHO WE ARE",
    about_company_title: "What is Integra?",
    about_company_description:
      "PT Integra Gemilang Nusantara is a technology solutions company committed to providing reliable products and services for business and industrial needs.",
    about_company_description_2:
      "Through collaboration, innovation, and technical expertise, we help our clients build efficient, sustainable, and dependable systems.",
    about_benefit_1_title: "Innovative Solutions",
    about_benefit_1_description:
      "Delivering technology solutions that address evolving business and industrial needs.",
    about_benefit_2_title: "Professional Expertise",
    about_benefit_2_description:
      "Supported by technical knowledge and experience to provide reliable solutions.",
    about_benefit_3_title: "Trusted Partnership",
    about_benefit_3_description:
      "Building long-term relationships through collaboration and commitment.",
    vision_label: "OUR VISION",
    vision_title: "Our Vision",
    vision_description:
      "To become a trusted technology partner that delivers innovative, integrated, and sustainable solutions.",
    mission_label: "OUR MISSION",
    mission_title: "Our Mission",
    mission_1: "Provide reliable and innovative technology products and solutions.",
    mission_2:
      "Deliver professional services that meet customer requirements and expectations.",
    mission_3:
      "Build long-term partnerships through trust, collaboration, and commitment.",
    mission_4:
      "Continuously improve technical capabilities and service quality.",
    mission_5:
      "Contribute to sustainable business and industrial development through technology.",
    certification_label: "OUR CERTIFICATIONS",
    certification_title: "Quality and Safety Commitment",
    certification_description:
      "Our commitment to quality management, environmental responsibility, and occupational health and safety.",
    iso_9001: "Quality Management System",
    iso_14001: "Environmental Management System",
    iso_45001: "Occupational Health and Safety Management System",

    // PRODUCTS PAGE
    our_technology_products: "OUR TECHNOLOGY PRODUCTS",
    products_hero_title_line1: "Reliable Technology",
    products_hero_title_line2: "For Business and",
    products_hero_title_line3: "Industry",
    products_hero_description:
      "Discover reliable technology products and integrated solutions designed to support your business operations and industrial needs.",
    products_hero_image_alt: "Integra technology and electrical products",
    integrated_technology_solutions: "Integrated Technology Solutions",
    power: "Power",
    energy: "Energy",
    infrastructure: "Infrastructure",
    monitoring: "Monitoring",
    our_products: "OUR PRODUCTS",
    explore_our: "Explore Our",
    technology_brands: "Technology Brands",
    products_section_description:
      "We collaborate with trusted global technology brands to provide reliable products and solutions for electrical, energy, and industrial applications.",
    salicru_brand_description:
      "Spanish technology solutions specializing in power protection, energy efficiency, and electrical system reliability.",
    remingtons_brand_description:
      "Power protection and electrical solutions designed to support business and industrial operations.",
    hoppecke_brand_description:
      "Advanced battery technology and energy storage solutions for industrial and critical applications.",
    hwgroup_brand_description:
      "Intelligent monitoring and measurement solutions for environmental and industrial systems.",
    static_brand_description:
      "Static transfer switch technology designed to support reliable and continuous power distribution.",
    circutor_brand_description:
      "Energy efficiency, power quality, and electrical measurement solutions for modern installations.",
    power_protection: "Power Protection",
    power_solutions: "Power Solutions",
    energy_storage: "Energy Storage",
    system_monitoring: "System Monitoring",
    technology: "Electrical Technology",
    energy_management: "Energy Management",
    integrated_solutions: "Integrated Solutions",
    integrated_solutions_description:
      "Complete technology solutions designed to work together and support your operational requirements.",
    safe_and_reliable: "Safe and Reliable",
    safe_and_reliable_description:
      "Reliable products and systems designed to support safety, stability, and operational continuity.",
    efficient_and_optimal: "Efficient and Optimal",
    efficient_and_optimal_description:
      "Technology that helps improve energy efficiency and optimize system performance.",
    ready_to_grow: "Ready to Grow",
    ready_to_grow_description:
      "Flexible solutions that can adapt to changing business and industrial requirements.",
    lets_work_together: "LET'S WORK TOGETHER",
    ready_to_build: "Ready to Build",
    something_better: "Something Better?",
    products_cta_description:
      "Find the right technology solutions for your business and industrial requirements with Integra.",
    talk_to_our_team: "Talk to Our Team",

    // PRODUCT DETAIL ADDITIONAL TEXT
    product_unavailable_description:
      "The product information you are looking for is currently unavailable.",
    back_to_brand: "Back to",
    view_specifications: "View Specifications",
    reliable_power: "Reliable Power",
    critical_applications: "Critical Applications",
    product: "Product",
    specifications: "Specifications",
    technical_information_about: "Technical information about",
    technical_information_description:
      "is provided below for your reference.",
    designed_for: "Designed for",
    reliable_performance: "Reliable Performance",
    product_features_description:
      "is designed to deliver reliable performance for demanding applications.",
    suitable_for: "Suitable for",
    various_applications: "Various Applications",
    interested_in_this_product: "INTERESTED IN THIS PRODUCT?",
    interested_in: "Interested in",
    contact_for_product_information:
      "Contact our team for more information about this product and its specifications.",
    request_a_quote: "Request a Quote",
    discover_integra: "Discover Integra",
    about_hero_image_alt: "Integra company and warehouse operations",

    // PRODUCTS
    products_label: "OUR PRODUCTS",
    products_title: "Technology Partners for Business and Industry.",
    products_description:
      "Explore our range of trusted technology products and solutions.",
    explore_products: "Explore Products",
    explore_brands: "Explore Our Brands",
    view_details: "View Details",
    view_all_products: "View All Products",
    search_products: "Search products...",
    all: "All",
    category: "Category",
    brand: "Brand",
    no_products: "No products found.",
    no_products_found: "No products found.",
    all_products_label: "ALL PRODUCTS",
    all_products_heading: "Explore Our Products",
    find_solutions: "Find the Right Solution",
    search: "Search",
    search_results_for: "Search results for",
    reset_filters: "Reset Filters",
    change_search_or_category: "Try changing your search or category",

    // PRODUCTS PREVIEW
    our_brands: "OUR BRANDS",
    technology_partners_title:
      "Technology Partners for Business and Industry.",
    view_all_brands: "View All Brands",
    technology_brand: "TECHNOLOGY BRAND",
    salicru_description:
      "A Spanish technology brand specializing in power quality, energy efficiency, and electrical system protection.",
    power_solutions_brand: "POWER SOLUTIONS BRAND",
    remingtons_description:
      "A brand providing technology and electrical solutions to support reliable business and industrial systems.",
    explore_our_brands: "EXPLORE OUR BRANDS",
    brand_portfolio: "BRAND PORTFOLIO",
    brand_portfolio_description:
      "Discover our range of brands and solutions designed to support technology, electrical, and business operational needs.",
    explore_brand: "Explore Brand",

    // PRODUCT DETAIL
    product_not_found: "Product Not Found",
    back_to_products: "Back to Products",
    technical_specifications: "Technical Specifications",
    product_specifications: "Product Specifications",
    key_features: "Key Features",
    applications: "Applications",
    inquire_order: "Inquire / Order Product",
    product_features: "Product Features",
    product_applications: "Product Applications",
    close_product_details: "Close Product Details",

    // BRAND PRODUCTS
    brand_not_found: "Brand Not Found",
    brand_unavailable: "Brand information is currently unavailable",
    brand_highlight: "Brand Highlights",
    request_consultation: "Request a Consultation",
    explore_all_products: "Explore All Products",
    all_products: "All Products",
    brand_products_unavailable: "Brand products are currently unavailable",
    no_brand_products: "No products available for this brand",
    reset_filters_brand: "Reset Filters",
    close: "Close",

    // BRAND TAGLINES
    brand_remingtons_tagline_1: "Reliable Power Solutions",
    brand_remingtons_tagline_2: "For Business and Industry",
    brand_salicru_tagline_1: "Power Quality Solutions",
    brand_salicru_tagline_2: "For Critical Applications",
    brand_hoppecke_tagline_1: "Advanced Battery Technology",
    brand_hoppecke_tagline_2: "For Reliable Energy Storage",
    brand_hwgroup_tagline_1: "Intelligent Monitoring Solutions",
    brand_hwgroup_tagline_2: "For Connected Environments",
    brand_static_tagline_1: "Reliable Transfer Technology",
    brand_static_tagline_2: "For Critical Power Systems",
    brand_circutor_tagline_1: "Energy Efficiency Solutions",
    brand_circutor_tagline_2: "For Electrical Systems",

    // BRAND DESCRIPTIONS
    brand_remingtons_description:
      "Providing reliable power protection and electrical solutions for business and industrial applications.",
    brand_salicru_description:
      "Delivering power quality, energy efficiency, and protection solutions for critical electrical systems.",
    brand_hoppecke_description:
      "Specializing in advanced battery systems and energy storage solutions for industrial applications.",
    brand_hwgroup_description:
      "Developing monitoring and measurement technologies for environmental and industrial applications.",
    brand_static_description:
      "Providing intelligent static transfer switch solutions for reliable power distribution.",
    brand_circutor_description:
      "Developing solutions for energy efficiency, power quality, and electrical measurement.",

    // BRAND BENEFITS
    benefit_reliable: "Reliable",
    benefit_performance: "Performance",
    benefit_high: "High",
    benefit_efficiency: "Efficiency",
    benefit_wide_range: "Wide Range",
    benefit_of_solutions: "Of Solutions",
    benefit_industrial: "Industrial",
    benefit_applications: "Applications",
    benefit_power: "Power",
    benefit_energy: "Energy",
    benefit_advanced: "Advanced",
    benefit_technology: "Technology",
    benefit_innovative: "Innovative",
    benefit_solutions: "Solutions",
    benefit_system: "System",
    benefit_monitoring: "Monitoring",
    benefit_tracking: "Tracking",
    benefit_visibility: "Visibility",
    benefit_smart: "Smart",
    benefit_management: "Management",
    benefit_systems: "Systems",
    benefit_modern: "Modern",
    benefit_infrastructure: "Infrastructure",
    benefit_electrical: "Electrical",
    benefit_measurement: "Measurement",

    // BRAND UI
    all_products_heading_brand: "Explore Our Products",
    brand_products_title: "Our Products",
    view_product: "View Product",
    no_search_results: "No search results found",
    no_category_results: "No products found in this category",

    // CTA
    cta_label: "LET'S BUILD TOGETHER",
    cta_title: "Ready to Grow Your Business with Integra?",
    cta_description:
      "From ideas to implementation, we are ready to be your trusted technology partner.",

    // CONTACT
    contact_label: "CONTACT US",
    contact_title: "Let's Work Together.",
    contact_description:
      "Have questions or want to discuss your business needs? Get in touch with us and let's start building something meaningful together.",
    contact_title_line1: "Let's Work",
    contact_title_line2: "Together.",
    email_address: "Email Address",
    enter_full_name: "Enter your full name",
    contact_email_placeholder: "Enter your email address",
    contact_message_placeholder: "Write your message here...",
    full_name: "Full Name",
    email: "Email Address",
    message: "Message",
    enter_name: "Enter your full name",
    enter_email: "Enter your email address",
    enter_message: "Write your message here...",
    send_message: "Send Message",
    company_name: "Company Name",
    inquiry_type: "Inquiry Type",
    whatsapp_number: "WhatsApp Number",
    select_inquiry: "Select Inquiry Type",
    general_inquiry: "General Inquiry",
    product_inquiry: "Product Inquiry",
    service_inquiry: "Service Inquiry",
    other_inquiry: "Other",
    security_notice: "Your information will be kept confidential.",
    message_sent: "Your message has been sent successfully.",

    // CONTACT PAGE - FULL LAYOUT
    contact_hero_title_line1: "Let's Connect",
    contact_hero_title_line2: "With Integra",
    contact_hero_description:
      "Have questions or need a reliable technology solution? Our team is ready to help you find the right solution for your business.",
    phone_number: "Phone Number",
    office_address: "Office Address",
    contact_working_hours: "Contact our team during business hours.",
    office_location_title: "Integra Office Location",
    our_office: "OUR OFFICE",
    get_directions: "Get Directions",
    send_us_message: "SEND US A MESSAGE",
    contact_form_title: "Tell Us About Your Needs",
    contact_form_description:
      "Complete the form below and our team will get in touch with you.",
    select_inquiry_type: "Select inquiry type",
    product_consultation: "Product Consultation",
    request_for_quotation: "Request for Quotation",
    product_order: "Product Order",
    partnership: "Partnership",
    message_sent_successfully: "Message submitted successfully!",
    message_success_description:
      "Thank you for contacting us. We appreciate your interest.",
    contact_security_notice:
      "Your information will be treated confidentially.",

    // FOOTER
    quick_links: "Quick Links",
    footer_tagline:
      "Your technology partner in creating meaningful solutions and real business impact.",
    privacy_policy: "Privacy Policy",
    terms: "Terms of Service",
    all_rights: "All rights reserved.",
    footer_contact: "Contact",

    // PARTNERS
    our_partners: "OUR PARTNERS",
    trusted_by_industry_leaders: "Trusted by Industry Leaders",
    together_with_our_trusted_partners:
      "Together with our trusted partners, we deliver reliable technology solutions for businesses and industries.",

    // GENERAL
    page_not_found: "Page not found.",
  },

  id: {
    // NAVBAR
    home: "Beranda",
    about: "Tentang Kami",
    products: "Produk",
    services: "Layanan",
    contact: "Hubungi Kami",

    // HERO
    hero_image_alt: "Tim teknologi Integra",
    hero_label: "INOVASI · STRATEGI · DAMPAK",
    hero_title_line1: "Teknologi",
    hero_title_line2: "Penggerak",
    hero_title_line3: "Bisnis Anda",
    hero_title: "Teknologi yang Menggerakkan Bisnis Anda",
    hero_description:
      "Menghubungkan teknologi, strategi, dan kebutuhan bisnis untuk menghadirkan solusi yang relevan dan berkelanjutan.",
    our_services: "Layanan Kami",
    contact_us: "Hubungi Kami",
    trusted_clients: "Klien Terpercaya",
    years_experience: "Tahun Pengalaman",
    projects_completed: "Proyek Selesai",

    // SERVICES
    services_label: "LAYANAN KAMI",
    services_title: "Solusi untuk Kebutuhan Anda.",
    services_description:
      "Kami menggabungkan teknologi, kreativitas, dan strategi untuk menciptakan solusi yang sesuai dengan kebutuhan setiap klien.",
    power_quality_audit: "Audit Kualitas Daya",
    power_quality_description:
      "Kegiatan yang dilakukan untuk mengetahui kondisi keamanan dan efisiensi suatu sistem kelistrikan.",
    electrical_documentation: "Dokumentasi Sistem Kelistrikan",
    electrical_documentation_description:
      "Kegiatan yang meliputi survei, pencatatan, pelabelan, dan pemetaan sistem kelistrikan.",
    maintenance: "Pemeliharaan",
    maintenance_description:
      "Kegiatan yang dilakukan untuk menjaga kondisi peralatan atau mengembalikannya ke kondisi operasional tertentu.",
    preventive_maintenance: "Pemeliharaan Preventif",
    preventive_description:
      "Layanan pemeliharaan yang dilakukan berdasarkan jadwal atau kriteria yang telah ditentukan.",
    corrective_maintenance: "Pemeliharaan Korektif",
    corrective_description:
      "Layanan pemeliharaan yang dilakukan setelah ditemukan kerusakan atau gangguan.",
    integrated_it: "Solusi TI Terintegrasi",
    integrated_it_description:
      "Mendukung infrastruktur, keamanan, dan pengelolaan TI untuk menunjang pertumbuhan bisnis Anda.",
    service_label: "LAYANAN",
    service_overview: "Gambaran Umum Layanan",
    about_this_service: "Tentang Layanan Ini",
    service_about_prefix: "Layanan",
    service_about_suffix:
      "merupakan bagian dari solusi Integra yang dapat disesuaikan dengan kebutuhan dan kondisi sistem setiap klien.",
    need_consultation: "Butuh Konsultasi?",
    consultation_description:
      "Diskusikan kebutuhan Anda bersama Tim Integra.",
    close_service_detail: "Tutup detail layanan",

    // ABOUT
    about_label: "TENTANG KAMI",
    about_title: "Tentang Integra",
    about_description_1:
      "PT Integra Gemilang Nusantara merupakan perusahaan yang berkomitmen menghadirkan solusi profesional dan inovatif untuk mendukung kebutuhan bisnis di era digital.",
    about_description_2:
      "Kami percaya bahwa teknologi, kreativitas, dan kolaborasi merupakan fondasi dalam mengembangkan solusi yang memberikan nilai nyata bagi pelanggan dan mitra kami.",
    about_hero_label: "TENTANG INTEGRA",
    about_hero_title: "Solusi Teknologi untuk Masa Depan yang Lebih Baik",
    about_hero_description:
      "Menghubungkan inovasi, keahlian, dan teknologi untuk menghadirkan solusi yang andal bagi bisnis dan industri.",
    about_company_label: "SIAPA KAMI",
    about_company_title: "Apa Itu Integra?",
    about_company_description:
      "PT Integra Gemilang Nusantara merupakan perusahaan solusi teknologi yang berkomitmen menyediakan produk dan layanan andal untuk kebutuhan bisnis dan industri.",
    about_company_description_2:
      "Melalui kolaborasi, inovasi, dan keahlian teknis, kami membantu klien membangun sistem yang efisien, berkelanjutan, dan dapat diandalkan.",
    about_benefit_1_title: "Solusi Inovatif",
    about_benefit_1_description:
      "Menghadirkan solusi teknologi yang menjawab perkembangan kebutuhan bisnis dan industri.",
    about_benefit_2_title: "Keahlian Profesional",
    about_benefit_2_description:
      "Didukung pengetahuan dan pengalaman teknis untuk memberikan solusi yang andal.",
    about_benefit_3_title: "Kemitraan Terpercaya",
    about_benefit_3_description:
      "Membangun hubungan jangka panjang melalui kolaborasi dan komitmen.",
    vision_label: "VISI KAMI",
    vision_title: "Visi Kami",
    vision_description:
      "Menjadi mitra teknologi terpercaya yang menghadirkan solusi inovatif, terintegrasi, dan berkelanjutan.",
    mission_label: "MISI KAMI",
    mission_title: "Misi Kami",
    mission_1:
      "Menyediakan produk dan solusi teknologi yang andal serta inovatif.",
    mission_2:
      "Memberikan layanan profesional yang memenuhi kebutuhan dan harapan pelanggan.",
    mission_3:
      "Membangun kemitraan jangka panjang melalui kepercayaan, kolaborasi, dan komitmen.",
    mission_4:
      "Terus meningkatkan kemampuan teknis dan kualitas layanan.",
    mission_5:
      "Berkontribusi terhadap perkembangan bisnis dan industri yang berkelanjutan melalui teknologi.",
    certification_label: "SERTIFIKASI KAMI",
    certification_title: "Komitmen terhadap Kualitas dan Keselamatan",
    certification_description:
      "Komitmen kami terhadap manajemen mutu, tanggung jawab lingkungan, serta kesehatan dan keselamatan kerja.",
    iso_9001: "Sistem Manajemen Mutu",
    iso_14001: "Sistem Manajemen Lingkungan",
    iso_45001: "Sistem Manajemen Kesehatan dan Keselamatan Kerja",

    // HALAMAN PRODUK
    our_technology_products: "PRODUK TEKNOLOGI KAMI",
    products_hero_title_line1: "Teknologi Andal",
    products_hero_title_line2: "Untuk Bisnis dan",
    products_hero_title_line3: "Industri",
    products_hero_description:
      "Temukan produk teknologi dan solusi terintegrasi yang andal untuk mendukung operasional bisnis serta kebutuhan industri Anda.",
    products_hero_image_alt: "Produk teknologi dan kelistrikan Integra",
    integrated_technology_solutions: "Solusi Teknologi Terintegrasi",
    power: "Daya",
    energy: "Energi",
    infrastructure: "Infrastruktur",
    monitoring: "Pemantauan",
    our_products: "PRODUK KAMI",
    explore_our: "Jelajahi",
    technology_brands: "Merek Teknologi",
    products_section_description:
      "Kami bekerja sama dengan merek teknologi global terpercaya untuk menyediakan produk dan solusi andal bagi kebutuhan kelistrikan, energi, dan industri.",
    salicru_brand_description:
      "Solusi teknologi asal Spanyol yang berfokus pada perlindungan daya, efisiensi energi, dan keandalan sistem kelistrikan.",
    remingtons_brand_description:
      "Solusi perlindungan daya dan kelistrikan untuk mendukung operasional bisnis dan industri.",
    hoppecke_brand_description:
      "Teknologi baterai canggih dan solusi penyimpanan energi untuk kebutuhan industri dan aplikasi kritis.",
    hwgroup_brand_description:
      "Solusi pemantauan dan pengukuran cerdas untuk sistem lingkungan dan industri.",
    static_brand_description:
      "Teknologi static transfer switch untuk mendukung distribusi daya yang andal dan berkelanjutan.",
    circutor_brand_description:
      "Solusi efisiensi energi, kualitas daya, dan pengukuran kelistrikan untuk instalasi modern.",
    power_protection: "Perlindungan Daya",
    power_solutions: "Solusi Daya",
    energy_storage: "Penyimpanan Energi",
    system_monitoring: "Pemantauan Sistem",
    technology: "Teknologi Kelistrikan",
    energy_management: "Manajemen Energi",
    integrated_solutions: "Solusi Terintegrasi",
    integrated_solutions_description:
      "Solusi teknologi lengkap yang dirancang untuk saling terhubung dan mendukung kebutuhan operasional Anda.",
    safe_and_reliable: "Aman dan Andal",
    safe_and_reliable_description:
      "Produk dan sistem andal yang dirancang untuk mendukung keselamatan, stabilitas, dan kelangsungan operasional.",
    efficient_and_optimal: "Efisien dan Optimal",
    efficient_and_optimal_description:
      "Teknologi yang membantu meningkatkan efisiensi energi dan mengoptimalkan kinerja sistem.",
    ready_to_grow: "Siap Berkembang",
    ready_to_grow_description:
      "Solusi fleksibel yang dapat menyesuaikan diri dengan perkembangan kebutuhan bisnis dan industri.",
    lets_work_together: "MARI BEKERJA SAMA",
    ready_to_build: "Siap Membangun",
    something_better: "Sesuatu yang Lebih Baik?",
    products_cta_description:
      "Temukan solusi teknologi yang tepat untuk kebutuhan bisnis dan industri Anda bersama Integra.",
    talk_to_our_team: "Hubungi Tim Kami",

    // TAMBAHAN TEKS DETAIL PRODUK
    product_unavailable_description:
      "Informasi produk yang Anda cari saat ini belum tersedia.",
    back_to_brand: "Kembali ke",
    view_specifications: "Lihat Spesifikasi",
    reliable_power: "Daya Andal",
    critical_applications: "Aplikasi Kritis",
    product: "Produk",
    specifications: "Spesifikasi",
    technical_information_about: "Informasi teknis mengenai",
    technical_information_description:
      "dapat dilihat pada bagian berikut.",
    designed_for: "Dirancang untuk",
    reliable_performance: "Performa Andal",
    product_features_description:
      "dirancang untuk memberikan performa andal dalam berbagai aplikasi yang membutuhkan keandalan tinggi.",
    suitable_for: "Cocok untuk",
    various_applications: "Berbagai Aplikasi",
    interested_in_this_product: "TERTARIK DENGAN PRODUK INI?",
    interested_in: "Tertarik dengan",
    contact_for_product_information:
      "Hubungi tim kami untuk mendapatkan informasi lebih lanjut mengenai produk dan spesifikasinya.",
    request_a_quote: "Minta Penawaran",
    discover_integra: "Kenali Integra",
    about_hero_image_alt: "Kegiatan operasional perusahaan Integra",

    // PRODUCTS
    products_label: "PRODUK KAMI",
    products_title: "Mitra Teknologi untuk Bisnis dan Industri.",
    products_description:
      "Jelajahi berbagai produk dan solusi teknologi dari merek terpercaya.",
    explore_products: "Jelajahi Produk",
    explore_brands: "Jelajahi Merek Kami",
    view_details: "Lihat Detail",
    view_all_products: "Lihat Semua Produk",
    search_products: "Cari produk...",
    all: "Semua",
    category: "Kategori",
    brand: "Merek",
    no_products: "Produk tidak ditemukan.",
    no_products_found: "Produk tidak ditemukan.",
    all_products_label: "SEMUA PRODUK",
    all_products_heading: "Jelajahi Produk Kami",
    find_solutions: "Temukan Solusi yang Tepat",
    search: "Cari",
    search_results_for: "Hasil pencarian untuk",
    reset_filters: "Atur Ulang Filter",
    change_search_or_category: "Coba ubah pencarian atau kategori",

    // PRODUCTS PREVIEW
    our_brands: "MEREK KAMI",
    technology_partners_title:
      "Mitra Teknologi untuk Bisnis dan Industri.",
    view_all_brands: "Lihat Semua Merek",
    technology_brand: "MEREK TEKNOLOGI",
    salicru_description:
      "Merek teknologi asal Spanyol yang berfokus pada kualitas daya, efisiensi energi, dan perlindungan sistem kelistrikan.",
    power_solutions_brand: "MEREK SOLUSI DAYA",
    remingtons_description:
      "Merek yang menyediakan solusi teknologi dan kelistrikan untuk mendukung keandalan sistem bisnis dan industri.",
    explore_our_brands: "JELAJAHI MEREK KAMI",
    brand_portfolio: "PORTOFOLIO MEREK",
    brand_portfolio_description:
      "Temukan berbagai merek dan solusi kami untuk mendukung kebutuhan teknologi, kelistrikan, dan operasional bisnis.",
    explore_brand: "Jelajahi Merek",

    // PRODUCT DETAIL
    product_not_found: "Produk Tidak Ditemukan",
    back_to_products: "Kembali ke Produk",
    technical_specifications: "Spesifikasi Teknis",
    product_specifications: "Spesifikasi Produk",
    key_features: "Fitur Utama",
    applications: "Aplikasi",
    inquire_order: "Tanyakan / Pesan Produk",
    product_features: "Fitur Produk",
    product_applications: "Aplikasi Produk",
    close_product_details: "Tutup Detail Produk",

    // BRAND PRODUCTS
    brand_not_found: "Merek Tidak Ditemukan",
    brand_unavailable: "Informasi merek saat ini tidak tersedia",
    brand_highlight: "Keunggulan Merek",
    request_consultation: "Ajukan Konsultasi",
    explore_all_products: "Jelajahi Semua Produk",
    all_products: "Semua Produk",
    brand_products_unavailable: "Produk merek ini saat ini tidak tersedia",
    no_brand_products: "Belum ada produk untuk merek ini",
    reset_filters_brand: "Atur Ulang Filter",
    close: "Tutup",

    // BRAND TAGLINES
    brand_remingtons_tagline_1: "Solusi Daya Andal",
    brand_remingtons_tagline_2: "Untuk Bisnis dan Industri",
    brand_salicru_tagline_1: "Solusi Kualitas Daya",
    brand_salicru_tagline_2: "Untuk Aplikasi Kritis",
    brand_hoppecke_tagline_1: "Teknologi Baterai Canggih",
    brand_hoppecke_tagline_2: "Untuk Penyimpanan Energi Andal",
    brand_hwgroup_tagline_1: "Solusi Pemantauan Cerdas",
    brand_hwgroup_tagline_2: "Untuk Lingkungan Terhubung",
    brand_static_tagline_1: "Teknologi Pemindahan Daya Andal",
    brand_static_tagline_2: "Untuk Sistem Daya Kritis",
    brand_circutor_tagline_1: "Solusi Efisiensi Energi",
    brand_circutor_tagline_2: "Untuk Sistem Kelistrikan",

    // BRAND DESCRIPTIONS
    brand_remingtons_description:
      "Menyediakan solusi perlindungan daya dan kelistrikan yang andal untuk kebutuhan bisnis dan industri.",
    brand_salicru_description:
      "Menghadirkan solusi kualitas daya, efisiensi energi, dan perlindungan untuk sistem kelistrikan kritis.",
    brand_hoppecke_description:
      "Berfokus pada sistem baterai canggih dan solusi penyimpanan energi untuk aplikasi industri.",
    brand_hwgroup_description:
      "Mengembangkan teknologi pemantauan dan pengukuran untuk kebutuhan lingkungan dan industri.",
    brand_static_description:
      "Menyediakan solusi static transfer switch cerdas untuk distribusi daya yang andal.",
    brand_circutor_description:
      "Mengembangkan solusi efisiensi energi, kualitas daya, dan pengukuran kelistrikan.",

    // BRAND BENEFITS
    benefit_reliable: "Andal",
    benefit_performance: "Performa",
    benefit_high: "Tinggi",
    benefit_efficiency: "Efisiensi",
    benefit_wide_range: "Beragam",
    benefit_of_solutions: "Solusi",
    benefit_industrial: "Industri",
    benefit_applications: "Aplikasi",
    benefit_power: "Daya",
    benefit_energy: "Energi",
    benefit_advanced: "Canggih",
    benefit_technology: "Teknologi",
    benefit_innovative: "Inovatif",
    benefit_solutions: "Solusi",
    benefit_system: "Sistem",
    benefit_monitoring: "Pemantauan",
    benefit_tracking: "Pelacakan",
    benefit_visibility: "Visibilitas",
    benefit_smart: "Cerdas",
    benefit_management: "Pengelolaan",
    benefit_systems: "Sistem",
    benefit_modern: "Modern",
    benefit_infrastructure: "Infrastruktur",
    benefit_electrical: "Kelistrikan",
    benefit_measurement: "Pengukuran",

    // BRAND UI
    all_products_heading_brand: "Jelajahi Produk Kami",
    brand_products_title: "Produk Kami",
    view_product: "Lihat Produk",
    no_search_results: "Hasil pencarian tidak ditemukan",
    no_category_results: "Tidak ada produk dalam kategori ini",

    // CTA
    cta_label: "MARI BANGUN BERSAMA",
    cta_title: "Siap Mengembangkan Bisnis Anda Bersama Integra?",
    cta_description:
      "Dari ide hingga implementasi, kami siap menjadi mitra teknologi terpercaya Anda.",

    // CONTACT
    contact_label: "HUBUNGI KAMI",
    contact_title: "Mari Bekerja Sama.",
    contact_description:
      "Punya pertanyaan atau ingin mendiskusikan kebutuhan bisnis Anda? Hubungi kami dan mari mulai membangun sesuatu yang bermakna bersama.",
    contact_title_line1: "Mari Bekerja",
    contact_title_line2: "Bersama Kami.",
    email_address: "Alamat Email",
    enter_full_name: "Masukkan nama lengkap Anda",
    contact_email_placeholder: "Masukkan alamat email Anda",
    contact_message_placeholder: "Tuliskan pesan Anda di sini...",
    full_name: "Nama Lengkap",
    email: "Alamat Email",
    message: "Pesan",
    enter_name: "Masukkan nama lengkap Anda",
    enter_email: "Masukkan alamat email Anda",
    enter_message: "Tulis pesan Anda di sini...",
    send_message: "Kirim Pesan",
    company_name: "Nama Perusahaan",
    inquiry_type: "Jenis Pertanyaan",
    whatsapp_number: "Nomor WhatsApp",
    select_inquiry: "Pilih Jenis Pertanyaan",
    general_inquiry: "Pertanyaan Umum",
    product_inquiry: "Pertanyaan Produk",
    service_inquiry: "Pertanyaan Layanan",
    other_inquiry: "Lainnya",
    security_notice: "Informasi Anda akan dijaga kerahasiaannya.",
    message_sent: "Pesan Anda berhasil dikirim.",

    // HALAMAN KONTAK - LAYOUT LENGKAP
    contact_hero_title_line1: "Mari Terhubung",
    contact_hero_title_line2: "Bersama Integra",
    contact_hero_description:
      "Memiliki pertanyaan atau membutuhkan solusi teknologi yang andal? Tim kami siap membantu menemukan solusi yang tepat untuk kebutuhan bisnis Anda.",
    phone_number: "Nomor Telepon",
    office_address: "Alamat Kantor",
    contact_working_hours: "Hubungi tim kami pada jam operasional.",
    office_location_title: "Lokasi Kantor Integra",
    our_office: "KANTOR KAMI",
    get_directions: "Petunjuk Arah",
    send_us_message: "KIRIM PESAN KEPADA KAMI",
    contact_form_title: "Ceritakan Kebutuhan Anda",
    contact_form_description:
      "Lengkapi formulir berikut dan tim kami akan segera menghubungi Anda.",
    select_inquiry_type: "Pilih jenis kebutuhan",
    product_consultation: "Konsultasi Produk",
    request_for_quotation: "Permintaan Penawaran Harga",
    product_order: "Pemesanan Produk",
    partnership: "Kerja Sama",
    message_sent_successfully: "Pesan berhasil dikirim!",
    message_success_description:
      "Terima kasih telah menghubungi kami. Kami menghargai ketertarikan Anda.",
    contact_security_notice:
      "Informasi Anda akan dijaga kerahasiaannya.",

    // FOOTER
    quick_links: "Tautan Cepat",
    footer_tagline:
      "Mitra teknologi Anda dalam menciptakan solusi bermakna dan dampak nyata bagi bisnis.",
    privacy_policy: "Kebijakan Privasi",
    terms: "Ketentuan Layanan",
    all_rights: "Hak cipta dilindungi.",
    footer_contact: "Kontak",

    // PARTNERS
    our_partners: "MITRA KAMI",
    trusted_by_industry_leaders: "Dipercaya oleh Para Pemimpin Industri",
    together_with_our_trusted_partners:
      "Bersama mitra terpercaya, kami menghadirkan solusi teknologi yang andal untuk bisnis dan industri.",

    // GENERAL
    page_not_found: "Halaman tidak ditemukan.",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const savedLanguage = localStorage.getItem("integra-language");

    return savedLanguage === "en" || savedLanguage === "id"
      ? savedLanguage
      : "id";
  });

  const setLanguage = (newLanguage) => {
    if (!["id", "en"].includes(newLanguage)) return;

    localStorage.setItem("integra-language", newLanguage);
    setLanguageState(newLanguage);
    document.documentElement.lang = newLanguage;
  };

  const t = (key) => {
    const translated =
      translations[language]?.[key] ??
      translations.en[key];

    // Jangan tampilkan nama key internal sebagai teks di website.
    if (translated !== undefined && translated !== null) return translated;

    if (import.meta.env.DEV) {
      console.warn(`[i18n] Missing translation key: "${key}"`);
    }

    return "";
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
