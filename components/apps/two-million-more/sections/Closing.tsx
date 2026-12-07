'use client';

import { useState } from 'react';
import s from '../tm.module.css';
import c from './closing.module.css';

export function LeftOut() {
    return (
        <section id="tm-leftout" className={`${s.section} chapter`} aria-labelledby="tm-leftout-h">
            <span hidden data-shape="boat" />
            <span hidden data-finding data-value="44.8%" data-caption="of nurse aides born abroad" />
            <div className={s.inner}>
                <div className={s.header}>
                    <h2 id="tm-leftout-h" className={s.title}>What the slower path leaves out</h2>
                </div>
                <div className={s.prose}>
                    <p>
                        None of this means that slower growth would have been free, and an honest account has to say what the slower
                        path gives up. The model counts some of those costs. With fewer workers paying in, the tax rate needed to fund the same public
                        services is about 0.6 points higher, and the population ages faster. It is also not a Canada without immigration.
                        Permanent immigration stays close to what actually happened, and what the slower path removes is most of the
                        growth in temporary residents.
                    </p>
                    <p>
                        What the model cannot see is a shortage in a particular job. It has two kinds of workers, with and without a
                        university degree, and wages adjust smoothly between them. In the model, a missing care aide shows up only as a
                        slightly higher wage. In a real long-term care home it can be a shift that nobody covers, and some parts of the
                        economy leaned on newcomers far more than the national average suggests.
                    </p>
                </div>

                <div className={s.stats} style={{ marginTop: '2.5rem' }}>
                    <div className={s.stat}>
                        <span className={s.statNumber}>44.8%</span>
                        <span className={s.statLabel}>
                            of nurse aides, orderlies and patient service associates in 2021 were immigrants or non-permanent residents.
                            Too few young Canadians were entering the job to replace those retiring.
                        </span>
                        <span className={s.statSource}>Statistics Canada, 2025</span>
                    </div>
                    <div className={s.stat}>
                        <span className={s.statNumber}>1 in 4</span>
                        <span className={s.statLabel}>
                            agricultural workers in 2021 were temporary foreign workers, along with about one in ten workers in food and
                            beverage manufacturing.
                        </span>
                        <span className={s.statSource}>Statistics Canada, 2022</span>
                    </div>
                    <div className={s.stat}>
                        <span className={s.statNumber}>68%</span>
                        <span className={s.statLabel}>
                            of tuition revenue at Ontario&rsquo;s public colleges in 2020 to 2021 came from international students, about
                            $1.7 billion.
                        </span>
                        <span className={s.statSource}>Auditor General of Ontario, 2021</span>
                    </div>
                </div>

                <div className={s.prose} style={{ marginTop: '2.5rem' }}>
                    <p>
                        These matter most where the work could not wait. Long-term care homes were short of staff before the pandemic and
                        lost thousands of residents during it. Farms and meat plants kept running through 2020 and 2021 with workers who
                        came on temporary permits. Ontario&rsquo;s colleges, funded at the lowest level per domestic student of any
                        province, covered the gap with international tuition, and the slower path would have left that hole in their
                        budgets.
                    </p>
                    <p>
                        The model also leaves out the newcomers themselves. They gained the most from coming, and they carried real costs
                        too. During the first wave of COVID-19, immigrants accounted for about 25 percent of deaths while making up 22
                        percent of the population, partly because so many worked in front-line jobs such as long-term care (Statistics
                        Canada, 2021).
                    </p>
                    <p>
                        So the slower path in this essay is probably kinder than it would really have been, and the true gap between the
                        two is smaller than the model shows. That does not rescue the path Canada actually took. The losses here come
                        from housing that did not keep up, and the fix for that would have been the same whatever number of people came.
                    </p>
                </div>
            </div>
        </section>
    );
}

export function Conclusion() {
    return (
        <section id="tm-means" className={`${s.section} chapter`} aria-labelledby="tm-means-h">
            <span hidden data-shape="key" />
            <span hidden data-finding data-kind="end" data-value="Homes, not numbers" data-caption="where the evidence leads" />
            <div className={s.inner}>
                <div className={s.header}>
                    <h2 id="tm-means-h" className={s.title}>What it means</h2>
                </div>
                <div className={s.prose}>
                    <p>
                        Ottawa has since changed course. It capped new study permits in January 2024, and in October of that year its
                        immigration levels plan set targets for temporary residents for the first time, while cutting the target for new
                        permanent residents in 2025 from 500,000 to 395,000. Those steps will slow population growth, and on this
                        model&rsquo;s evidence slower growth will ease rents.
                    </p>
                    <p>
                        They still treat the number of people as the problem, which is the same mistake the surge made from the other
                        direction. For most of the last decade, growth and housing were managed as separate questions. Arrivals were
                        decided in Ottawa, often by programs with no overall limit, while homes were left to municipal permitting systems
                        that move over years. Cutting permanent residents is a particular worry, because in this model they are the part of
                        the inflow that pays back over time.
                    </p>
                    <p>
                        A country that wants to keep growing has to make those two decisions together. That points to three priorities.
                        Population targets, temporary and permanent, should be set with housing completions in view. Building has to
                        respond to demand within a few years rather than a decade, which is a question of zoning and permits as much as
                        money. And where possible, the people who come should come on paths to permanence, because the gains from growth
                        in this model come from people who stay and build careers here.
                    </p>
                </div>
                <div className={s.prose}>
                    <p>
                        I have a personal stake in getting this right. I came to Canada in 2022, during the surge this essay measures,
                        and the model does not count what I gained by coming. The people who arrived are not the cost in this story. The
                        cost was a country that invited them without building the homes that they, and everyone already here, would need.
                    </p>
                </div>
            </div>
        </section>
    );
}

export function Trust() {
    return (
        <section id="tm-trust" className={`${s.section} chapter`} aria-labelledby="tm-trust-h">
            <span hidden data-shape="mortarboard" />
            <div className={s.inner}>
                <div className={s.header}>
                    <h2 id="tm-trust-h" className={s.title}>A note on method</h2>
                </div>
                <div className={s.twoCol}>
                    <div className={s.prose}>
                        <p>
                            I reran the model 150 times with different values for every uncertain assumption. Homeowners gained and
                            renters lost in every run, and younger Canadians lost in about nine runs out of ten. The model also tracks
                            Statistics Canada&rsquo;s adult population within 0.6 percent in every year from 2016 to 2026. A separate
                            comparison across provinces from 1980 to 2015 points to a rent effect of similar size.
                        </p>
                    </div>
                    <div className={s.prose}>
                        <p>
                            Its limits are worth knowing too. It treats Canada as one housing market, although Toronto and Vancouver took
                            many of the newcomers and build slowly. It leaves out interest rates and unemployment. Its levers describe
                            outcomes, such as homes built as people arrive, without modelling the policies that would deliver them.
                        </p>
                    </div>
                </div>
                <div className={c.checks}>
                    <div><span className={c.checkNum}>150</span><span>runs with every uncertain assumption varied</span></div>
                    <div><span className={c.checkNum}>100%</span><span>of runs where homeowners gain and renters lose</span></div>
                    <div><span className={c.checkNum}>~90%</span><span>of runs where younger Canadians lose</span></div>
                    <div><span className={c.checkNum}>0.6%</span><span>largest gap from the actual adult population, 2016 to 2026</span></div>
                </div>
            </div>
        </section>
    );
}

export function Appendix() {
    const [open, setOpen] = useState(false);
    return (
        <section id="tm-sources" className={`${c.appendix} chapter`} aria-labelledby="tm-appendix-h">
            <span hidden data-shape="watch" />
            <div className={c.box}>
                <button type="button" className={c.toggle} onClick={() => setOpen(!open)} aria-expanded={open} id="tm-appendix-h">
                    <span className={c.toggleIcon}>{open ? '−' : '+'}</span>
                    Methodology and sources
                </button>
                {open && (
                    <div className={c.content}>
                        <div className={c.grid}>
                            <div>
                                <h3 className={c.colTitle}>The model</h3>
                                <p>
                                    An overlapping-generations model of a small open economy: it follows people of every age as they work,
                                    save, rent or own, and retire, with interest rates set abroad. Workers come with and without a university
                                    degree. Housing is supplied with a lag, and a labour tax balances the government budget each year.
                                </p>
                                <p>
                                    Each year people learn the new population figures as a surprise, which matches how the surge unfolded. The
                                    model is calibrated to Canadian data for 2015 rather than estimated, and results are reported as the
                                    one-time payment that would leave each person equally well off on both paths.
                                </p>
                            </div>
                            <div>
                                <h3 className={c.colTitle}>Data</h3>
                                <ul className={c.list}>
                                    <li>Statistics Canada population estimates, components of growth and non-permanent residents</li>
                                    <li>Consumer Price Index rent and shelter components</li>
                                    <li>National accounts, including real gross domestic product per person</li>
                                    <li>Census tables on tenure, education and immigrant status</li>
                                </ul>
                                <p>
                                    In all, 23 Statistics Canada tables retrieved through the Web Data Service in December 2026, with every
                                    figure traceable to its source.
                                </p>
                            </div>
                            <div>
                                <h3 className={c.colTitle}>Research cited</h3>
                                <ul className={c.list}>
                                    <li>Combes, P.-P., G. Duranton and L. Gobillon (2008). &ldquo;Spatial Wage Disparities: Sorting Matters!&rdquo; <em>Journal of Urban Economics</em> 63(2): 723&ndash;742.</li>
                                    <li>Paix&atilde;o, N. (2021). &ldquo;Canadian Housing Supply Elasticities.&rdquo; Bank of Canada Staff Analytical Note 2021-21.</li>
                                    <li>Statistics Canada (2021). COVID-19 deaths among immigrants. <em>The Daily</em>, 9 June 2021.</li>
                                    <li>
                                        Statistics Canada (2025). <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/250410/dq250410b-eng.htm" target="_blank" rel="noopener noreferrer">Workforce renewal in health occupations</a>. <em>The Daily</em>, 10 April 2025.
                                    </li>
                                    <li>
                                        Statistics Canada (2022). <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/220613/dq220613d-eng.htm" target="_blank" rel="noopener noreferrer">Agriculture and agri-food labour statistics, 2021</a>. <em>The Daily</em>, 13 June 2022.
                                    </li>
                                    <li>
                                        Auditor General of Ontario (2021). <a href="https://www.auditor.on.ca/en/content/annualreports/arreports/en21/AR_PublicColleges_en21.pdf" target="_blank" rel="noopener noreferrer">Public Colleges Oversight</a>. Value-for-money audit, December 2021.
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <p className={c.foot}>
                            Code and documentation, including a two-page summary, are available on request. Get in touch through this site.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
