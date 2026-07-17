"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "next-intl";
import { toast } from "sonner";
import { PageHero } from "@/components/shared/page-hero";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Reveal } from "@/components/shared/reveal";
import { pick } from "@/lib/localized";
import { committees, getMemberById } from "@/data";

const heroImage = "";

const pageCopy = {
  eyebrow: { ar: "تواصل معنا", en: "Contact" },
  title: { ar: "نسعد بتواصلكم معنا", en: "We'd love to hear from you" },
  description: {
    ar: "سواء كان استفسارًا عامًا، رغبة في العضوية، أو فرصة شراكة — فريقنا التشغيلي جاهز للرد. يمكنكم أيضًا التواصل مباشرة مع اللجنة المعنية أدناه.",
    en: "Whether it's a general question, a membership inquiry, or a partnership opportunity — our operations team is ready to respond. You can also reach the relevant committee directly below.",
  },
};

const formCopy = {
  formTitle: { ar: "أرسل لنا رسالة", en: "Send us a message" },
  formDescription: {
    ar: "املأ النموذج وسنعاود التواصل معك في أقرب وقت ممكن.",
    en: "Fill out the form and we'll get back to you as soon as possible.",
  },
  name: { ar: "الاسم الكامل", en: "Full name" },
  namePlaceholder: { ar: "مثال: عبدالعزيز الأحمد", en: "e.g. Abdulaziz Al-Ahmad" },
  email: { ar: "البريد الإلكتروني", en: "Email address" },
  emailPlaceholder: { ar: "name@example.com", en: "name@example.com" },
  subject: { ar: "موضوع الرسالة", en: "Subject" },
  subjectPlaceholder: { ar: "اختر الموضوع", en: "Select a subject" },
  message: { ar: "الرسالة", en: "Message" },
  messagePlaceholder: {
    ar: "اكتب تفاصيل رسالتك هنا...",
    en: "Write the details of your message here...",
  },
  submit: { ar: "إرسال الرسالة", en: "Send message" },
  toastTitle: { ar: "تم إرسال الرسالة (تجريبيًا)", en: "Message sent (demo only)" },
  toastDescription: {
    ar: "هذه نسخة أولية تصميمية غير متصلة بخادم فعلي — لن يتم إرسال رسالتك لأي جهة.",
    en: "This is a design prototype not connected to a real backend — your message was not actually sent anywhere.",
  },
};

const subjectOptions = [
  { value: "general", label: { ar: "استفسار عام", en: "General inquiry" } },
  { value: "membership", label: { ar: "طلب عضوية", en: "Membership" } },
  { value: "partnership", label: { ar: "شراكة أو رعاية", en: "Partnership" } },
  { value: "media", label: { ar: "إعلام وصحافة", en: "Media & press" } },
];

interface ContactInfoItem {
  icon: string;
  label: { ar: string; en: string };
  value: { ar: string; en: string };
  href?: string;
}

const contactInfo: ContactInfoItem[] = [
  {
    icon: "Mail",
    label: { ar: "البريد الإلكتروني", en: "Email" },
    value: { ar: "info@azmclub.org", en: "info@azmclub.org" },
    href: "mailto:info@azmclub.org",
  },
  {
    icon: "Phone",
    label: { ar: "الهاتف", en: "Phone" },
    value: { ar: "+966 11 000 0000", en: "+966 11 000 0000" },
    href: "tel:+966110000000",
  },
  {
    icon: "MapPin",
    label: { ar: "العنوان", en: "Address" },
    value: { ar: "مبنى النشاط الطلابي، الحرم الجامعي", en: "Student Activities Building, University Campus" },
  },
  {
    icon: "Clock",
    label: { ar: "ساعات العمل", en: "Office hours" },
    value: { ar: "الأحد – الخميس، 9 صباحًا – 4 مساءً", en: "Sunday – Thursday, 9 AM – 4 PM" },
  },
];

const committeeContactSlugs = ["partnerships-sponsorship", "marketing-media", "talent-development"];

const committeeContactCopy = {
  title: { ar: "تواصل مباشر مع اللجان", en: "Direct committee contacts" },
  description: {
    ar: "للاستفسارات المتخصصة، يمكنك مراسلة قائد اللجنة المعنية مباشرة.",
    en: "For specialized inquiries, you can reach the relevant committee lead directly.",
  },
};

export default function ContactPage() {
  const locale = useLocale();
  const [subject, setSubject] = useState<string>("general");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success(pick(locale, formCopy.toastTitle), {
      description: pick(locale, formCopy.toastDescription),
    });
    event.currentTarget.reset();
    setSubject("general");
  };

  const committeeContacts = committeeContactSlugs
    .map((slug) => committees.find((c) => c.slug === slug))
    .filter((c): c is (typeof committees)[number] => Boolean(c))
    .map((committee) => ({ committee, lead: getMemberById(committee.leadId) }))
    .filter((entry): entry is { committee: (typeof committees)[number]; lead: NonNullable<ReturnType<typeof getMemberById>> } =>
      Boolean(entry.lead),
    );

  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow={pick(locale, pageCopy.eyebrow)}
        title={pick(locale, pageCopy.title)}
        description={pick(locale, pageCopy.description)}
        image={heroImage}
      />

      {/* Form + info */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Form */}
          <div className="rounded-xl bg-card p-6 lg:col-span-3 sm:p-8">
            <div className="mb-6 flex flex-col gap-1.5">
              <h2 className="text-lg font-semibold text-foreground">{pick(locale, formCopy.formTitle)}</h2>
              <p className="text-sm text-muted-foreground">{pick(locale, formCopy.formDescription)}</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-name">{pick(locale, formCopy.name)}</Label>
                  <Input
                    id="contact-name"
                    name="name"
                    required
                    placeholder={pick(locale, formCopy.namePlaceholder)}
                    className="h-10"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-email">{pick(locale, formCopy.email)}</Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder={pick(locale, formCopy.emailPlaceholder)}
                    className="h-10"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-subject">{pick(locale, formCopy.subject)}</Label>
                <Select value={subject} onValueChange={(value) => setSubject(value ?? "")} name="subject">
                  <SelectTrigger id="contact-subject" className="h-10 w-full">
                    <SelectValue placeholder={pick(locale, formCopy.subjectPlaceholder)} />
                  </SelectTrigger>
                  <SelectContent>
                    {subjectOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {pick(locale, option.label)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-message">{pick(locale, formCopy.message)}</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  placeholder={pick(locale, formCopy.messagePlaceholder)}
                />
              </div>

              <Button type="submit" size="lg" className="h-11 self-start px-6">
                {pick(locale, formCopy.submit)}
                <DynamicIcon name="Send" className="size-4 rtl:-scale-x-100" />
              </Button>
            </form>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="rounded-xl bg-card p-6">
              <ul className="flex flex-col gap-5">
                {contactInfo.map((item, index) => (
                  <li key={item.icon}>
                    <Reveal delay={index * 80} className="flex items-start gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-gold-500/10 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
                        <DynamicIcon name={item.icon} className="size-4.5" />
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-medium text-muted-foreground">{pick(locale, item.label)}</span>
                        {item.href ? (
                          <a href={item.href} className="text-sm font-medium text-foreground hover:text-gold-600 dark:hover:text-gold-400" dir="ltr">
                            {pick(locale, item.value)}
                          </a>
                        ) : (
                          <span className="text-sm font-medium text-foreground">{pick(locale, item.value)}</span>
                        )}
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-card p-6">
              <div className="mb-4 flex flex-col gap-1">
                <h3 className="text-sm font-semibold text-foreground">{pick(locale, committeeContactCopy.title)}</h3>
                <p className="text-xs leading-5 text-muted-foreground">{pick(locale, committeeContactCopy.description)}</p>
              </div>
              <ul className="flex flex-col divide-y divide-border">
                {committeeContacts.map(({ committee, lead }, index) => (
                  <li key={committee.id}>
                    <Reveal delay={index * 80} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                      <Avatar className="size-9 shrink-0">
                        <AvatarImage src={lead.avatarUrl} alt={pick(locale, lead.name)} />
                        <AvatarFallback>{pick(locale, lead.name).slice(0, 1)}</AvatarFallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-sm font-medium text-foreground">{pick(locale, committee.shortName)}</span>
                        <span className="truncate text-xs text-muted-foreground">{pick(locale, lead.name)}</span>
                      </div>
                      <a
                        href={`mailto:${lead.email}`}
                        className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                        aria-label={lead.email}
                      >
                        <DynamicIcon name="Mail" className="size-4" />
                      </a>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
