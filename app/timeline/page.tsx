/**
 * Page timeline qui affiche les événements du portfolio en ordre chronologique
 */

'use client';

import { Header } from '@/components';
import { FooterSection } from '@/components/sections';
import { useLocale } from '@/contexts/LocaleContext';
import type { TimelineDates } from '@/data/profile_template';
import { usePortfolio } from '@/hooks/usePortfolio';
import { useScrollHide, useSearchNavigation } from '@/hooks';
import { getIndexedSearchTargetId, getProjectsInDisplayOrder } from '@/utils';
import {
  getDistanceInPixels, getTimelinePosition, getTimelineRange, getYearBoundary,
  MIN_ENTRY_HEIGHT, type TimelineRange,
} from '@/utils/timeline';

type TimelineEntry = {
  id: string;
  title: string;
  organization: string;
  href: string;
  range?: TimelineRange;
};

type Column = 'certifications' | 'experiences' | 'formations' | 'projects';
type TimelineColumns = Record<Column, TimelineEntry[]>;
type PositionedEntry = TimelineEntry & { top: number; height: number; lane: number };

const columns: Column[] = ['certifications', 'experiences', 'formations', 'projects'];

function makeEntry(
  item: { title: string; timeline?: TimelineDates },
  id: string,
  organization: string,
  period: string | undefined,
  href: string,
): TimelineEntry {
  return {
    id, title: item.title, organization, href,
    range: getTimelineRange(item.timeline, period),
  };
}

function positionEntries(entries: TimelineEntry[], endBoundary: number): PositionedEntry[] {
  const laneEnds: number[] = [];
  return entries
    .filter((entry): entry is TimelineEntry & { range: TimelineRange } => entry.range !== undefined)
    .map((entry) => ({ ...entry, ...getTimelinePosition(entry.range, endBoundary) }))
    .sort((a, b) => a.top - b.top)
    .map((entry) => {
      let lane = laneEnds.findIndex((end) => end + 8 <= entry.top);
      if (lane === -1) lane = laneEnds.length;
      laneEnds[lane] = entry.top + entry.height;
      return { ...entry, lane };
    });
}

function EntryCard({ entry, scrollable = false }: { entry: TimelineEntry; scrollable?: boolean }) {
  return (
    <article className="journey-card" tabIndex={scrollable ? 0 : undefined} aria-label={scrollable ? entry.title : undefined}>
      <h3><a href={entry.href}>{entry.title}</a></h3>
      <p>{entry.organization}</p>
    </article>
  );
}

export default function TimelinePage() {
  const { t } = useLocale();
  const portfolio = usePortfolio();
  const { navVisible } = useScrollHide();
  const { query, searchOpen, searchResults, setQuery, setSearchOpen, handleSearchSubmit, handleSearchResultClick } =
    useSearchNavigation();

  const entries: TimelineColumns = {
    certifications: portfolio.certifications.map((item, index) =>
      makeEntry(item, item.id, item.issuer, item.date, `/#${getIndexedSearchTargetId('certification', index)}`)),
    experiences: portfolio.experiences.map((item, index) =>
      makeEntry(item, item.id, item.organization, item.period, `/#${getIndexedSearchTargetId('experience', index)}`)),
    formations: portfolio.formations.map((item, index) =>
      makeEntry(item, item.id, item.organization, item.period, `/#${getIndexedSearchTargetId('formation', index)}`)),
    projects: getProjectsInDisplayOrder(portfolio.projects).map((item, index) =>
      makeEntry(item, item.title, item.organization, item.period, `/#${getIndexedSearchTargetId('project', index)}`)),
  };
  const labels: Record<Column, string> = {
    certifications: t.navigation.certifications,
    experiences: t.navigation.experience,
    formations: t.navigation.education,
    projects: t.navigation.projects,
  };
  const allEntries = columns.flatMap((column) => entries[column]);
  const ranges = allEntries.flatMap((entry) => entry.range ? [entry.range] : []);
  const latestYear = ranges.length ? new Date(Math.max(...ranges.map((range) => range.end))).getUTCFullYear() : undefined;
  const earliestYear = ranges.length ? new Date(Math.min(...ranges.map((range) => range.start))).getUTCFullYear() : undefined;
  const endBoundary = latestYear === undefined ? undefined : getYearBoundary(latestYear + 1);
  const years = latestYear === undefined || earliestYear === undefined
    ? []
    : Array.from({ length: latestYear - earliestYear + 1 }, (_, index) => latestYear - index);
  const timelineHeight = endBoundary === undefined || earliestYear === undefined
    ? 0
    : getDistanceInPixels(getYearBoundary(earliestYear), endBoundary);
  const positioned: Record<Column, PositionedEntry[]> = {
    certifications: endBoundary === undefined ? [] : positionEntries(entries.certifications, endBoundary),
    experiences: endBoundary === undefined ? [] : positionEntries(entries.experiences, endBoundary),
    formations: endBoundary === undefined ? [] : positionEntries(entries.formations, endBoundary),
    projects: endBoundary === undefined ? [] : positionEntries(entries.projects, endBoundary),
  };
  const laneCount = (column: Column) => Math.max(1, ...positioned[column].map((entry) => entry.lane + 1));
  const totalLanes = columns.reduce((total, column) => total + laneCount(column), 0);
  const gridColumns = [
    `minmax(0, ${laneCount('certifications')}fr)`,
    `minmax(0, ${laneCount('experiences')}fr)`,
    '4.5rem',
    `minmax(0, ${laneCount('formations')}fr)`,
    `minmax(0, ${laneCount('projects')}fr)`,
  ].join(' ');
  const undated = allEntries.some((entry) => !entry.range);
  const navigateHome = (id: string) => window.location.assign(`/#${id}`);

  return (
    <main className="page-shell journey-page">
      <Header
        timelinePage
        navVisible={navVisible}
        query={query}
        searchOpen={searchOpen}
        searchResults={searchResults}
        onQueryChange={setQuery}
        onSearchOpen={setSearchOpen}
        onSearchSubmit={(event) => handleSearchSubmit(event, navigateHome)}
        onSearchResultClick={(id) => handleSearchResultClick(id, navigateHome)}
      />
      <section className="section-card journey" aria-labelledby="journey-title">
        <div className="journey__intro">
          <h1 id="journey-title">{t.timeline.title}</h1>
          <p>{t.timeline.intro}</p>
          <p>{t.timeline.note}</p>
        </div>
        {endBoundary !== undefined && (
          <div className="journey__scroll" role="region" aria-label={t.timeline.title} tabIndex={0}>
            <div className="journey__layout" style={{ width: `max(100%, ${totalLanes * 10 + 7.5}rem)` }}>
              <div className="journey__headings" style={{ gridTemplateColumns: gridColumns }}>
                <h2>{labels.certifications}</h2>
                <h2>{labels.experiences}</h2>
                <span />
                <h2>{labels.formations}</h2>
                <h2>{labels.projects}</h2>
              </div>
              <div className="journey__canvas" style={{ height: timelineHeight + MIN_ENTRY_HEIGHT, gridTemplateColumns: gridColumns }}>
                {columns.map((column, index) => (
                  <div
                    className="journey__column"
                    key={column}
                    style={{ gridColumn: index < 2 ? index + 1 : index + 2 }}
                  >
                    <div className="journey__lanes">
                      {positioned[column].map((entry) => (
                        <div
                          className="journey__entry"
                          key={entry.id}
                          style={{
                            top: entry.top,
                            height: entry.height,
                            left: `${entry.lane * 100 / laneCount(column)}%`,
                            width: `calc(${100 / laneCount(column)}% - 0.5rem)`,
                          }}
                        >
                          <EntryCard entry={entry} scrollable />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="journey__axis" style={{ height: timelineHeight }} aria-label={t.timeline.title}>
                  {years.map((year) => (
                    <span
                      className="journey__year"
                      key={year}
                      style={{ top: getDistanceInPixels(getYearBoundary(year + 1), endBoundary) }}
                    >
                      {year}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        {undated && (
          <section className="journey__undated">
            <h2>{t.timeline.undated}</h2>
            {columns.map((column) => {
              const items = entries[column].filter((entry) => !entry.range);
              return items.length > 0 && (
                <div key={column}>
                  <h3>{labels[column]}</h3>
                  {items.map((entry) => <EntryCard key={entry.id} entry={entry} />)}
                </div>
              );
            })}
          </section>
        )}
      </section>
      <FooterSection homePage={false} />
    </main>
  );
}
