'use client';

import {useEffect, useMemo, useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {useEsportsModal} from '@/context/ModalContext';
import {
    CLUB_PILLARS, ABOUT_PAGE_ASSETS, CONTACT_INFO, CLUB_OFFICER_PHOTOS, type ClubOfficer,
    localResourceImage,
} from '@/data/esportsData';
import {
    Calendar, ChevronLeft, ChevronRight, Gamepad2, MessageSquare,
} from 'lucide-react';

const carouselOffsets = [-1, 0, 1, 2] as const;
const committeeMember = (id: string, name: string, group: string, rollNo: string, role = group, order = 0): ClubOfficer => ({
    id, name, handle: '', role, group, rollNo, yearMajor: '', tag: '', discord: '', imageUrl: '', order,
});
const committeeFallback: ClubOfficer[] = [
    committeeMember('nipun-sinha', 'Nipun Sinha', 'President', 'BTECH/15217/24', 'President', 0),
    committeeMember('aayush-arya', 'Aayush Arya', 'Core Executive', 'BTECH/15206/24', 'Vice President', 1),
    committeeMember('aayush-babu', 'Aayush Babu', 'Core Executive', 'BTECH/15226/24', 'Vice President', 2),
    committeeMember('aditi-maharor', 'Aditi Maharor', 'Core Executive', 'BTECH/15173/24', 'Secretary', 3),
    committeeMember('abhijeet-saharan', 'Abhijeet Saharan', 'Core Executive', '', 'Event Head', 4),
    committeeMember('nidhi-karn', 'Nidhi Karn', 'Core Executive', '', 'PR Head', 5),
    committeeMember('ashutosh-kumar', 'Ashutosh Kumar', 'Senior Coordinator', 'BTECH/15197/24', 'Senior Coordinator', 3),
    committeeMember('kshitij-tiwari', 'Kshitij Tiwari', 'Senior Coordinator', 'BTECH/15135/24', 'Senior Coordinator', 4),
    committeeMember('akshay-kumar-keshav', 'Akshay Kumar Keshav', 'Junior Coordinator', 'BTECH/15184/25', 'Junior Coordinator', 6),
    committeeMember('amartya-prakash', 'Amartya Prakash', 'Junior Coordinator', 'BTECH/15259/25', 'Junior Coordinator', 7),
    committeeMember('armaan-sinha', 'Armaan Sinha', 'Junior Coordinator', 'BTECH/15200/25', 'Junior Coordinator', 8),
    committeeMember('aryan-nirala', 'Aryan Nirala', 'Junior Coordinator', 'BTECH/15272/25', 'Junior Coordinator', 9),
    committeeMember('asmit-arya', 'Asmit Arya', 'Junior Coordinator', 'BTECH/15182/25', 'Junior Coordinator', 10),
    committeeMember('daksha-chandra', 'Daksha Chandra', 'Junior Coordinator', 'IMH/15008/25', 'Junior Coordinator', 11),
    committeeMember('hridayesh', 'Hridayesh', 'Junior Coordinator', 'BTECH/15219/25', 'Junior Coordinator', 12),
    committeeMember('kumar-tanishq', 'Kumar Tanishq', 'Junior Coordinator', 'BTECH/15271/25', 'Junior Coordinator', 13),
    committeeMember('suryansh-garg', 'Suryansh Garg', 'Junior Coordinator', 'IMH/15017/25', 'Junior Coordinator', 14),
];

function officerPhoto(officer: ClubOfficer) {
    const key = officer.name.trim().toLocaleLowerCase('en');
    return officer.photoUrl
        ?? CLUB_OFFICER_PHOTOS[key]
        ?? localResourceImage(officer.imageUrl, '/resources/people/default-avatar.svg');
}

function OfficerCarousel({title, officers}: { title: string; officers: ClubOfficer[] }) {
    const [index, setIndex] = useState(0);
    const sortedOfficers = useMemo(
        () => [...officers].sort((left, right) => left.name.localeCompare(right.name, 'en', {sensitivity: 'base'})),
        [officers]
    );

    const move = (direction: -1 | 1) => {
        setIndex((current) => (current + direction + sortedOfficers.length) % sortedOfficers.length);
    };

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#33343b] pb-3">
                <h3 className="font-headline-md uppercase text-white">{title}</h3>
            </div>
            {sortedOfficers.length === 0 ? (
                <p className="border border-[#33343b] bg-[#0c0e14] p-5 text-sm text-[#8f96a3]">
                    No {title.toLowerCase()} profiles have been added yet.
                </p>
            ) : sortedOfficers.length <= 2 ? (
                <div className={`mx-auto grid gap-6 ${sortedOfficers.length === 1 ? 'max-w-xs grid-cols-1' : 'max-w-lg grid-cols-1 sm:grid-cols-2'}`}>
                    {sortedOfficers.map((officer) => <CoreExecutiveCard key={officer.id} officer={officer}/>)}
                </div>
            ) : (
                <div className="relative mx-auto h-[27rem] max-w-3xl overflow-hidden sm:h-[29rem] lg:h-[30rem]"
                     aria-roledescription="carousel">
                    <button
                        type="button"
                        aria-label={`Previous ${title.toLowerCase()}`}
                        onClick={() => move(-1)}
                        disabled={sortedOfficers.length < 2}
                        className="absolute left-1 top-1/2 z-10 -translate-y-1/2 border border-[#33343b] bg-[#0c0e14]/95 p-3 text-white disabled:cursor-not-allowed disabled:opacity-40 sm:left-2 sm:p-4"
                    >
                        <ChevronLeft className="h-7 w-7 sm:h-8 sm:w-8"/>
                    </button>
                    {carouselOffsets.map((offset) => {
                        const officerIndex = (index + offset + sortedOfficers.length) % sortedOfficers.length;
                        const officer = sortedOfficers[officerIndex];
                        return (
                            <article
                                key={`${offset}-${officer.id}-${index}`}
                                aria-hidden={offset === -1 || offset === 2}
                                className="officer-carousel-enter absolute top-0 w-[32%] border border-[#33343b] bg-[#191b22]"
                                style={{left: `${17 + offset * 34}%`}}
                            >
                                <div className="relative aspect-[4/5] overflow-hidden bg-[#111319]">
                                    <Image
                                        src={officerPhoto(officer)}
                                        alt={officer.name}
                                        fill
                                        sizes="(max-width: 768px) 38vw, 384px"
                                        unoptimized
                                        className="object-contain"
                                    />
                                </div>
                                <div className="border-t border-[#33343b] p-3 sm:p-4">
                                    <h4 className="truncate font-headline-sm uppercase text-white">{officer.name}</h4>
                                    <p className="mt-1 truncate font-label-mono-sm text-xs uppercase text-[#cdf200]">{officer.role}</p>
                                </div>
                            </article>
                        );
                    })}
                    <button
                        type="button"
                        aria-label={`Next ${title.toLowerCase()}`}
                        onClick={() => move(1)}
                        disabled={sortedOfficers.length < 2}
                        className="absolute right-1 top-1/2 z-10 -translate-y-1/2 border border-[#33343b] bg-[#0c0e14]/95 p-3 text-white disabled:cursor-not-allowed disabled:opacity-40 sm:right-2 sm:p-4"
                    >
                        <ChevronRight className="h-7 w-7 sm:h-8 sm:w-8"/>
                    </button>
                </div>
            )}
        </section>
    );
}

function CoreExecutiveGrid({officers, showHeading = false}: { officers: ClubOfficer[]; showHeading?: boolean }) {
    const sorted = [...officers].sort(
        (left, right) => (left.order ?? 0) - (right.order ?? 0) || left.name.localeCompare(right.name, 'en', {sensitivity: 'base'})
    );
    const presidents = sorted.filter(
        (officer) => officer.role.trim().toLowerCase() === 'president' || officer.group.trim().toLowerCase() === 'president'
    );
    const vicePresidents = sorted.filter(
        (officer) => !presidents.includes(officer) && ['vice president', 'vp'].includes(officer.role.trim().toLowerCase())
    );
    const others = sorted.filter(
        (officer) => !presidents.includes(officer) && !vicePresidents.includes(officer)
    );

    return (
        <section className="space-y-4">
            {showHeading && (
                <div className="border-b border-[#33343b] pb-3">
                    <h3 className="font-headline-md uppercase text-white">Core Executive</h3>
                </div>
            )}
            {sorted.length === 0 ? (
                <p className="border border-[#33343b] bg-[#0c0e14] p-5 text-sm text-[#8f96a3]">
                    No executive profiles have been added yet.
                </p>
            ) : (
                <div className="space-y-8">
                    {presidents.length > 0 && (
                        <div className="mx-auto grid max-w-xs grid-cols-1 gap-6">
                            {presidents.map((officer) => <CoreExecutiveCard key={officer.id} officer={officer}/>)}
                        </div>
                    )}
                    {vicePresidents.length > 0 && (
                        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
                            {vicePresidents.map((officer) => <CoreExecutiveCard key={officer.id} officer={officer}/>)}
                        </div>
                    )}
                    {others.length > 0 && (
                        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {others.map((officer) => <CoreExecutiveCard key={officer.id} officer={officer}/>)}
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}

function CoreExecutiveCard({officer}: { officer: ClubOfficer }) {
    return (
        <article className="border border-[#33343b] bg-[#191b22]">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#111319]">
                <Image
                    src={officerPhoto(officer)}
                    alt={officer.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
                    unoptimized
                    className="object-contain"
                />
            </div>
            <div className="border-t border-[#33343b] p-3 sm:p-4">
                <h4 className="truncate font-headline-sm uppercase text-white">{officer.name}</h4>
                <p className="mt-1 truncate font-label-mono-sm text-xs uppercase text-[#cdf200]">{officer.role}</p>
            </div>
        </article>
    );
}

export default function AboutPage() {
    const {playTacticalSound} = useEsportsModal();
    const [officers, setOfficers] = useState<ClubOfficer[]>(committeeFallback);

    useEffect(() => {
        let active = true;
        void fetch('/api/officers', {cache: 'no-store'})
            .then(async (response) => {
                if (!response.ok) throw new Error('Unable to load committee information.');
                const data = await response.json();
                if (active && Array.isArray(data.officers)) {
                    const activeOfficers = (data.officers as ClubOfficer[])
                        .filter((officer) => !officer.isArchived)
                        .map((officer) => ({
                            ...officer,
                            group: officer.group ?? (
                                ['President', 'Senior Coordinator', 'Junior Coordinator'].includes(officer.role)
                                    ? officer.role
                                    : 'Core Executive'
                            ),
                        }));
                    if (activeOfficers.length > 0) {
                        setOfficers(activeOfficers);
                    }
                }
            })
            .catch((error: unknown) => {
                console.error('Unable to refresh officers:', error instanceof Error ? error.name : 'Unknown error');
            });
        return () => {
            active = false;
        };
    }, []);

    return (
        <main className="flex-grow w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 py-8 space-y-16">
            {/* 1. PAGE HEADER & STORY SECTION */}
            <section
                className="border border-[#33343b] bg-[#0c0e14] p-6 sm:p-8 md:p-12 relative overflow-hidden tactical-grid-bg">
                <div className="flex flex-col lg:flex-row gap-8 lg:items-start justify-between">
                    <div className="max-w-3xl space-y-4">
                        <div className="inline-flex items-center gap-2 bg-[#1d1f26] border border-[#33343b] px-3 py-1">
                            <span className="w-2 h-2 bg-[#cdf200]"></span>
                            <span className="font-label-mono-sm text-[#cdf200] uppercase tracking-wider text-xs">
                OFFICIAL CHARTERED STUDENT ORGANIZATION
              </span>
                        </div>
                        <h1 className="font-headline-xl text-white uppercase tracking-tight leading-none text-4xl sm:text-5xl md:text-6xl">
                            STUDENT RUN.
                            <span className="text-[#cdf200]"> CAMPUS BUILT.</span>
                        </h1>
                        <p className="font-body-lg text-[#8f96a3] max-w-2xl leading-relaxed">
                            BITPeSports is the official competitive gaming and esports student organization on campus.
                        </p>
                    </div>
                </div>

                {/* Configurable campus photo assets are in the frontend data module. */}
                <div
                    className="mt-10 border border-[#33343b] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#33343b] bg-[#111319]">
                    {/* Photo 1 */}
                    <div className="relative h-64 overflow-hidden group">
                        <Image
                            src={ABOUT_PAGE_ASSETS.photo1}
                            alt="Esports arena"
                            width={1200}
                            height={800}
                            quality={75}
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>

                    {/* Photo 2 */}
                    <div className="relative h-64 overflow-hidden group">
                        <Image
                            src={ABOUT_PAGE_ASSETS.photo2}
                            alt="Livestream broadcast studio"
                            width={1200}
                            height={800}
                            quality={75}
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>

                    {/* Photo 3 */}
                    <div className="relative h-64 overflow-hidden group">
                        <Image
                            src={ABOUT_PAGE_ASSETS.photo3}
                            alt="Campus gaming"
                            width={1200}
                            height={800}
                            quality={75}
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                </div>
            </section>

            {/* 2. CLUB PILLARS / WHAT WE DO */}
            <section className="space-y-6">
                <div className="flex items-end justify-between border-b border-[#33343b] pb-3">
                    <div>
                        <span className="font-label-mono-sm text-[#cdf200] uppercase text-xs">CORE PURPOSE</span>
                        <h2 className="font-headline-lg uppercase text-white">WHAT WE DO // CLUB PILLARS</h2>
                    </div>
                    <span className="font-label-mono-sm text-[#8f96a3] hidden sm:inline-block text-xs">
            PROGRAM ARCHITECTURE [4 STACKS]
          </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {CLUB_PILLARS.map((pillar) => (
                        <div
                            key={pillar.code}
                            className="border border-[#33343b] bg-[#191b22] p-6 flex flex-col justify-between hover:border-[#cdf200] transition-colors duration-150 group"
                        >
                            <div className="space-y-3">
                                <div className="flex justify-between items-start">
                                    <span
                                        className="font-label-mono-sm text-[#cdf200] text-xs font-bold">{pillar.code}</span>
                                    <Gamepad2
                                        className="w-5 h-5 text-[#8f96a3] group-hover:text-[#cdf200] transition-colors"/>
                                </div>
                                <h3 className="font-headline-sm uppercase text-white">{pillar.title}</h3>
                                <p className="font-body-sm text-[#8f96a3] leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>

                            <div
                                className="pt-4 mt-4 border-t border-[#33343b] flex items-center justify-between text-[#8f96a3] font-label-mono-sm text-xs">
                                <span>{pillar.metaLeft}</span>
                                <span className="text-[#cdf200]">{pillar.metaRight}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 3. EXECUTIVE BOARD & OFFICERS */}
            <section className="space-y-6">
                <div className="flex items-end justify-between border-b border-[#33343b] pb-3">
                    <div>
                        <span className="font-label-mono-sm text-[#cdf200] uppercase text-xs">STUDENT LEADERSHIP</span>
                        <h2 className="font-headline-lg uppercase text-white">EXECUTIVE BOARD & OFFICERS</h2>
                    </div>
                    <span className="font-label-mono-sm text-[#8f96a3] text-xs">ELECTED BY MEMBERSHIP</span>
                </div>

                {(() => {
                    const seniorCoordinators = officers.filter((officer) => officer.group.trim().toLowerCase() === 'senior coordinator');
                    const juniorCoordinators = officers.filter((officer) => officer.group.trim().toLowerCase() === 'junior coordinator');
                    const executiveOfficers = officers.filter((officer) => !['senior coordinator', 'junior coordinator'].includes(officer.group.trim().toLowerCase()));
                    const hasCoordinators = seniorCoordinators.length > 0 || juniorCoordinators.length > 0;
                    return (
                        <div className="space-y-10">
                            <CoreExecutiveGrid officers={executiveOfficers} showHeading={hasCoordinators}/>
                            {seniorCoordinators.length > 0 && (
                                <OfficerCarousel title="Senior Coordinator" officers={seniorCoordinators}/>
                            )}
                            {juniorCoordinators.length > 0 && (
                                <OfficerCarousel title="Junior Coordinator" officers={juniorCoordinators}/>
                            )}
                        </div>
                    );
                })()}
            </section>

            {/* 4. CALL TO ACTION */}
            <section className="border-2 border-[#cdf200] bg-[#0c0e14] p-8 md:p-16 text-center space-y-4 relative">
                <div className="max-w-2xl mx-auto space-y-2">
          <span className="font-label-mono-sm text-[#cdf200] uppercase tracking-widest block text-xs">
            JOIN THE COMMUNITY
          </span>
                    <h2 className="font-headline-xl uppercase text-white leading-tight">
                        WANT TO GET INVOLVED?
                    </h2>
                    <p className="font-body-md text-[#8f96a3] leading-relaxed">
                        Join our weekly general body meetings or drop into our Discord. Whether you&apos;re looking to
                        compete on varsity, learn stream production, or just play casual games after class, you have a
                        spot here.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4 pt-4">
                    <a
                        className="bg-[#cdf200] text-[#0a0b0e] font-label-caps px-8 py-3.5 uppercase font-bold tracking-wider hover:bg-white transition-colors flex items-center gap-2 text-sm"
                        href={CONTACT_INFO.discordUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => playTacticalSound('click')}
                    >
                        <MessageSquare className="w-4 h-4"/>
                        <span>JOIN THE CLUB DISCORD</span>
                    </a>
                    <Link
                        className="border border-[#33343b] bg-[#191b22] text-white font-label-caps px-8 py-3.5 uppercase font-bold tracking-wider hover:border-white transition-colors flex items-center gap-2 text-sm"
                        href="/events"
                        onClick={() => playTacticalSound('click')}
                    >
                        <Calendar className="w-4 h-4 text-[#cdf200]"/>
                        <span>VIEW EVENTS SCHEDULE</span>
                    </Link>
                </div>
            </section>
        </main>
    );
}
