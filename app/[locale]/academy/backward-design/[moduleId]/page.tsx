import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CapstoneReport } from "@/components/course/CapstoneReport";
import { AnalysisReport } from "@/components/course/AnalysisReport";
import { DiagnosticReport } from "@/components/course/DiagnosticReport";
import { UnitPlayer } from "@/components/course/UnitPlayer";
import { StatusTag } from "@/components/StatusTag";
import { backwardDesignCourse, getModule } from "@/lib/course/modules";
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
  const { course, unit, units } = found;
  const { course: m, syllabus } = getMessages(locale);
  const next = units[units.indexOf(unit) + 1];

  return (
    <div className="page">
      <header className="stack">
        <p className="small">
          <Link href={`/${locale}/academy/backward-design`}>{syllabus.backToSyllabus}</Link>
        </p>
        <h1>{unit.label}：{unit.title}</h1>
        <p className="prose">{unit.summary}</p>
        <p>
          <StatusTag>{m.reviewStatus[course.reviewStatus]}</StatusTag>
        </p>
      </header>
      <UnitPlayer
        courseId={course.id}
        unit={unit}
        units={units}
        messages={m}
        afterFinish={
          unit.id === "m1" ? (
            <AnalysisReport courseId={course.id} unit={unit} messages={m.analysisReport} />
          ) : unit.id === "m8" ? (
            <>
              <DiagnosticReport courseId={course.id} unit={units[0]} messages={m.diagnostic} mode="echo" />
              <CapstoneReport courseId={course.id} locale={locale} units={units} messages={m.capstone} />
            </>
          ) : unit.id === "m0" ? (
            <DiagnosticReport courseId={course.id} unit={units[0]} messages={m.diagnostic} mode="full" />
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
