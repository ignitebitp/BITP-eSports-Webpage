'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {useEsportsModal} from '@/context/ModalContext';
import {
    CLUB_PILLARS, ABOUT_PAGE_ASSETS, CONTACT_INFO, CLUB_OFFICER_PHOTOS, CLUB_OFFICER_SOCIALS,
    TEAM_SECTION_OFFICERS, type ClubOfficer, localResourceImage,
} from '@/data/esportsData';
import {
    Calendar, Gamepad2, Globe, MessageSquare,
} from 'lucide-react';

function officerPhoto(officer: ClubOfficer) {
    const key = officer.name.trim().toLocaleLowerCase('en');
    return officer.photoUrl
        ?? CLUB_OFFICER_PHOTOS[key]
        ?? localResourceImage(officer.imageUrl, '/resources/people/default-avatar.svg');
}

function officerSocials(officer: ClubOfficer) {
    const key = officer.name.trim().toLocaleLowerCase('en');
    return officer.socials ?? CLUB_OFFICER_SOCIALS[key];
}

function SectionLabel({title}: { title: string }) {
    return (
        <div className="flex items-center space-x-3 mb-8">
            <div className="w-6 h-[2px] bg-[#cdf200]"/>
            <h3 className="text-xs font-label-mono-sm uppercase tracking-[0.2em] text-[#cdf200]">
                {title}
            </h3>
        </div>
    );
}

function TeamMemberCard({
    officer,
    size = 'compact',
}: {
    officer: ClubOfficer;
    size?: 'featured' | 'compact';
}) {
    const isFeatured = size === 'featured';
    const socials = officerSocials(officer);
    const linkedin = socials?.linkedin?.trim();
    const website = socials?.website?.trim();
    const hasSocials = Boolean(linkedin || website);

    return (
        <article className="relative group flex justify-center flex-shrink-0">
            <div
                className={`box-content rounded-2xl overflow-hidden flex flex-col border border-white/10 border-t-[1.5px] border-t-white/30 bg-[#141720]/90 backdrop-blur-md group-hover:border-[#cdf200]/50 transition-all duration-300 flex-shrink-0 shadow-lg ${
                    isFeatured ? 'w-[min(calc(100vw-3rem),300px)]' : 'w-[210px]'
                }`}
            >
                <div
                    className={`relative overflow-hidden bg-[#0e1319] flex-shrink-0 ${
                        isFeatured ? 'w-full aspect-[3/4]' : 'w-[210px] h-[280px]'
                    }`}
                >
                    <div
                        className="relative w-full h-full select-none overflow-hidden transition-transform duration-700 group-hover:scale-105"
                        style={{WebkitTouchCallout: 'none', WebkitUserSelect: 'none', userSelect: 'none'}}
                    >
                        <Image
                            src={officerPhoto(officer)}
                            alt={officer.name}
                            fill
                            sizes={isFeatured ? '300px' : '210px'}
                            unoptimized
                            draggable={false}
                            className="object-cover object-top select-none"
                        />
                        <div aria-hidden="true" className="absolute inset-0 z-[1]"/>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14]/80 via-transparent to-transparent opacity-60 pointer-events-none"/>
                    {hasSocials && (
                        <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2 opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
                            {linkedin && (
                                <a
                                    href={linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${officer.name} LinkedIn`}
                                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0b0f14]/85 text-white hover:border-[#cdf200] hover:text-[#cdf200] transition-colors"
                                >
                                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                                    </svg>
                                </a>
                            )}
                            {website && (
                                <a
                                    href={website}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${officer.name} Website`}
                                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0b0f14]/85 text-white hover:border-[#cdf200] hover:text-[#cdf200] transition-colors"
                                >
                                    <Globe className="h-3.5 w-3.5"/>
                                </a>
                            )}
                        </div>
                    )}
                </div>
                <div
                    className={`text-center flex-1 flex flex-col justify-center gap-1.5 ${
                        isFeatured ? 'p-4' : 'p-3'
                    }`}
                >
                    <h4
                        title={officer.name}
                        className={`font-display font-bold text-white group-hover:text-[#cdf200] transition-colors line-clamp-2 leading-tight uppercase ${
                            isFeatured ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'
                        }`}
                    >
                        {officer.name}
                    </h4>
                    <span
                        className={`inline-block mx-auto rounded-full bg-white/5 border border-white/10 font-label-mono-sm uppercase tracking-wider text-[#cdf200] truncate max-w-full ${
                            isFeatured ? 'px-3 py-0.5 text-[11px]' : 'px-2 py-0.5 text-[9px]'
                        }`}
                    >
                        {officer.role}
                    </span>
                </div>
            </div>
        </article>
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
        <section>
            {showHeading && <SectionLabel title="Executive Board"/>}
            {sorted.length === 0 ? (
                <p className="border border-[#33343b] bg-[#0c0e14] p-5 text-sm text-[#8f96a3]">
                    No executive profiles have been added yet.
                </p>
            ) : (
                <div>
                    {presidents.length > 0 && (
                        <div className="flex justify-center max-w-[964px] mx-auto mb-10">
                            {presidents.map((officer) => <TeamMemberCard key={officer.id} officer={officer} size="featured"/>)}
                        </div>
                    )}
                    {vicePresidents.length > 0 && (
                        <div className="flex flex-wrap justify-center gap-8 max-w-[964px] mx-auto mb-10">
                            {vicePresidents.map((officer) => <TeamMemberCard key={officer.id} officer={officer} size="featured"/>)}
                        </div>
                    )}
                    {others.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center max-w-[964px] mx-auto">
                            {others.map((officer) => <TeamMemberCard key={officer.id} officer={officer} size="compact"/>)}
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}

function CoordinatorSection({title, officers}: { title: string; officers: ClubOfficer[] }) {
    const sortedOfficers = [...officers].sort((left, right) =>
        left.name.localeCompare(right.name, 'en', {sensitivity: 'base'})
    );

    return (
        <section>
            <SectionLabel title={title}/>
            <div
                className={
                    sortedOfficers.length >= 4
                        ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center max-w-[964px] mx-auto'
                        : 'flex flex-wrap justify-center gap-6 max-w-[964px] mx-auto'
                }
            >
                {sortedOfficers.map((officer) => (
                    <TeamMemberCard key={officer.id} officer={officer} size="compact"/>
                ))}
            </div>
        </section>
    );
}

export default function AboutPage() {
    const {playTacticalSound} = useEsportsModal();
    const [officers, setOfficers] = useState<ClubOfficer[]>(TEAM_SECTION_OFFICERS);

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
                            socials: officer.socials ?? CLUB_OFFICER_SOCIALS[officer.name.trim().toLocaleLowerCase('en')],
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
                        <div className="space-y-20 pt-2">
                            <CoreExecutiveGrid officers={executiveOfficers} showHeading={hasCoordinators}/>
                            {seniorCoordinators.length > 0 && (
                                <CoordinatorSection title="Senior Coordinators" officers={seniorCoordinators}/>
                            )}
                            {juniorCoordinators.length > 0 && (
                                <CoordinatorSection title="Junior Coordinators" officers={juniorCoordinators}/>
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
