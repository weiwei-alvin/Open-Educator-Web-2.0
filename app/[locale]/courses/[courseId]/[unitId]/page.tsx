import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnalysisReport } from "@/components/course/AnalysisReport";
import { CapstoneReport } from "@/components/course/CapstoneReport";
import { DiagnosticReport } from "@/components/course/DiagnosticReport";
import { PrePostReport } from "@/components/course/PrePostReport";
import { UnitPlayer } from "@/components/course/UnitPlayer";
import { BackToFlow } from "@/components/micro-course/BackToFlow";
import { TrackLink } from "@/components/navigation/TrackLink";
import { TrackedWorksheet } from "@/components/worksheet/Worksheet";
import { StatusTag } from "@/components/StatusTag";
import { courses } from "@/lib/course/catalog";
import { playerMessages } from "@/lib/course/player-messages";
import {
  courseHref,
  practiceHref,
  syllabusHref,
  unitHref,
  unitPageData,
  unitParams,
} from "@/lib/course/routes";
import { getMessages } from "@/lib/i18n";
import { defaultLocale, isLocale } from "@/lib/locale";
import { punct } from "@/lib/punct";
import { pageMetadata } from "@/lib/seo";

/**
 * The generic unit page (FIX-25): every open unit of every catalog
 * course is served here, flagship modules included. Course-specific
 * behaviour (diagnostic, analysis, capstone, practice link) is declared
 * in the course file's afterFinish, not coded per course.
 */
export const dynamicParams = false;

/** Only open units get a page; the others return 404 instead of an empty shell. */
export function generateStaticParams() {
  return unitParams(courses);
}

type Props = PageProps<"/[locale]/courses/[courseId]/[unitId]">;

async function load(params: Props["params"]) {
  const { locale, courseId, unitId } = await params;
  const course = courses.find(({ id }) => id === courseId);
  const data =
    course && unitPageData(course, unitId, isLocale(locale) ? locale : defaultLocale);
  return { locale, courseId, data };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, courseId, data } = await load(params);
  const { unitId } = await params;
  return pageMetadata({
    locale,
    path: `/courses/${courseId}/${unitId}`,
    siteName: getMessages(locale).common.siteName,
    title: data?.unit.title,
    description: data?.unit.summary,
  });
}

export default async function UnitPage({ params }: Props) {
  const { locale, courseId, data } = await load(params);
  if (!data) notFound();
  const { unit, worksheet, unitIds, units, next, afterFinish, diagnosticUnit, analysisUnit, prePost } = data;
  const { course: m, worksheet: worksheetMessages, microCourse, syllabus } =
    getMessages(locale);
  const backHref = data.hasSyllabus
    ? syllabusHref(locale, courseId)
    : courseHref(locale, courseId);
  const backLabel = data.hasSyllabus ? syllabus.backToSyllabus : m.backToCourse;
  const back = <BackToFlow href={`/${locale}/micro-course`} label={microCourse.backToFlow} />;

  const panels = afterFinish.map((panel) => {
    if (panel === "diagnostic" && diagnosticUnit) {
      return (
        <DiagnosticReport
          key={panel}
          locale={locale}
          courseId={courseId}
          unit={diagnosticUnit}
          messages={m.diagnostic}
          mode="full"
        />
      );
    }
    if (panel === "diagnostic-echo" && diagnosticUnit) {
      return (
        <DiagnosticReport
          key={panel}
          locale={locale}
          courseId={courseId}
          unit={diagnosticUnit}
          messages={m.diagnostic}
          mode="echo"
        />
      );
    }
    if (panel === "analysis" && analysisUnit) {
      return (
        <AnalysisReport
          key={panel}
          locale={locale}
          courseId={courseId}
          unit={analysisUnit}
          messages={m.analysisReport}
        />
      );
    }
    if (panel === "prepost-contrast" && prePost) {
      return (
        <PrePostReport
          key={panel}
          courseId={courseId}
          preUnit={prePost.preUnit}
          postUnit={prePost.postUnit}
          messages={m.prepost}
        />
      );
    }
    if (panel === "capstone") {
      return (
        <CapstoneReport
          key={panel}
          courseId={courseId}
          locale={locale}
          unitIds={unitIds}
          messages={m.capstone}
        />
      );
    }
    if (typeof panel === "object") {
      return (
        <section key="practice" className="stack prose" aria-labelledby="practice-report-title">
          <h2 id="practice-report-title">{m.practiceReport.title}</h2>
          <p>{m.practiceReport.body}</p>
          <p className="action-row">
            <TrackLink className="btn-primary" href={practiceHref(locale, panel.practiceCourseId)}>
              {m.practiceReport.link}
            </TrackLink>
          </p>
        </section>
      );
    }
    return null;
  });

  return (
    <div className="page page--reading">
      <header className="stack">
        <p className="small">
          <TrackLink href={backHref}>{backLabel}</TrackLink>
        </p>
        <h1>{data.hasSyllabus ? `${unit.label}${punct(locale).colon}${unit.title}` : unit.title}</h1>
        {(data.hasSyllabus || worksheet) && <p className="prose">{unit.summary}</p>}
        <p>
          <StatusTag>{m.reviewStatus[data.reviewStatus]}</StatusTag>
        </p>
      </header>
      {worksheet ? (
        <>
          <TrackedWorksheet
            locale={isLocale(locale) ? locale : "zh"}
            courseId={courseId}
            units={units}
            block={worksheet}
            closing={unit.closing}
            messages={worksheetMessages}
          />
          {back}
        </>
      ) : (
        <UnitPlayer
          locale={locale}
          courseId={courseId}
          unit={unit}
          loadUnit={`/course-units/${courseId}/${unit.id}/${locale}`}
          unitIds={unitIds}
          messages={playerMessages(m)}
          afterFinish={panels.length > 0 ? <>{panels}</> : back}
          next={
            next
              ? {
                  href: unitHref(locale, courseId, next.id),
                  title: data.hasSyllabus ? `${next.label}${punct(locale).colon}${next.title}` : next.title,
                }
              : data.hasSyllabus
                ? { href: backHref, title: backLabel }
                : undefined
          }
        />
      )}
    </div>
  );
}
