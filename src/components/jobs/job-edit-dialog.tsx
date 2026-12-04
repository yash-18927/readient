import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  PILLAR_WEIGHT_TOTAL,
  RUBRIC_PILLARS,
  pillarWeightSum,
  type JobRecord,
  type JobRequirements,
  type JobRubric,
} from "@/lib/jobs/schema";

export type JobEditValues = {
  title: string;
  company: string;
  requirements: JobRequirements;
  rubric: JobRubric;
  deadline: string | null;
};

const toList = (value: string, sep: string) =>
  value
    .split(sep)
    .map((item) => item.replace(/^[-•]\s*/, "").trim())
    .filter(Boolean);

export function JobEditDialog({
  job,
  open,
  saving,
  onOpenChange,
  onSave,
}: {
  job: JobRecord;
  open: boolean;
  saving: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (values: JobEditValues) => void;
}) {
  const [title, setTitle] = useState(job.title);
  const [company, setCompany] = useState(job.company);
  const [req, setReq] = useState<JobRequirements>(job.structured_requirements);
  const [rubric, setRubric] = useState<JobRubric>(job.rubric);
  const [deadline, setDeadline] = useState(job.deadline ? job.deadline.slice(0, 10) : "");
  // Free-text drafts so commas/newlines can be typed naturally.
  const [required, setRequired] = useState("");
  const [nice, setNice] = useState("");
  const [resp, setResp] = useState("");
  const [keywords, setKeywords] = useState("");

  useEffect(() => {
    if (!open) return;
    setTitle(job.title);
    setCompany(job.company);
    setReq(job.structured_requirements);
    setRubric(job.rubric);
    setDeadline(job.deadline ? job.deadline.slice(0, 10) : "");
    setRequired(job.structured_requirements.required_skills.join(", "));
    setNice(job.structured_requirements.nice_to_have_skills.join(", "));
    setResp(job.structured_requirements.responsibilities.join("\n"));
    setKeywords(job.rubric.ats_keywords.join(", "));
  }, [open, job]);

  const total = pillarWeightSum(rubric.pillar_weights);
  const valid = title.trim().length >= 2 && total === PILLAR_WEIGHT_TOTAL;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit job</DialogTitle>
          <DialogDescription>
            Changes apply to new applicants. Existing scores are not recalculated.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="edit-title">Job title</Label>
            <Input id="edit-title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-company">Company</Label>
            <Input id="edit-company" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-level">Experience level</Label>
            <Input
              id="edit-level"
              value={req.experience_level}
              onChange={(e) => setReq({ ...req, experience_level: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-deadline">Deadline (optional)</Label>
            <Input
              id="edit-deadline"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="edit-summary">Summary</Label>
            <Textarea
              id="edit-summary"
              rows={3}
              value={req.summary}
              onChange={(e) => setReq({ ...req, summary: e.target.value })}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="edit-resp">Responsibilities (one per line)</Label>
            <Textarea id="edit-resp" rows={4} value={resp} onChange={(e) => setResp(e.target.value)} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="edit-extra">Notes &amp; additional information (shown to candidates)</Label>
            <Textarea
              id="edit-extra"
              rows={3}
              value={req.additional_info}
              onChange={(e) => setReq({ ...req, additional_info: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-required">Required skills (comma separated)</Label>
            <Textarea id="edit-required" rows={3} value={required} onChange={(e) => setRequired(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-nice">Nice-to-have skills (comma separated)</Label>
            <Textarea id="edit-nice" rows={3} value={nice} onChange={(e) => setNice(e.target.value)} />
          </div>
        </div>

        <div className="space-y-3 border-t border-border pt-4">
          <p className="text-sm font-medium">Scoring rubric</p>
          <p className="text-sm text-muted-foreground">
            Total:{" "}
            <span className={total === PILLAR_WEIGHT_TOTAL ? "text-success" : "text-destructive"}>
              {total} / {PILLAR_WEIGHT_TOTAL}
            </span>
            {total !== PILLAR_WEIGHT_TOTAL && " — weights must add up to exactly 100."}
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {RUBRIC_PILLARS.map((pillar) => (
              <div key={pillar.key} className="space-y-2">
                <Label htmlFor={`edit-w-${pillar.key}`}>{pillar.label}</Label>
                <Input
                  id={`edit-w-${pillar.key}`}
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  value={rubric.pillar_weights[pillar.key]}
                  onChange={(e) =>
                    setRubric({
                      ...rubric,
                      pillar_weights: {
                        ...rubric.pillar_weights,
                        [pillar.key]: Math.min(100, Math.max(0, Math.round(Number(e.target.value) || 0))),
                      },
                    })
                  }
                />
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-keywords">ATS keywords (comma separated)</Label>
            <Textarea id="edit-keywords" rows={2} value={keywords} onChange={(e) => setKeywords(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-notes">Evaluator notes</Label>
            <Textarea
              id="edit-notes"
              rows={3}
              value={rubric.evaluation_notes}
              onChange={(e) => setRubric({ ...rubric, evaluation_notes: e.target.value })}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={saving}>
            Cancel
          </Button>
          <Button
            disabled={!valid || saving}
            onClick={() =>
              onSave({
                title: title.trim(),
                company: company.trim(),
                requirements: {
                  ...req,
                  required_skills: toList(required, ","),
                  nice_to_have_skills: toList(nice, ","),
                  responsibilities: toList(resp, "\n"),
                },
                rubric: { ...rubric, ats_keywords: toList(keywords, ",") },
                deadline: deadline ? new Date(`${deadline}T23:59:59`).toISOString() : null,
              })
            }
          >
            {saving && <Loader2 className="mr-2 size-4 animate-spin" />}
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
