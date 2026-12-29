import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CapstoneReport } from "@/components/course/CapstoneReport";
import { AnalysisReport } from "@/components/course/AnalysisReport";
import { DiagnosticReport } from "@/components/course/DiagnosticReport";
import { UnitPlayer } from "@/components/course/UnitPlayer";
import { StatusTag } from "@/components/StatusTag";
import { backwardDesignCourse, getModule } from "@/lib/course/modules";
import { playerMessages } from "@/lib/course/player-messages";
import { getMessages } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return backwardDesignCourse.units
    .filter((unit) => unit.status === "open")
    .map((unit) => ({ moduleId: unit.id }));
}

type Props = { params: Promise<{ locale: string; moduleId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, moduleId } = await params;
  return { title: getModule(moduleId, locale)?.unit.title };
}

export default async function ModulePage({ params }: Props) {
  const { locale, moduleId } = await params;
  const found = getModule(moduleId, locale);
  if (!found) notFound();
  const { courseId, reviewStatus, unit, unitIds, next, diagnosticUnit, analysisUnit } = found;
  const { course: m, syllabus } = getMessages(locale);

  return (
    <div className="page">
      <header className="stack">
        <p className="small">
          <Link href={`/${locale}/academy/backward-design`}>{syllabus.backToSyllabus}</Link>
        </p>
        <h1>{unit.label}：{unit.title}</h1>
        <p className="prose">{unit.summary}</p>
        <p>
          <StatusTag>{m.reviewStatus[reviewStatus]}</StatusTag>
        </p>
      </header>
      <UnitPlayer
        locale={locale}
        courseId={courseId}
        unit={unit}
        loadUnit={`/course-units/${courseId}/${unit.id}/${locale}`}
        unitIds={unitIds}
        messages={playerMessages(m)}
        afterFinish={
          unit.id === "m1" && analysisUnit ? (
            <AnalysisReport courseId={courseId} unit={analysisUnit} messages={m.analysisReport} />
          ) : unit.id === "m8" && diagnosticUnit ? (
            <>
              <DiagnosticReport courseId={courseId} unit={diagnosticUnit} messages={m.diagnostic} mode="echo" />
              <CapstoneReport courseId={courseId} locale={locale} unitIds={unitIds} messages={m.capstone} />
              <section className="stack prose" aria-labelledby="practice-report-title">
                <h2 id="practice-report-title">{m.practiceReport.title}</h2>
                <p>{m.practiceReport.body}</p>
                <p className="action-row">
                  <Link className="btn-primary" href={`/${locale}/courses/teaching-present-perfect/practice`}>
                    {m.practiceReport.link}
                  </Link>
                </p>
              </section>
            </>
          ) : unit.id === "m0" && diagnosticUnit ? (
            <DiagnosticReport courseId={courseId} unit={diagnosticUnit} messages={m.diagnostic} mode="full" />
          ) : undefined
        }
        next={
          next
            ? { href: `/${locale}/academy/backward-design/${next.id}`, title: `${next.label}：${next.title}` }
            : { href: `/${locale}/academy/backward-design`, title: syllabus.backToSyllabus }
        }
      />
    </div>
  );
}
