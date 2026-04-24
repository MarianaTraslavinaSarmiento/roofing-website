// Main JavaScript for Roofing Company Website

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header & Scroll Effects
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Project Data
    const projects = [];

    // --- HERO PROJECT: Roof 16 (res-16) ---
    projects.push({
        id: 'res-16',
        category: 'residential',
        name: 'The Heritage Collection: Dimensional Shingle Architecture',
        alt: 'Residential architectural shingle roofing in South Florida - Roof 16',
        title: 'The Heritage Collection: Dimensional Shingle Architecture',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Layered protection. Clean finish. Proven performance.</p>
                <p>This Heritage Collection showcase features an architectural asphalt shingle roofing system with dimensional layering and a warm, multi-tone finish. Every ridge cap and transition is precisely installed to ensure uniform alignment and structural consistency tailored for high-end South Florida residences.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">System Advantages:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Multi-layer dimensional asphalt construction</li>
                    <li>Enhanced structural depth and architectural texture</li>
                    <li>Precision-aligned shadow lines</li>
                    <li>Hurricane-rated multi-point fastening</li>
                    <li>Low-maintenance performance surfacing</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof16.jpg',
        images: [
            'images/Roof16.jpg',
            'images/Roof12.jpg',
            'images/Roof14.jpg',
            'images/Roof15.jpg',
            'images/Roof13.jpg'
        ],
        imageAlts: [
            'Residential shingle roofing South Florida - Architectural asphalt installation',
            'Architectural asphalt shingles installation with dimensional layering in Miami',
            'Roof replacement contractor Miami - Precision shingle alignment',
            'Hurricane resistant shingle roof Florida - Secure fastening system',
            'Detailed ridge cap installation on residential shingle roofing- South Florida'
        ]
    });


    // --- HERO PROJECT: Roof 42 (res-42) ---
    projects.push({
        id: 'res-42',
        category: 'residential',
        name: 'The Designer Collection: Smooth Slate Concrete Tile',
        alt: 'Modern flat concrete tile roofing installation with clean symmetry - Roof 42',
        title: 'The Designer Collection: Smooth Slate Concrete Tile',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Structured lines. Clean symmetry. Refined slate finish.</p>
                <p>This flat concrete tile system from our Designer Collection features a smooth, slate-style profile that emphasizes horizontal symmetry and clean gables. Precision ridge and hip detailing ensure a balanced architectural appearance while providing a dense, high-impact roofing structure.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Design Highlights:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Smooth-profile high-density concrete tiles</li>
                    <li>Architectural slate-style aesthetics</li>
                    <li>Precision hip and ridge transition symmetry</li>
                    <li>Enhanced structural wind protection</li>
                    <li>Low-maintenance high-impact performance</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof42.jpg',
        images: [
            'images/Roof42.jpg',
            'images/Roof43.jpg',
            'images/Roof44.mp4'
        ],
        imageAlts: [
            'Modern flat tile roofing - Architectural slate-style concrete tile',
            'Clean symmetrical roof alignment on modern residential flat tile system',
            'Drone showcase of contemporary flat tile roofing installation in South Florida'
        ]
    });


    // --- HERO PROJECT: Roof 22 (res-22) ---
    projects.push({
        id: 'res-22',
        category: 'residential',
        name: 'The Coastline Series: Waterfront Standing Seam Precision',
        alt: 'Waterfront coastal standing seam metal roof installation in South Florida - Roof 22',
        title: 'The Coastline Series: Waterfront Standing Seam Precision',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Engineered for waterfront performance. Pure metallic strength.</p>
                <p>This waterfront residence showcase features our Coastline Series concealed-fastener standing seam metal roof system. Precision-formed vertical panels and reinforced ridge detailing provide extreme structural integrity while maintaining a clean, modern profile optimized for harsh coastal exposure.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Performance Specs:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-wind coastal-rated metal alloy</li>
                    <li>Concealed fastener moisture protection</li>
                    <li>Corrosion-resistant vertical panel engineering</li>
                    <li>Minimal modern architectural profile</li>
                    <li>Refined coastal aesthetic with precision ridges</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof22.jpg',
        images: ['images/Roof22.jpg'],
        imageAlts: ['High-performance waterfront metal roofing installation with concealed fasteners in South Florida']
    });



    // --- HERO PROJECT: Roof 39 (res-39) ---
    projects.push({
        id: 'res-39',
        category: 'residential',
        name: 'The Obsidian Series: Matte Black Architectural Metal',
        alt: 'High-end dark matte standing seam metal roofing installation in South Florida - Roof 39',
        title: 'The Obsidian Series: Matte Black Architectural Metal',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Bold. Modern. Absolute Protection.</p>
                <p>This "Obsidian Series" installation features vertically aligned panels in a striking matte black finish. The concealed fastener system and precision ridge detailing create a seamless architectural shield, providing an ultra-modern aesthetic for South Florida's most forward-thinking homes.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Technical Specifications:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Ultra-matte architecturally graded finish</li>
                    <li>Strong interlocking seam security</li>
                    <li>High-wind uplift resistance and coastal durability</li>
                    <li>Symmetrical geometry for modern rooflines</li>
                    <li>Concealed fastener technology for zero-penetration security</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof39.jpg',
        images: [
            'images/Roof39.jpg',
            'images/Roof41.jpg',
            'images/Roof45.jpg',
            'images/Roof40.jpg'
        ],
        imageAlts: [
            'Dark standing seam metal roof South Florida - Bold matte architectural finish',
            'Precision interlocking seams on residential metal roofing system',
            'Modern high-contrast metal roof installation with clean geometry',
            'Structural alignment and edge detailing on dark standing seam metal roof'
        ]
    });

    // --- #1 HERO PROJECT: Roof 46 (res-46) — Flagship Estate Aerial ---
    projects.push({
        id: 'res-46',
        category: 'residential',
        name: 'The Manor Series: Luxury Barrel Tile Architecture',
        alt: 'Expansive luxury manor estate with luxury barrel tile roofing, pool and manicured grounds - South Florida',
        title: 'The Manor Series: Luxury Barrel Tile Architecture',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Timeless Mediterranean elegance. Structural scale. Uncompromising quality.</p>
                <p>This sprawling residential estate showcases a masterpiece of tile roofing. Utilizing high-profile luxury barrel tiles, this installation provides deep architectural texture and a grand aesthetic that complements the property's massive scale and sophisticated design.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Architectural Highlights:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-profile terracotta-blend concrete tiles</li>
                    <li>Precision-layered hip and ridge detailing</li>
                    <li>Advanced hurricane-rated multi-layer underlayment</li>
                    <li>Symmetrical layout across complex roof geometry</li>
                    <li>Enhanced structural depth and property value</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof46.jpg',
        images: [
            'images/Roof46.jpg',
            'images/Roof47.jpg',
            'images/Roof48.mp4'
        ],
        imageAlts: [
            'Luxury estate aerial — barrel tile roofing across multi-wing manor with pool',
            'Detailed architectural tile ridge alignment on luxury manor',
            'Full project cinematic showcase video'
        ]
    });



    // --- TOP HERO PROJECT: Roof 50 (res-50) ---
    projects.push({
        id: 'res-50',
        category: 'residential',
        name: 'The Estate Collection: Waterfront Standing Seam Metal',
        alt: 'Stunning waterfront estate with residential standing seam metal roof in South Florida - Roof 50',
        title: 'The Estate Collection: Waterfront Standing Seam Metal',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Elite waterfront precision. Sleek architectural lines. Master-level performance.</p>
                <p>This flagship project features our premier standing seam metal roofing system installed on an expansive waterfront estate. The vertical panels and concealed fasteners create a sharp, sophisticated profile that defines modern luxury while providing the highest level of structural protection in South Florida.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Premium Series Benefits:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-gloss solar-reflective architectural finish</li>
                    <li>Concealed-fastener system for ultimate moisture protection</li>
                    <li>Reinforced coastal-grade structural engineering</li>
                    <li>Symmetrical ridge and peak detailing</li>
                    <li>Lifetime durability for elite residential properties</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof50.jpg',
        images: [
            'images/Roof50.jpg',
            'images/Roof49.jpg',
            'images/Roof51.jpg',
            'images/Roof52.jpg'
        ],
        imageAlts: [
            'Masterpiece waterfront standing seam metal roof installation - South Florida',
            'Aerial view of precision-aligned architectural metal panels',
            'Detailed ridge and valley transition on high-end estate',
            'Clean structural lines and modern roofing finish'
        ]
    });


    // --- TOP HERO PROJECT: Roof 90 (res-90) ---
    projects.push({
        id: 'res-90',
        category: 'residential',
        name: 'The Arctic Series: White Standing Seam Precision',
        alt: 'Stunning white standing seam metal roof on a modern residential home - Roof 90',
        title: 'The Arctic Series: White Standing Seam Precision',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Clean geometry. Energy efficiency. Absolute modernism.</p>
                <p>Part of our Arctic Series, this project showcases the power of high-performance white standing seam metal. The solar-reflective finish drastically reduces cooling costs while providing a sharp, ultra-clean aesthetic that defines contemporary Florida beach-style architecture.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Modern Advantages:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-efficiency solar reflective coating</li>
                    <li>Concealed fastener seam technology</li>
                    <li>Sleek vertical panel profile</li>
                    <li>Precision-formed ridge and transition caps</li>
                    <li>Extreme corrosion resistance for coastal environments</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof90.jpg',
        images: [
            'images/Roof85.jpg',
            'images/Roof86.jpg',
            'images/Roof87.jpg',
            'images/Roof88.jpg',
            'images/Roof89.jpg',
            'images/Roof90.jpg'
        ],
        imageAlts: [
            'Precision-installed white standing seam metal roof panels',
            'Aerial detail of white metal transition and ridge work',
            'Symmetrical modern roofing layout on South Florida home',
            'Structural alignment and edge finishing on white metal roof',
            'Modern architectural roofing profile with clean lines',
            'Completed Arctic Series standing seam metal roof installation'
        ]
    });

    // --- HERO PROJECT: Roof 67 (res-67) ---
    projects.push({
        id: 'res-67',
        category: 'residential',
        name: 'Premium Residential Roofing System',
        alt: 'Premium residential roofing installation in South Florida - Roof 67',
        title: 'Premium Residential Roofing System',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Superior craftsmanship. Lasting durability. Elegant finish.</p>
                <p>This residential project demonstrates our expert-level roofing services in South Florida. We utilize hurricane-rated materials and precise layout techniques to provide a roofing system that is both visually stunning and structurally impervious to the elements.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Installation Details:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-profile structural integrity</li>
                    <li>Dimensional architectural layout</li>
                    <li>Symmetrical ridge and hip detailing</li>
                    <li>Weather-sealed fastening transitions</li>
                    <li>Long-term performance guarantee</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof67.jpg',
        images: [
            'images/Roof67.jpg',
            'images/Roof68.jpg'
        ],
        imageAlts: [
            'Premium residential roofing installation - South Florida',
            'Architectural roofing detail and structural finish - Roof 68'
        ]
    });

    // --- HERO PROJECT: Roof 1 (res-1) ---
    projects.push({
        id: 'res-1',
        category: 'residential',
        name: 'The Galvalume Series: Vertical Standing Seam Metal',
        alt: 'High-performance residential standing seam metal roof installation in South Florida - Roof 1',
        title: 'The Galvalume Series: Vertical Standing Seam Metal',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Engineering strength. Vertical precision. Lifetime protection.</p>
                <p>This classic standing seam metal installation utilizes premium Galvalume steel panels with a concealed fastener system. Engineered specifically for South Florida's hurricane-prone environment, this system provides absolute moisture protection and superior wind uplift resistance while maintaining a sharp, modern appearance.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Technical Integration:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-grade Galvalume architectural steel</li>
                    <li>Concealed fastener vertical panel alignment</li>
                    <li>Integrated hurricane-resistant structural seals</li>
                    <li>Superior thermal reflectivity for energy efficiency</li>
                    <li>Advanced corrosion-resistant coastal coating</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof1.jpg',
        images: [
            'images/Roof1.jpg',
            'images/Roof2.jpg',
            'images/Roof3.jpg',
            'images/Roof4.jpg'
        ],
        imageAlts: [
            'Precision standing seam metal roof installation - South Florida',
            'Detailed ridge and panel alignment on residential metal roof',
            'Structural integrity and modern finish on Galvalume roofing',
            'Full project overview of residential metal roofing masterwork'
        ]
    });



    // --- TOP HERO PROJECT: Roof 136 video (res-136) ---
    projects.push({
        id: 'res-136',
        category: 'residential',
        name: 'The Prestige Series: Architectural Roofing Showcase',
        alt: 'Luxury residential roofing project showcase video - Roof 136',
        title: 'The Prestige Series: Architectural Roofing Showcase',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Cinematic quality. Elite craftsmanship. Complete project showcase.</p>
                <p>This Prestige Series video showcases the full scope of a high-end residential roofing installation. Experience the precision, scale, and craftsmanship of our elite roofing systems from a cinematic perspective, highlighting every ridge transition, tile alignment, and structural detail that sets Alejandro's Roofing apart.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Project Highlights:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Full cinematic project documentation</li>
                    <li>Aerial and ground-level coverage</li>
                    <li>Ridge, hip, and valley detail showcase</li>
                    <li>Complete installation sequence</li>
                    <li>Elite residential craftsmanship on display</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof136.mp4',
        images: [
            'images/Roof136.mp4'
        ],
        imageAlts: [
            'Cinematic showcase video of premium residential roofing installation - Roof 136'
        ]
    });


    // --- TOP HERO PROJECT: Roof 135 (res-135) ---
    projects.push({
        id: 'res-135',
        category: 'residential',
        name: 'The Grandeur Series: High-Profile Barrel Tile',
        alt: 'Luxury residential home with high-profile barrel tile roofing - Roof 135',
        title: 'The Grandeur Series: High-Profile Barrel Tile',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Timeless elegance. Architectural grandeur. Uncompromising durability.</p>
                <p>This Grandeur Series installation features a classic high-profile barrel tile system that delivers iconic Mediterranean aesthetics with modern structural engineering. The layered S-profile tiles and precision ridge alignment create dramatic shadow lines and deep visual texture for South Florida's most distinguished estates.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Grandeur Series Highlights:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Classic high-profile S-curve barrel tile geometry</li>
                    <li>Full-mortar hurricane-rated ridge and hip installation</li>
                    <li>Advanced multi-layer underlayment moisture system</li>
                    <li>Superior airflow and thermal performance</li>
                    <li>Precision-aligned symmetrical layout</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof135.jpg',
        images: [
            'images/Roof135.jpg',
            'images/Roof134.jpg'
        ],
        imageAlts: [
            'High-profile barrel tile roofing hero shot - Roof 135',
            'Detailed ridge and tile alignment view - Roof 134'
        ]
    });




    // --- TOP HERO PROJECT: Roof 120 (res-120) ---
    projects.push({
        id: 'res-120',
        category: 'residential',
        name: 'The Diamond Collection: Modern Charcoal Architectural Tile',
        alt: 'Modern residential property with charcoal architectural tile roof and luxury poolside landscape - Roof 120',
        title: 'The Diamond Collection: Modern Charcoal Architectural Tile',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Modern contrast. Precision geometry. Integrated luxury.</p>
                <p>This entry in our Diamond Collection features a deep charcoal architectural tile system that creates a striking contrast with the home’s modern white facade and lush tropical landscaping. Each tile is precisely aligned to ensure a seamless, high-performance finish across multiple roof planes.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Elite Features:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-density moisture-resistant concrete tiles</li>
                    <li>Sleek flat-profile architectural design</li>
                    <li>Advanced heat-reflective coating</li>
                    <li>Precision-cut valley and ridge transitions</li>
                    <li>Hurricane-rated double-fastener security</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof120.jpg',
        images: [
            'images/Roof120.jpg',
            'images/Roof115.jpg',
            'images/Roof116.jpg',
            'images/Roof117.jpg',
            'images/Roof118.jpg',
            'images/Roof119.jpg'
        ],
        imageAlts: [
            'Modern charcoal tile roofing installation hero view - Roof 120',
            'Detailed architectural shingle finish - Roof 115',
            'Precision roofing layout - Roof 116',
            'Symmetrical ridge detailing - Roof 117',
            'Modern roof profile - Roof 118',
            'Architectural depth - Roof 119'
        ]
    });



    // --- TOP HERO PROJECT: Roof 99 (res-99) ---
    projects.push({
        id: 'res-99',
        category: 'residential',
        name: 'The Pinnacle Collection: Luxury Architectural Tile',
        alt: 'High-end residential property with luxury architectural tile roofing - Roof 99',
        title: 'The Pinnacle Collection: Luxury Architectural Tile',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Elite aesthetics. Structural mastery. Hurricane-rated excellence.</p>
                <p>This Pinnacle Collection showcase features a sophisticated high-profile architectural tile system. The installation emphasizes deep textures and symmetrical alignment, providing a grand visual scale while ensuring the highest level of moisture protection and wind resistance for South Florida's most prestigious residences.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Elite Series Specifications:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Multi-tone high-relief architectural tiles</li>
                    <li>Precision-engineered hip and ridge transitions</li>
                    <li>Advanced hurricane-rated structural fastening</li>
                    <li>Superior thermal performance and airflow design</li>
                    <li>Reinforced coastal-grade weather barrier</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof99.jpg',
        images: [
            'images/Roof99.jpg',
            'images/Roof100.jpg',
            'images/Roof101.jpg',
            'images/Roof102.jpg',
            'images/Roof103.jpg',
            'images/Roof104.jpg'
        ],
        imageAlts: [
            'Luxury architectural tile roofing hero shot - Roof 99',
            'Detailed drone view of high-profile tile alignment - Roof 100',
            'Clean structural lines and modern roofing finish - Roof 101',
            'Symmetrical tile layout on a multi-hip residential roof - Roof 102',
            'Architectural depth and texture on a premium estate - Roof 103',
            'Completed project overview of luxury tile installation - Roof 104'
        ]
    });


    // --- TOP HERO PROJECT: Roof 108 (res-108) ---
    projects.push({
        id: 'res-108',
        category: 'residential',
        name: 'The Bayside Collection: Mediterranean Blend Tile',
        alt: 'Waterfront residential property with Mediterranean blend barrel tile roofing - Roof 108',
        title: 'The Bayside Collection: Mediterranean Blend Tile',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Classic waterfront beauty. Deep textures. Permanent protection.</p>
                <p>This Bayside Collection project features a layered Mediterranean blend of high-profile barrel tiles. The complex color palette and high-relief texture provide amazing curb appeal for waterfront estates, while the multi-layer underlayment system ensures complete protection against coastal storm cycles.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">System Details:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Tri-tone Mediterranean clay-blend tiles</li>
                    <li>Full-mortar hurricane-rated installation</li>
                    <li>Advanced lead-free flashing transitions</li>
                    <li>Symmetrical ridge and bird-stop detailing</li>
                    <li>High-impact structural resilience</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof108.jpg',
        images: [
            'images/Roof108.jpg',
            'images/Roof109.jpg',
            'images/Roof110.jpg'
        ],
        imageAlts: [
            'Mediterranean blend tile roofing on waterfront estate',
            'Aerial view of multi-tone tile layout and symmetry',
            'Completed architectural tile finish on premium property'
        ]
    });


    // --- TOP HERO PROJECT: Roof 112 (res-112) ---
    projects.push({
        id: 'res-112',
        category: 'residential',
        name: 'The Zenith Collection: Architectural Tile Mastery',
        alt: 'High-end residential property with architectural tile roofing - Roof 112',
        title: 'The Zenith Collection: Architectural Tile Mastery',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Superior elevation. Unmatched durability. Master-level tile craftsmanship.</p>
                <p>This entry in our Zenith Collection represents the absolute peak of residential tile engineering. Featuring high-profile architectural tiles with a layered moisture-barrier system, this installation provides deep visual texture and a commanding presence for South Florida's most significant estates.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Architectural Specs:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-contour concrete architectural tiles</li>
                    <li>Symmetrical hip and gable alignment</li>
                    <li>Hurricane-rated multi-point fastening system</li>
                    <li>Integrated thermal-reflective underlayment</li>
                    <li>Bespoke ridge and peak detailing</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof112.jpg',
        images: [
            'images/Roof112.jpg',
            'images/Roof111.mp4'
        ],
        imageAlts: [
            'Architectural tile roofing hero shot - Roof 112',
            'Full project showcase and structural depth video - Roof 111'
        ]
    });



    // --- #2 HERO PROJECT: Roof 130 (res-130) — Premium Metal Estate Aerial ---
    projects.push({
        id: 'res-130',
        category: 'residential',
        name: 'The Apex Collection: Premium Standing Seam Metal Estate',
        alt: 'Premium multi-wing estate with standing seam metal roofing and pool - South Florida aerial',
        title: 'The Apex Collection: Premium Standing Seam Metal Estate',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Elevated craftsmanship. Structural precision. Lasting coastal performance.</p>
                <p>This Apex Collection project showcases a complete standing seam metal roofing installation on a sprawling multi-wing estate in South Florida. The precision panel alignment, symmetrical hip transitions, and reinforced underlayment system reflect our commitment to delivering a roofing system that is as visually commanding as it is structurally sound.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Apex Series Specifications:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Premium standing seam metal panel system</li>
                    <li>Precision-aligned hip, ridge, and valley transitions</li>
                    <li>Hurricane-rated multi-point fastening</li>
                    <li>Advanced multi-layer moisture protection barrier</li>
                    <li>Thermally efficient coastal-grade finish</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof130.jpg',
        images: [
            'images/Roof130.jpg',
            'images/Roof131.jpg',
            'images/Roof132.jpg',
            'images/Roof133.jpg'
        ],
        imageAlts: [
            'Aerial view of premium multi-wing estate with standing seam metal roof and pool',
            'Detailed panel and ridge alignment view - Roof 131',
            'Symmetrical metal panel layout on completed estate - Roof 132',
            'Full project overview of standing seam metal installation - Roof 133'
        ]
    });



    // --- HERO PROJECT: Roof 53 (res-53) ---
    projects.push({
        id: 'res-53',
        category: 'residential',
        name: 'Modern Standing Seam Metal Roofing',
        alt: 'Matte black modern standing seam metal roof installation in South Florida',
        title: 'Modern Standing Seam Metal Roofing',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Bold design. Engineered performance.</p>
                <p>This residential installation features a concealed-fastener standing seam metal system in a matte black architectural finish. Precision-formed vertical panels run cleanly from ridge to eave, creating strong visual lines and enhanced structural integrity.</p>
                <p>Designed for high-wind and coastal environments, this system provides long-term durability with a modern aesthetic edge.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Standing seam systems provide:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Concealed fastener protection</li>
                    <li>Superior wind uplift resistance</li>
                    <li>Corrosion-resistant performance</li>
                    <li>Long service lifespan</li>
                    <li>Clean, contemporary architectural lines</li>
                </ul>

                <p style="font-style: italic; border-top: 1px solid #eee; padding-top: 1.5rem; margin-top: 1.5rem;">Each panel is carefully aligned across ridges, hips, and valleys to maintain consistent seam spacing and a seamless finished appearance.</p>
            </div>
        `,
        thumbnail: 'images/Roof53.jpg',
        images: [
            'images/Roof53.jpg',
            'images/Roof56.jpg',
            'images/Roof53.jpg',
            'images/Roof57.jpg',
            'images/Roof54.jpg',
            'images/Roof56.jpg',
            'images/Roof55.jpg',
            'images/Roof59.mp4'
        ],
        imageAlts: [
            'Modern matte black standing seam metal roof installation',
            'Precision formed vertical panels on modern metal roofing system',
            'Symmetrical ridge to eave panel layout on matte black metal roof',
            'Architectural metal roof detailing on modern residential home',
            'High-wind resistant standing seam metal roof South Florida',
            'Concealed fastener metal roofing system for contemporary homes',
            'Durable coastal metal roof installation with clean visual lines',
            'Drone video showcase of modern standing seam metal roofing project'
        ]
    });


    // --- HERO PROJECT: Roof 28 (res-28) ---
    projects.push({
        id: 'res-28',
        category: 'residential',
        name: 'Clay Barrel Tile Roofing',
        alt: 'High-end terracotta clay barrel tile roofing installation in South Florida',
        title: 'Clay Barrel Tile Roofing',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Timeless design. Structural durability. Coastal performance.</p>
                <p>This home features terracotta clay barrel tiles installed across a multi-hip roof structure. The curved S-profile tiles create natural depth and shadow lines while delivering long-term weather resistance and architectural distinction. The dimensional layout enhances curb appeal while reinforcing the structural integrity of the roofing system.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Clay barrel tile roofing provides:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Exceptional longevity</li>
                    <li>Superior heat and UV resistance</li>
                    <li>Strong wind performance</li>
                    <li>Low maintenance durability</li>
                    <li>Distinct Mediterranean architectural character</li>
                </ul>

                <p style="font-style: italic; border-top: 1px solid #eee; padding-top: 1.5rem; margin-top: 1.5rem;">Each tile is individually positioned and secured to maintain alignment across hips, ridges, valleys, and slope transitions, ensuring a cohesive and resilient finished system.</p>
            </div>
        `,
        thumbnail: 'images/Roof28.jpg',
        images: [
            'images/Roof28.jpg',
            'images/Roof27.jpg',
            'images/Roof25.jpg'
        ],
        imageAlts: [
            'Clay barrel tile roofing - Classic terracotta S-profile installation',
            'Detailed ridge and valley alignment on luxury clay tile roof',
            'Symmetrical clay barrel tile layout on a multi-hip residential roof structure'
        ]
    });



    // --- HERO PROJECT: Roof 68 (res-68) ---
    projects.push({
        id: 'res-68',
        category: 'residential',
        name: 'High-End Residential Roofing Project',
        alt: 'High-end residential roofing installation in South Florida - Roof 68',
        title: 'High-End Residential Roofing Project',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Precision engineering. Modern protection. Refined aesthetics.</p>
                <p>This project highlight showcases a high-end residential roofing installation tailored for South Florida's coastal environment. The focus was on achieving a perfect balance between sleek modern aesthetics and rigorous structural performance, ensuring the property is protected against extreme weather while maintaining a premium appearance.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Project Highlights:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-performance weather barrier system</li>
                    <li>Precision-aligned architectural details</li>
                    <li>Hurricane-resistant structural fastening</li>
                    <li>Modern, multi-dimensional finish</li>
                    <li>Dedicated quality control at every phase</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof68.jpg',
        images: [
            'images/Roof68.jpg',
            'images/Roof69.jpg'
        ],
        imageAlts: [
            'High-end residential roofing hero shot - Roof 68',
            'Symmetrical roofing finish and detailed layout - Roof 69'
        ]
    });


    // --- TOP HERO PROJECT: Roof 94 (res-94) ---
    projects.push({
        id: 'res-94',
        category: 'residential',
        name: 'The Estate Series: Architectural Gray Tile Architecture',
        alt: 'Luxury architectural gray tile roofing installation in South Florida - Roof 94',
        title: 'The Estate Series: Architectural Gray Tile Architecture',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Structural precision. Innovative design. Hurricane-rated performance.</p>
                <p>This project highlights our expertise in high-end tile roofing, combining modern architectural design with the structural resilience required for South Florida's coastal climate. The architectural gray finish provides deep shadow lines and a premium finish that stands the test of time.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Project Highlights:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-performance weather-resistant materials</li>
                    <li>Symmetrical architectural layout and alignment</li>
                    <li>Advanced hurricane-rated fastening systems</li>
                    <li>Modern, multi-dimensional structural finish</li>
                    <li>Lifetime durability focus and precision craftsmanship</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof94.jpg',
        images: [
            'images/Roof94.jpg',
            'images/Roof93.jpg',
            'images/Roof92.mp4'
        ],
        imageAlts: [
            'Modern gray tile roofing hero shot - Roof 94',
            'Detailed view of architectural tile installation - Roof 93',
            'Project overview and structural showcase video - Roof 92'
        ]
    });

    // --- TOP HERO PROJECT: Roof 124 (res-124) ---
    projects.push({
        id: 'res-124',
        category: 'residential',
        name: 'The Crest Collection: Modern High-Impact Tile',
        alt: 'Modern residential home with high-impact architectural tile roofing - Roof 124',
        title: 'The Crest Collection: Modern High-Impact Tile',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Superior protection. Modern symmetry. Hurricane-rated performance.</p>
                <p>This entry in our Crest Collection features a high-impact architectural tile system. The installation focuses on clean geometric lines and advanced moisture protection, ensuring a high-performance finish that complements modern residential architecture while providing elite-level durability for South Florida's coastal conditions.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Modern Tile Advantages:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-density coastal-grade concrete construction</li>
                    <li>Symmetrical interlock system for superior wind uplift</li>
                    <li>Precision-cut gable and ridge transitions</li>
                    <li>Advanced thermal-reflective surface coating</li>
                    <li>Multi-layer hurricane-rated moisture barrier</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof124.jpg',
        images: [
            'images/Roof124.jpg',
            'images/Roof121.jpg',
            'images/Roof122.jpg',
            'images/Roof123.jpg'
        ],
        imageAlts: [
            'Modern high-impact tile roofing hero shot - Roof 124',
            'Detailed architectural tile finish - Roof 121',
            'Drone view of roofing alignment and precision - Roof 122',
            'Symmetrical ridge detailing on completed tile project - Roof 123'
        ]
    });


    // --- HERO PROJECT: Roof 34 (res-34) ---
    projects.push({
        id: 'res-34',
        category: 'residential',
        name: 'The Coastal Series: Vibrant Standing Seam Architecture',
        alt: 'High-performance coastal standing seam metal roofing installation in South Florida - Roof 34',
        title: 'The Coastal Series: Vibrant Standing Seam Architecture',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Striking aesthetics. Superior coastal performance.</p>
                <p>Designed for impact and durability, this "Coastal Series" metal roof features vibrant turquoise panels with raised interlocking seams. The precision-engineered system is built to withstand extreme tropical weather while making a bold architectural statement on high-end coastal properties.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Core Advantages:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-impact UV-resistant coastal coating</li>
                    <li>Hidden fastener protection against salt-air corrosion</li>
                    <li>Exceptional wind uplift performance (Hurricane rated)</li>
                    <li>Precision ridge and hip transitions for complex geometry</li>
                    <li>Innovative modern design with structural integrity</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof34.jpg',
        images: [
            'images/Roof34.jpg',
            'images/Roof35.jpg',
            'images/Roof36.jpg',
            'images/Roof37.jpg'
        ],
        imageAlts: [
            'Coastal standing seam metal roof South Florida - Engineered architectural performance',
            'Custom interlocking Seams on multi-hip residential metal roofing system',
            'Vibrant coastal finish on high-impact metal roof installation',
            'Precision ridge transitions and panel alignment on a Florida estate'
        ]
    });

    // --- TOP HERO PROJECT: Roof 77 (res-77) ---
    projects.push({
        id: 'res-77',
        category: 'residential',
        name: 'The Mediterranean Villa: Red Clay Tile Masterpiece',
        alt: 'Luxury Mediterranean villa with high-profile red clay tile roofing in South Florida - Roof 77',
        title: 'The Mediterranean Villa: Red Clay Tile Masterpiece',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Vibrant tradition. Architectural depth. Coastal resilience.</p>
                <p>This high-impact project utilizes premium high-profile S-tiles in a vibrant Mediterranean red. The installation provides dramatic architectural shadows and a timeless aesthetic, perfectly suited for elite South Florida residential architecture and built to withstand the harshest tropical conditions.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Project Highlights:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Traditional high-profile barrel tile geometry</li>
                    <li>Premium S-tile moisture management</li>
                    <li>Exceptional thermal performance and airflow</li>
                    <li>Symmetrical hip and peak detailing</li>
                    <li>Reinforced structural fastening system</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof77.jpg',
        images: [
            'images/Roof77.jpg',
            'images/Roof79.jpg',
            'images/Roof80.jpg',
            'images/Roof78.mp4'
        ],
        imageAlts: [
            'Vibrant red clay tile roofing on luxury Mediterranean villa',
            'Detailed drone view of high-profile tile alignment',
            'Completed architectural tile finish on premium estate',
            'Full project cinematic showcase video'
        ]
    });

    // --- HERO PROJECT: Roof 123 (res-123) ---
    projects.push({
        id: 'res-123',
        category: 'residential',
        name: 'The Architectural Series: Slate Gray Concrete Tile',
        alt: 'Modern residential home with slate gray concrete tile roofing and pool area - Roof 123',
        title: 'The Architectural Series: Slate Gray Concrete Tile',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Modern sophistication. Enduring strength. Precision layout.</p>
                <p>This entry in our Architectural Series utilizes a flat-profile concrete tile in a refined slate gray. The uniform alignment and clean edge detailing create a sophisticated backdrop for any modern residence, offering both extreme durability and a high-end designer look.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Project Integrity:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Precision-molded high-density concrete</li>
                    <li>Full-coverage moisture barrier system</li>
                    <li>Reinforced valley and transition seals</li>
                    <li>Hurricane-rated tile-lock technology</li>
                    <li>Symmetrical architectural geometry</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof123.jpg',
        images: [
            'images/Roof123.jpg',
            'images/Roof122.jpg'
        ],
        imageAlts: [
            'Slate gray modern tile roofing installation with pool view',
            'Detailed drone view of architectural tile alignment'
        ]
    });


    // --- HERO PROJECT: Roof 73 (res-73) ---
    projects.push({
        id: 'res-73',
        category: 'residential',
        name: 'Premium Architectural Roofing Project',
        alt: 'Premium architectural residential roofing in South Florida - Roof 73',
        title: 'Premium Architectural Roofing Project',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Superior design. Integrated protection. Master-level finish.</p>
                <p>This project showcases a master-level residential roofing installation, integrating advanced moisture barriers with premium architectural surfacing. The result is a highly durable, visually cohesive system that provides superior protection against the harsh South Florida sun and tropical weather patterns.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Project Detail:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-performance architectural materials</li>
                    <li>Integrated ridge and peak ventilation system</li>
                    <li>Precision-cut hip and valley transitions</li>
                    <li>Advanced sealant and flashing technology</li>
                    <li>Enhanced curb appeal with structural depth</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof73.jpg',
        images: [
            'images/Roof73.jpg',
            'images/Roof74.jpg',
            'images/Roof75.jpg',
            'images/Roof76.jpg'
        ],
        imageAlts: [
            'Premium residential architectural roofing hero - Roof 73',
            'Structural detailing and ridge alignment view - Roof 74',
            'Architecture showcase of completed roofing system - Roof 75',
            'Clean finish and symmetrical layout inspection - Roof 76'
        ]
    });

    // --- HERO PROJECT: Roof 5 (res-5) ---
    projects.push({
        id: 'res-5',
        category: 'residential',
        name: 'Concrete Tile Roofing in South Florida',
        alt: 'Modern flat concrete tile roof installation in South Florida',
        title: 'Concrete Tile Roofing in South Florida',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Clean lines. Strong structure. Premium finish.</p>
                <p>This modern flat tile roofing system delivers a sharp architectural look with long-term durability. Each tile is individually installed to create a layered, secure roofing system built for performance and visual balance.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Key Benefits</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>30+ year lifespan</li>
                    <li>High structural strength</li>
                    <li>Low maintenance</li>
                    <li>Fire-resistant material</li>
                    <li>Elevated curb appeal</li>
                </ul>
                
                <p style="font-style: italic; border-top: 1px solid #eee; padding-top: 1.5rem; margin-top: 1.5rem;">With precise ridge detailing and symmetrical layout, this roofing system adds depth, dimension, and long-term value to any residential property.</p>
            </div>
        `,
        thumbnail: 'images/Roof5.jpg',
        images: ['images/Roof5.jpg', 'images/Roof6.jpg'],
        imageAlts: [
            'Premium concrete tile roof installation in South Florida featuring clean lines and flat tile design',
            'Strong structural concrete tile roofing finish for high-end residential property in Florida'
        ]
    });

    // --- HERO PROJECT: Roof 21 (res-21) ---
    projects.push({
        id: 'res-21',
        category: 'residential',
        name: 'Architectural Asphalt Shingle Roofing',
        alt: 'Modern gray architectural asphalt shingle roof installation with dimensional shadow lines',
        title: 'Architectural Asphalt Shingle Roofing',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Layered protection with dimensional curb appeal.</p>
                <p>This residential installation features laminated architectural shingles in a modern gray blend, creating depth and clean roofline transitions across hips and valleys. The layered construction enhances wind resistance while maintaining a refined residential appearance.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Architectural shingles provide:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Enhanced wind resistance</li>
                    <li>Improved impact durability</li>
                    <li>Long-term weather protection</li>
                    <li>Dimensional shadow lines</li>
                    <li>Cost-effective residential performance</li>
                </ul>

                <p style="font-style: italic; border-top: 1px solid #eee; padding-top: 1.5rem; margin-top: 1.5rem;">Each shingle course is precisely aligned to maintain consistent exposure and balanced transitions across ridges, hips, and valleys for a cohesive finished system.</p>
            </div>
        `,
        thumbnail: 'images/Roof21.jpg',
        images: [
            'images/Roof21.jpg',
            'images/Roof20.jpg',
            'images/Roof19.jpg'
        ],
        imageAlts: [
            'Modern gray architectural shingle roof South Florida - Layered dimensional protection',
            'Precision shingle alignment on residential roof with clean hip and valley transitions',
            'Symmetrical asphalt shingle roofing finish with dimensional depth and character'
        ]
    });

    // --- HERO PROJECT: Roof 60 (res-60) ---
    projects.push({
        id: 'res-60',
        category: 'residential',
        name: 'Concrete Tile Roofing',
        alt: 'Modern light gray concrete tile roofing installation in South Florida',
        title: 'Concrete Tile Roofing',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Clean lines. Structural durability. Coastal-ready performance.</p>
                <p>This residential installation features flat-profile concrete roof tiles in a light gray finish, creating a sleek, modern roofline while delivering superior wind resistance and long-term weather protection.</p>
                <p>Designed for high-sun and hurricane-prone climates, concrete tile systems provide structural integrity with minimal maintenance.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Concrete tile roofing provides:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High wind uplift resistance</li>
                    <li>Excellent heat and UV durability</li>
                    <li>Impact-resistant surface strength</li>
                    <li>Long service lifespan</li>
                    <li>Low maintenance performance</li>
                </ul>

                <p style="font-style: italic; border-top: 1px solid #eee; padding-top: 1.5rem; margin-top: 1.5rem;">Each tile is individually aligned and secured to maintain consistent spacing across hips, ridges, and valleys, ensuring a cohesive and structurally sound roofing system.</p>
            </div>
        `,
        thumbnail: 'images/Roof60.jpg',
        images: [
            'images/Roof60.jpg',
            'images/Roof61.jpg'
        ],
        imageAlts: [
            'Modern flat concrete tile roofing installation in light gray finish',
            'Symmetrical concrete tile roof alignment for coastal residential property'
        ]
    });

    // --- HERO PROJECT: Roof 32 (res-32) ---
    projects.push({
        id: 'res-32',
        category: 'residential',
        name: 'Architectural Asphalt Shingle Roofing',
        alt: 'Multi-tone brown architectural asphalt shingle roof installation in South Florida',
        title: 'Architectural Asphalt Shingle Roofing',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Classic performance. Layered dimension. Reliable protection.</p>
                <p>This home features dimensional asphalt shingles with a multi-tone brown blend designed to add depth and architectural character. The layered construction enhances curb appeal while improving durability over traditional 3-tab systems.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Architectural shingles provide:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Enhanced wind resistance</li>
                    <li>Improved impact durability</li>
                    <li>Long-term weather protection</li>
                    <li>Strong curb appeal</li>
                    <li>Cost-effective performance</li>
                </ul>

                <p style="font-style: italic; border-top: 1px solid #eee; padding-top: 1.5rem; margin-top: 1.5rem;">Installed across a multi-dormer roofline, this system delivers balanced aesthetics and dependable residential protection.</p>
            </div>
        `,
        thumbnail: 'images/Roof32.jpg',
        images: [
            'images/Roof32.jpg',
            'images/Roof30.jpg',
            'images/Roof31.jpg',
            'images/Roof33.jpg'
        ],
        imageAlts: [
            'Architectural asphalt shingle roofing - Classic dimensional brown blend finish',
            'Multi-dormer residential shingle roof installation with layered protection',
            'Detail of multi-tone architectural shingles on a South Florida home',
            'Comprehensive shingle roofing replacement on a multi-slope residential property'
        ]
    });

    // --- HERO PROJECT: Roof 100 (res-100) ---
    projects.push({
        id: 'res-100',
        category: 'residential',
        name: 'Classical Residential Tile Architecture',
        alt: 'Complete residential building with classical tile roofing system - Roof 100',
        title: 'Classical Residential Tile Architecture',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Timeless design. Complete structural coverage. Quality first.</p>
                <p>This project showcases a complete residential roofing replacement utilizing classical high-profile tiles. The focus was on achieving perfect symmetry across multiple gables and ensuring a long-lasting, weather-tight seal for the entire family home.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Core Features:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-contour architectural profile</li>
                    <li>Precision-layered moisture protection</li>
                    <li>Reinforced gable and ridge transitions</li>
                    <li>Full-system ventilation integration</li>
                    <li>Enhanced structural stability and longevity</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof100.jpg',
        images: [
            'images/Roof100.jpg',
            'images/Roof101.jpg',
            'images/Roof102.jpg'
        ],
        imageAlts: [
            'Full house view of classical tile roofing system',
            'Detail of architectural tile alignment on main gable',
            'Completed roofing project with clean structural lines'
        ]
    });

    // --- TOP HERO PROJECT: Roof 125 (res-125) ---
    projects.push({
        id: 'res-125',
        category: 'residential',
        name: 'The Elite Series: Deep Bronze Concrete Precision',
        alt: 'High-end residential property featuring deep bronze flat concrete tile roofing system - Roof 125',
        title: 'The Elite Series: Deep Bronze Concrete Precision',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Bold texture. Architectural strength. Modern durability.</p>
                <p>This Elite Series installation features a sophisticated flat-profile concrete tile system in a deep bronze finish. The precision geometry and integrated water-shedding technology provide a clean, modern look while ensuring the highest level of structural integrity and weather protection.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Advanced Specifications:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Premium heavy-weight concrete tiles</li>
                    <li>Modern flat architectural profile</li>
                    <li>Enhanced UV-resistant bronze coating</li>
                    <li>Double-bolted perimeter safety</li>
                    <li>Integrated drainage and ventilation channels</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof125.jpg',
        images: [
            'images/Roof125.jpg',
            'images/Roof126.jpg'
        ],
        imageAlts: [
            'Deep bronze flat concrete tile installation hero view - Roof 125',
            'Aerial view of architectural tile symmetry and precision - Roof 126'
        ]
    });

    // --- TOP HERO PROJECT: Roof 97 (res-97) ---
    projects.push({
        id: 'res-97',
        category: 'residential',
        name: 'The Horizon Collection: Modern Slate Tile Architecture',
        alt: 'Modern residential property with architectural slate tile roofing - Roof 97',
        title: 'The Horizon Collection: Modern Slate Tile Architecture',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Modern silhouette. Advanced aerodynamics. Absolute protection.</p>
                <p>This entry in our Horizon Collection showcases a flat-profile architectural tile system. The sleek slate-gray finish and precision-aligned geometry create a striking modern aesthetic that enhances the property's value while providing elite-level resistance to South Florida's tropical weather cycles.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Modern Series Features:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-density solar-reflective concrete composition</li>
                    <li>Symmetrical interlock system for superior wind uplift resistance</li>
                    <li>Precision-cut valley and gable transitions</li>
                    <li>Advanced moisture-barrier technology</li>
                    <li>Integrated low-profile ventilation system</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof97.jpg',
        images: [
            'images/Roof97.jpg',
            'images/Roof96.jpg',
            'images/Roof95.jpg',
            'images/Roof98.jpg'
        ],
        imageAlts: [
            'Modern slate tile roofing architecture hero shot - Roof 97',
            'Detailed drone view of architectural tile alignment - Roof 96',
            'Precision roofing finish and structural depth - Roof 95',
            'Aerial project overview of completed modern roofing system - Roof 98'
        ]
    });


    // --- TOP HERO PROJECT: Roof 106 (res-106) ---
    projects.push({
        id: 'res-106',
        category: 'residential',
        name: 'The Summit Series: Contemporary Tile Architecture',
        alt: 'Contemporary residential property with high-performance tile roofing - Roof 106',
        title: 'The Summit Series: Contemporary Tile Architecture',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Architectural height. Structural precision. Advanced coastal defense.</p>
                <p>Part of our Summit Series, this project features a high-contour architectural tile system designed to provide maximum curb appeal and structural depth. Each course is precisely aligned to ensure a symmetrical finish that defines modern luxury while meeting the most rigorous hurricane-rated building standards.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Summit Series Highlights:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-relief contour for enhanced water shed and ventilation</li>
                    <li>Symmetrical hip and ridge transition detailing</li>
                    <li>Precision hurricane-rated screw-fastened system</li>
                    <li>Advanced multi-layer moisture protection barrier</li>
                    <li>Extreme UV-resistant architectural finish</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof106.jpg',
        images: [
            'images/Roof106.jpg',
            'images/Roof105.jpg',
            'images/Roof107.jpg'
        ],
        imageAlts: [
            'Contemporary tile roofing hero shot - Roof 106',
            'Detailed drone view of architectural tile installation - Roof 105',
            'Completed project showing clean structural lines - Roof 107'
        ]
    });



    // --- TOP HERO PROJECT: Roof 115 (res-115) ---
    projects.push({
        id: 'res-115',
        category: 'residential',
        name: 'The Meridian Series: Architectural Gray Shingle',
        alt: 'Modern residential home with architectural gray shingle roofing - Roof 115',
        title: 'The Meridian Series: Architectural Gray Shingle',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Balanced aesthetics. Proven reliability. Precision shadow-line finish.</p>
                <p>This Meridian Series project showcases our premium architectural shingle installation. Using multi-layered dimensional shingles in a refined gray palette, this system provides exceptional wind resistance and curb appeal. Each course is precisely aligned to ensure consistent exposure and deep architectural shadow lines.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Meridian Series Highlights:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-definition dimensional asphalt shingles</li>
                    <li>Symmetrical alignment across complex gable structures</li>
                    <li>Hurricane-rated multi-point fastening system</li>
                    <li>Advanced algae-resistant surface granules</li>
                    <li>Reinforced valley and ridge moisture barriers</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof115.jpg',
        images: [
            'images/Roof115.jpg',
            'images/Roof114.jpg'
        ],
        imageAlts: [
            'Architectural gray shingle roofing hero shot - Roof 115',
            'Symmetrical shingle alignment and structural finish - Roof 114'
        ]
    });















    // --- TOP HERO PROJECT: Roof 113 (res-113) ---
    projects.push({
        id: 'res-113',
        category: 'residential',
        name: 'The Coastal Collection: Silver Mist Standing Seam',
        alt: 'High-end standing seam metal roof in silver mist finish with lush landscape - Roof 113',
        title: 'The Coastal Collection: Silver Mist Standing Seam',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Coastal elegance. Metallic strength. Precision engineering.</p>
                <p>This project from our Coastal Collection features a premium silver mist standing seam system. The metallic finish reflects the Florida sun while creating a sophisticated, high-tech appearance that complements palm-lined residential properties and modern architectural builds.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Performance Specs:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-grade metallic architectural coating</li>
                    <li>Precision-formed 1-inch standing seams</li>
                    <li>Concealed fastening for superior leak protection</li>
                    <li>Coastal-rated hurricane anchor system</li>
                    <li>Thermal-break insulation technology</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof113.jpg',
        images: [
            'images/Roof113.jpg',
            'images/Roof114.jpg'
        ],
        imageAlts: [
            'Silver mist standing seam metal roof installation hero view',
            'Architectural metal panel alignment with palm tree background'
        ]
    });


    // --- TOP HERO PROJECT: Roof 127 (res-127) ---
    projects.push({
        id: 'res-127',
        category: 'residential',
        name: 'The Sovereign Series: Architectural Slate Precision',
        alt: 'Premium residential property with architectural slate gray tile roofing - Roof 127',
        title: 'The Sovereign Series: Architectural Slate Precision',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Architectural depth. Modern slate aesthetics. Absolute structural integrity.</p>
                <p>This entry in our Sovereign Series features a high-density architectural tile system with a refined slate finish. The precision-formed tiles and symmetrical ridge transitions create a striking visual presence while providing the highest level of moisture protection and durability for South Florida's elite residential properties.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Sovereign Series Features:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-definition slate-profile architectural tiles</li>
                    <li>Symmetrical hip and ridge detailing</li>
                    <li>Advanced hurricane-rated fastening system</li>
                    <li>Thermal-reflective solar-barrier technology</li>
                    <li>Enhanced structural depth and property value</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof127.jpg',
        images: [
            'images/Roof127.jpg',
            'images/Roof129.jpg',
            'images/Roof128.jpg'
        ],
        imageAlts: [
            'Architectural slate tile roofing hero shot - Roof 127',
            'Detailed drone view of architectural tile alignment - Roof 129',
            'Precision roofing finish and structural depth - Roof 128'
        ]
    });

    // --- HERO PROJECT: Roof 71 (res-71) ---
    projects.push({
        id: 'res-71',
        category: 'residential',
        name: 'Advanced Residential Roofing Solutions',
        alt: 'Advanced residential roofing installation in South Florida - Roof 71',
        title: 'Advanced Residential Roofing Solutions',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Structural excellence. Refined detailing. Maximum protection.</p>
                <p>This residential roofing installation represents the pinnacle of our architectural service. Designed to meet and exceed South Florida's stringent building codes, the system features precision-engineered components that offer both aesthetic elegance and unmatched resistance to extreme weather conditions.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Project Advantages:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Enhanced structural load distribution</li>
                    <li>Symmetrical hip and valley detailing</li>
                    <li>Premium hurricane-rated underlayment</li>
                    <li>Precision-matched architectural finishes</li>
                    <li>Lifetime structural performance focus</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof71.jpg',
        images: [
            'images/Roof71.jpg',
            'images/Roof70.jpg',
            'images/Roof72.jpg'
        ],
        imageAlts: [
            'Advanced residential roofing installation showcase - Roof 71',
            'Close-up view of precision roofing layout and alignment - Roof 70',
            'Completed architectural roofing finish with structural depth - Roof 72'
        ]
    });


    // --- HERO PROJECT: Roof 81 (res-81) ---
    projects.push({
        id: 'res-81',
        category: 'residential',
        name: 'The Terra Cotta Series: High-Profile S-Tile Design',
        alt: 'Aerial drone view of a high-profile terra cotta S-tile roof installation - Roof 81',
        title: 'The Terra Cotta Series: High-Profile S-Tile Design',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Bespoke detailing. Structural integrity. Premium architectural finish.</p>
                <p>This Terra Cotta Series project highlights a precision drone-mapped tile installation. Every detail, from the multi-tone material selection to the final ridge alignment, is handled with surgical accuracy to ensure a durable and aesthetically pleasing result for elite South Florida homeowners.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Project Specifics:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>High-relief S-tile profile for natural cooling</li>
                    <li>Precision-aligned hip and ridge detailing</li>
                    <li>Advanced weatherproofing and thermal barrier</li>
                    <li>Symmetrical layout for maximum architectural impact</li>
                    <li>Expert installation by licensed professionals</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof81.jpg',
        images: [
            'images/Roof83.jpg',
            'images/Roof84.jpg',
            'images/Roof81.jpg',
            'images/Roof82.jpg'
        ],
        imageAlts: [
            'Detailed architectural roofing transition view',
            'Symmetrical ridge detailing and tile layout',
            'Hero shot of high-profile terra cotta roofing',
            'Project finish and structural overview from drone'
        ]
    });























    // --- HERO PROJECT: Roof 23 (res-23) ---
    projects.push({
        id: 'res-23',
        category: 'residential',
        name: 'Concealed Fastener Standing Seam Metal Roofing',
        alt: 'Residential concealed-fastener standing seam metal roofing with clean hip detailing',
        title: 'Concealed Fastener Standing Seam Metal Roofing',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Precision-formed panels. Structural strength. Modern durability.</p>
                <p>This residential installation features a concealed-fastener standing seam metal system with clean hip detailing and uniform panel alignment. The dark architectural finish enhances curb appeal while delivering long-term weather resistance and structural integrity.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Standing seam systems provide:</h4>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Concealed fastener protection</li>
                    <li>Superior wind uplift resistance</li>
                    <li>Extended service lifespan</li>
                    <li>Low maintenance performance</li>
                    <li>Clean, contemporary architectural lines</li>
                </ul>

                <p style="font-style: italic; border-top: 1px solid #eee; padding-top: 1.5rem; margin-top: 1.5rem;">Each panel is precisely installed to maintain consistent seam alignment across hips, ridges, valleys, and slope transitions, ensuring a seamless and structurally secure roofing system.</p>
            </div>
        `,
        thumbnail: 'images/Roof23.jpg',
        images: [
            'images/Roof23.jpg',
            'images/Roof24.jpg'
        ],
        imageAlts: [
            'Concealed fastener standing seam metal roof - South Florida residential installation',
            'Precision panel alignment and hip detailing on dark metal roofing system'
        ]
    });

    // --- REAL COMMERCIAL PROJECT: Roof 10 (com-10) ---
    projects.push({
        id: 'com-10',
        category: 'commercial',
        name: 'Church Metal Roofing in South Florida',
        alt: 'Church metal roofing in South Florida - high performance standing seam installation',
        title: 'Church Metal Roofing in South Florida',
        seoDescription: `
            <div class="seo-content">
                <p class="subtitle" style="font-weight: 600; color: var(--accent-color); margin-bottom: 1.5rem; font-size: 1.1rem;">Precision-installed. Structurally sound. Architecturally clean.</p>
                <p>This standing seam metal roofing system was installed on a church facility, featuring vertically aligned panels with concealed fasteners and reinforced ridge detailing. The charcoal finish complements the architectural structure while delivering long-term structural performance.</p>
                
                <h4 style="margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">Benefits</h4>
                <p style="font-size: 0.95rem; color: #555; margin-bottom: 1rem;">Standing seam metal roofing is ideal for church and institutional buildings because it provides:</p>
                <ul style="margin-bottom: 2rem; padding-left: 1.2rem; color: #555; font-size: 0.95rem; line-height: 2;">
                    <li>Extended service life</li>
                    <li>Strong interlocking panel system</li>
                    <li>Low maintenance requirements</li>
                    <li>Clean, symmetrical appearance</li>
                    <li>Secure fastening design for commercial structures</li>
                </ul>
            </div>
        `,
        thumbnail: 'images/Roof10.jpg',
        images: [
            'images/Roof11.jpg',
            'images/Roof10.jpg',
            'images/Roof8.jpg',
            'images/Roof9.jpg',
            'images/Roof7.jpg'
        ],
        imageAlts: [
            'South Florida church standing seam metal roof installation - Vertical panel layout',
            'Commercial charcoal metal roofing system on religious facility in Florida',
            'Institutional metal roof with concealed fastener system and hurricane resistance',
            'Church architectural roofing project featuring high-grade metal materials',
            'Precision ridge detailing on a church metal roofing system in Miami area'
        ]
    });

    // 4. Gallery Logic
    const portfolioGrid = document.querySelector('#portfolio-grid');
    const portfolioSection = document.querySelector('#portfolio');
    const aboutSection = document.querySelector('#about');
    const modal = document.querySelector('.modal');
    const modalImg = document.querySelector('.modal-img');
    const modalTitle = document.querySelector('#modal-project-title');
    const modalDesc = document.querySelector('#modal-project-description');
    const modalClose = document.querySelector('.modal-close');
    const modalPrev = document.querySelector('.modal-prev');
    const modalNext = document.querySelector('.modal-next');
    const modalVideo = document.querySelector('.modal-video');
    const modalImagePanel = document.querySelector('.modal-image-panel');

    let currentProjectId = null;
    let currentImageIndex = 0;
    let activeCategory = 'portfolio'; // Default view

    // Filter Logic for Navigation
    const filterLinks = document.querySelectorAll('.nav-links a');
    filterLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Handle all links through JS for total separation
            e.preventDefault();

            // Reset styles
            filterLinks.forEach(l => l.style.color = 'var(--text-dark)');
            link.style.color = 'var(--accent-color)';

            if (href === '#about') {
                // Show About, Hide Images
                portfolioSection.style.display = 'none';
                aboutSection.style.display = 'block';
            } else {
                // Show Images (Residential or Commercial), Hide About
                activeCategory = href.replace('#', '');
                portfolioSection.style.display = 'block';
                aboutSection.style.display = 'none';
                renderPortfolio();
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    function renderPortfolio() {
        if (!portfolioGrid) return;

        portfolioGrid.innerHTML = ''; // Clear current grid

        const filtered = activeCategory === 'portfolio' ? projects : projects.filter(p => p.category === activeCategory);

        filtered.forEach(project => {
            const card = document.createElement('div');
            card.className = 'project-card';

            const isVideoThumb = project.thumbnail.toLowerCase().endsWith('.mp4');

            if (isVideoThumb) {
                card.innerHTML = `
                    <video
                        src="${project.thumbnail}"
                        muted
                        loop
                        playsinline
                        style="width: 100%; height: 100%; object-fit: cover; display: block;"
                    ></video>
                    <div class="project-overlay">
                        <h3>${project.name || 'View Project'}</h3>
                    </div>
                `;
                const video = card.querySelector('video');
                card.addEventListener('mouseenter', () => video.play());
                card.addEventListener('mouseleave', () => {
                    video.pause();
                    video.currentTime = 0;
                });
            } else {
                card.innerHTML = `
                    <img
                        src="${project.thumbnail}"
                        alt="${project.alt || 'Roofing Project'}"
                        title="${project.title || 'Roofing Project'}"
                    >
                    <div class="project-overlay">
                        <h3>${project.name || 'View Project'}</h3>
                    </div>
                `;
            }

            card.addEventListener('click', () => openGallery(project.id));
            portfolioGrid.appendChild(card);
        });
    }

    // Initial View: Residential Active, About Hidden
    aboutSection.style.display = 'none';
    renderPortfolio();
    const defaultActiveLink = document.querySelector('a[href="#portfolio"]');
    if (defaultActiveLink) defaultActiveLink.style.color = 'var(--accent-color)';

    function openGallery(id) {
        currentProjectId = id;
        currentImageIndex = 0;
        updateModalImage('next');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Disable scroll
    }

    function updateModalImage(direction = 'next') {
        const project = projects.find(p => p.id === currentProjectId);
        if (project) {
            const currentMedia = project.images[currentImageIndex];
            const isVideo = currentMedia.toLowerCase().endsWith('.mp4');

            if (isVideo) {
                modalImg.style.display = 'none';
                modalVideo.style.display = 'block';
                modalVideo.src = currentMedia;
                modalVideo.play(); // Auto-play when switched
            } else {
                modalVideo.pause();
                modalVideo.style.display = 'none';
                modalImg.style.display = 'block';

                // Slide Transition Setup
                modalImg.style.transition = 'none';
                modalImg.style.opacity = '0';
                const offset = direction === 'next' ? '40px' : '-40px';
                const scaleFactor = window.innerWidth <= 768 ? 1 : 1.12;
                modalImg.style.transform = `translateX(${offset}) scale(${scaleFactor})`;

                modalImg.src = currentMedia;
                modalImg.alt = (project.imageAlts && project.imageAlts[currentImageIndex]) || project.alt || 'Roofing Project';
                modalImg.title = project.title || 'Roofing Project';

                // Trigger Reflow & Animate In
                requestAnimationFrame(() => {
                    modalImg.style.transition = 'transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1), opacity 0.5s ease';
                    modalImg.style.opacity = '1';
                    modalImg.style.transform = `translateX(0) scale(${scaleFactor})`;
                });
            }

            modalTitle.textContent = project.name || (project.category.charAt(0).toUpperCase() + project.category.slice(1) + ' Project');
            modalDesc.innerHTML = project.seoDescription;
        }
    }

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        modalVideo.pause(); // Stop video if it's playing
        modalVideo.src = ""; // Clear src to stop loading
    });

    modalPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        const project = projects.find(p => p.id === currentProjectId);
        currentImageIndex = (currentImageIndex - 1 + project.images.length) % project.images.length;
        updateModalImage('prev');
    });

    modalNext.addEventListener('click', (e) => {
        e.stopPropagation();
        const project = projects.find(p => p.id === currentProjectId);
        currentImageIndex = (currentImageIndex + 1) % project.images.length;
        updateModalImage('next');
    });

    // 5. Swipe Support for Mobile (Image Only)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    modalImagePanel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    modalImagePanel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const xDiff = touchEndX - touchStartX;
        const yDiff = touchEndY - touchStartY;

        // Ensure horizontal swipe is dominant and exceeds threshold
        if (Math.abs(xDiff) > Math.abs(yDiff) && Math.abs(xDiff) > swipeThreshold) {
            if (xDiff < 0) {
                // Swiped Left -> Next
                modalNext.click();
            } else {
                // Swiped Right -> Prev
                modalPrev.click();
            }
        }
    }

    // 6. Fullscreen Viewer Logic
    const fullscreenViewer = document.querySelector('.fullscreen-viewer');
    const fullscreenImg = fullscreenViewer.querySelector('img');
    const fullscreenClose = fullscreenViewer.querySelector('.modal-close');

    modalImg.addEventListener('click', (e) => {
        e.stopPropagation();
        fullscreenImg.src = modalImg.src;
        fullscreenViewer.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    fullscreenClose.addEventListener('click', () => {
        fullscreenViewer.classList.remove('active');
        if (!modal.classList.contains('active')) {
            document.body.style.overflow = 'auto';
        }
    });

    fullscreenViewer.addEventListener('click', (e) => {
        if (e.target === fullscreenViewer) {
            fullscreenViewer.classList.remove('active');
            if (!modal.classList.contains('active')) {
                document.body.style.overflow = 'auto';
            }
        }
    });

    // 6. Keyboard Support
    document.addEventListener('keydown', (e) => {
        if (fullscreenViewer.classList.contains('active')) {
            if (e.key === 'Escape') {
                fullscreenViewer.classList.remove('active');
                if (!modal.classList.contains('active')) {
                    document.body.style.overflow = 'auto';
                }
            }
            return;
        }

        if (modal.classList.contains('active')) {
            if (e.key === 'Escape') {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            } else if (e.key === 'ArrowLeft') {
                modalPrev.click();
            } else if (e.key === 'ArrowRight') {
                modalNext.click();
            }
        }
    });

    // 7. Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !message) {
                alert('Please fill in all required fields.');
                return;
            }

            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            alert('Thank you for choosing Alejandro\'s Roofing! We will contact you shortly.');
            contactForm.reset();
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
