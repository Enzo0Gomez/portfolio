import { useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faImages, faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import levelProject from '../assets/pictures/Project_DNA/Project_website_on_LEVEL.png';
import posProject from '../assets/pictures/Project_DNA/pos.png';
import ciscoImage from '../assets/pictures/my_internship/Cisco.png';
import odooImage from '../assets/pictures/my_internship/odoo.png';
import vlanImage from '../assets/pictures/my_internship/vlan.jpg';
import setupImage from '../assets/pictures/my_internship/setup.png';
import hardwareImage from '../assets/pictures/my_internship/Hardware_basic.png';
import officeImage from '../assets/pictures/my_internship/office.png';
import practiceVlan from '../assets/pictures/my_internship/practice_create_vlan.png';
import noc from '../assets/pictures/my_internship/NOC.png';
import system from '../assets/pictures/my_internship/system_department.png';
import inputRecruitmentUsingOdoo from '../assets/pictures/my_internship/input_recruitment_using_odoo.png';
import packetPracticeSetup from '../assets/pictures/my_internship/packet_practice_setup.png';
import replaceHardware from '../assets/pictures/my_internship/replace_hardware.jpg';

const galleryItems = [
    {
        title: 'LEVEL Platform',
        category: 'DNA',
        caption: 'Web and mobile feature development for a relationship and dating platform.',
        image: levelProject,
    },
    {
        title: 'Point of Sale System',
        category: 'Project',
        caption: 'A point-of-sale system interface for organized sales transactions and product management.',
        image: posProject,
    },
    {
        title: 'Cisco Networking',
        category: 'BlackFiber Internship',
        caption: 'Networking tasks, configuration practice, and technical support activities.',
        image: ciscoImage,
    },
    {
        title: 'VLAN Configuration',
        category: 'BlackFiber Internship',
        caption: 'Hands-on VLAN configuration and IP management work.',
        image: vlanImage,
    },
    {
        title: 'Odoo ERP',
        category: 'System Department',
        caption: 'ERP exposure, records handling, and data workflow support.',
        image: odooImage,
    },
    {
        title: 'Recruitment Input Using Odoo',
        category: 'System Department',
        caption: 'Encoded and managed recruitment information using Odoo workflows.',
        image: inputRecruitmentUsingOdoo,
    },
    {
        title: 'Packet Tracer Practice Setup',
        category: 'Networking Practice',
        caption: 'Built network topology practice setups for configuration and troubleshooting.',
        image: packetPracticeSetup,
    },
    {
        title: 'System Setup',
        category: 'IT Support',
        caption: 'Device setup, troubleshooting, and operating system support.',
        image: setupImage,
    },
    {
        title: 'Hardware Basics',
        category: 'Technical Support',
        caption: 'Hardware diagnostics and maintenance fundamentals.',
        image: hardwareImage,
    },
    {
        title: 'Hardware Replacement',
        category: 'Technical Support',
        caption: 'Assisted with hardware replacement, device checks, and support preparation.',
        image: replaceHardware,
    },
    {
        title: 'Practice VLAN Configuration',
        category: 'Technical Support',
        caption: 'Hands-on VLAN configuration and IP management work.',
        image: practiceVlan,
    },
    {
        title: 'Office with mentors',
        category: 'Documentation',
        caption: 'Documentation and productivity enhancements used in daily support work.',
        image: officeImage,
    },
    {
        title: 'system Department',
        category: 'System Department',
        caption: 'System department exposure, monitoring, and support activities.',
        image: system,
    },
    {
        title: 'NOC',
        category: 'NOC Department',
        caption: 'Network Operations Center exposure, monitoring, and support activities.',
        image: noc,
    },
];

export default function Gallery() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const scrollContainerRef = useRef(null);

    const handleScroll = () => {
        const gallery = scrollContainerRef.current;
        if (!gallery) return;
        const maxScroll = gallery.scrollWidth - gallery.clientWidth;
        setScrollProgress(maxScroll > 0 ? (gallery.scrollLeft / maxScroll) * 100 : 0);
    };

    return (
        <section id="gallery" className="abstract-pattern min-h-screen bg-[#0F0F0F] px-6 py-16 text-[#F5F5F0] sm:px-10">
            <div className="mx-auto max-w-8xl">
                <div className="flex items-end justify-between pb-10 mb-12 border-b border-white/10">
                    <div>
                        <p className="flex items-center gap-2 mb-3 text-xs font-semibold tracking-widest uppercase text-yellow-400">
                            <FontAwesomeIcon icon={faBriefcase} />
                            Experience photos
                        </p>
                        <h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-none sm:text-5xl md:text-6xl">
                            Gallery
                        </h1>
                    </div>
                    <span className="hidden items-center gap-2 text-xs uppercase tracking-widest text-white/40 sm:flex">
                        <FontAwesomeIcon icon={faImages} />
                        Work snapshots
                    </span>
                </div>

                <div ref={scrollContainerRef} className="-mx-6 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-10 sm:px-10" onScroll={handleScroll} aria-label="Experience photos carousel" tabIndex={0}>
                    <div className="flex snap-x snap-mandatory items-center gap-6 py-8">
                        {galleryItems.map((item, index) => {
                            const isRising = index % 2 === 0;
                            return (
                                <figure
                                    key={item.title}
                                    style={{
                                        transform: `translateY(${isRising ? '-16px' : '16px'}) rotate(${isRising ? '-2deg' : '2deg'})`,
                                    }}
                                    className="group w-[min(82vw,360px)] shrink-0 snap-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/40"
                                >
                                    <div className="aspect-[4/3] overflow-hidden bg-[#151515]"><img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" /></div>
                                    <figcaption className="p-5"><p className="mb-3 inline-flex items-center gap-2 rounded-full bg-yellow-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-yellow-400"><FontAwesomeIcon icon={faLayerGroup} />{item.category}</p><h2 className="mb-2 font-['Space_Grotesk'] text-xl font-bold text-white">{item.title}</h2><p className="text-sm leading-7 text-white/60">{item.caption}</p></figcaption>
                                </figure>
                            );
                        })}
                    </div>
                </div>
                <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Gallery scroll progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(scrollProgress)}>
                    <div className="relative h-full rounded-full bg-yellow-400 transition-[width] duration-300 ease-out" style={{ width: `${scrollProgress}%` }}>
                        <span className="absolute right-0 top-0 h-full w-10 animate-pulse bg-white/40 blur-sm" />
                    </div>
                </div>
            </div>
        </section>
    );
}
