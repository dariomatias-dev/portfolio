import {
  ClipPath,
  Defs,
  Document,
  Font,
  G,
  LinearGradient,
  Link,
  Page,
  Path,
  Rect,
  Stop,
  StyleSheet,
  Svg,
  Text,
  View,
} from "@react-pdf/renderer";

import { emphasis } from "@/lib/emphasis";

import type { ResumeData } from "./data";

Font.registerHyphenationCallback((word) => [word]);

const C = {
  ink: "#0b0b10",
  soft: "#34323f",
  muted: "#6c697e",
  line: "#e6e4ee",
  accent: "#5b46e0",
};

const PAD_X = 48;

const s = StyleSheet.create({
  page: {
    paddingTop: 64,
    paddingBottom: 66,
    paddingHorizontal: PAD_X,
    fontFamily: "Helvetica",
    fontSize: 9.2,
    color: C.soft,
    lineHeight: 1.5,
  },
  runHead: {
    position: "absolute",
    top: 26,
    left: PAD_X,
    right: PAD_X,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 8,
    borderBottomWidth: 0.6,
    borderBottomColor: C.line,
  },
  runBrand: { flexDirection: "row", alignItems: "center", gap: 6 },
  runName: {
    fontFamily: "Helvetica-Bold",
    fontSize: 8,
    color: C.ink,
    lineHeight: 1,
  },
  runMeta: { fontSize: 7.4, color: C.muted, letterSpacing: 0.6, lineHeight: 1 },
  footer: {
    position: "absolute",
    top: 800,
    left: PAD_X,
    right: PAD_X,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 8,
    borderTopWidth: 0.6,
    borderTopColor: C.line,
    fontSize: 7.4,
    color: C.muted,
  },
  pageNo: {
    position: "absolute",
    top: 808,
    right: PAD_X,
    width: 80,
    textAlign: "right",
    fontSize: 7.4,
    color: C.muted,
  },
  hero: { marginTop: 10, flexDirection: "row", alignItems: "center", gap: 16 },
  name: {
    fontFamily: "Helvetica-Bold",
    fontSize: 30,
    color: C.ink,
    letterSpacing: -1,
    lineHeight: 1.05,
  },
  role: {
    marginTop: 5,
    fontSize: 11.5,
    color: C.accent,
    fontFamily: "Helvetica-Bold",
  },
  roleSub: { marginTop: 2, fontSize: 9, color: C.muted },
  contactBar: {
    marginTop: 16,
    paddingVertical: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1.2,
    borderTopColor: C.accent,
    borderBottomWidth: 0.6,
    borderBottomColor: C.line,
  },
  contactVal: { fontSize: 8.4, color: C.ink, textDecoration: "none" },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 18,
    marginBottom: 9,
  },
  label: {
    fontFamily: "Helvetica-Bold",
    fontSize: 7.8,
    letterSpacing: 1.6,
    color: C.accent,
  },
  labelRule: { flex: 1, height: 0.6, backgroundColor: C.line },
  lead: { fontSize: 9.8, color: C.ink, lineHeight: 1.6 },
  para: { marginTop: 6 },
  item: { marginBottom: 14 },
  itemHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  itemTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10.8,
    color: C.ink,
    textDecoration: "none",
  },
  date: { fontSize: 8.2, color: C.muted },
  meta: { fontSize: 8.6, color: C.muted, marginTop: 1 },
  desc: { marginTop: 4, color: C.soft },
  roles: {
    marginTop: 8,
    marginLeft: 2,
    paddingLeft: 10,
    borderLeftWidth: 0.8,
    borderLeftColor: C.line,
  },
  roleItem: { marginBottom: 9 },
  roleTitle: { fontFamily: "Helvetica-Bold", fontSize: 9.8, color: C.ink },
  bullet: { flexDirection: "row", marginTop: 3.5, paddingRight: 6 },
  dash: { width: 10, color: C.accent, fontFamily: "Helvetica-Bold" },
  tech: { marginTop: 5, fontSize: 8.2, color: C.muted },
  techKey: { fontFamily: "Helvetica-Bold", color: C.soft },
  links: { marginTop: 3, flexDirection: "row", gap: 14, fontSize: 8 },
  link: { color: C.accent, textDecoration: "none" },
  tl: { flexDirection: "row", marginBottom: 7 },
  tlYear: {
    width: 40,
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    color: C.accent,
  },
  tlTitle: { fontFamily: "Helvetica-Bold", fontSize: 9.4, color: C.ink },
  tlText: { marginTop: 1.5, fontSize: 8.6 },
  skillRow: {
    flexDirection: "row",
    paddingVertical: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: C.line,
  },
  skillKey: { width: 78, fontFamily: "Helvetica-Bold", color: C.ink },
  skillVal: { flex: 1 },
});

/** The site's mark, drawn with the same geometry as the logo. */
function Mark({ size }: { size: number }) {
  const d =
    "M5.5 4H13a12 12 0 0 1 0 24H5.5A2.5 2.5 0 0 1 3 25.5v-19A2.5 2.5 0 0 1 5.5 4Z";
  return (
    <Svg viewBox="0 0 32 32" style={{ width: size, height: size }}>
      <Defs>
        <LinearGradient
          id="g"
          x1="3"
          y1="4"
          x2="25"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset="0" stopColor="#e6e1ff" />
          <Stop offset="0.45" stopColor="#a594ff" />
          <Stop offset="1" stopColor="#5a4bc4" />
        </LinearGradient>
        <ClipPath id="a">
          <Path d="M0 0H16.6L8.4 32H0Z" />
        </ClipPath>
        <ClipPath id="b">
          <Path d="M17.6 0H32V32H9.4Z" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#a)">
        <Path d={d} fill="url(#g)" />
      </G>
      <G clipPath="url(#b)">
        <Path d={d} fill="url(#g)" />
      </G>
      <Rect x={26.6} y={24.4} width={3.6} height={3.6} rx={0.8} fill={C.ink} />
    </Svg>
  );
}

/**
 * Section title followed by its content. They are siblings so
 * `minPresenceAhead` keeps a title from being stranded at a page bottom.
 */
function Section({
  title,
  keep = 64,
  children,
}: {
  title: string;
  keep?: number;
  children: React.ReactNode;
}) {
  return (
    <>
      <View style={s.labelRow} minPresenceAhead={keep}>
        <Text style={s.label}>{title}</Text>
        <View style={s.labelRule} />
      </View>
      {children}
    </>
  );
}

function Bullet({ children }: { children: string }) {
  return (
    <View style={s.bullet}>
      <Text style={s.dash}>–</Text>
      <Text style={{ flex: 1 }}>{children}</Text>
    </View>
  );
}

function Tech({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <Text style={s.tech}>
      <Text style={s.techKey}>{label} </Text>
      {items.join(", ")}
    </Text>
  );
}

/**
 * The résumé: summary, experience, education, skills, journey, a selection
 * of projects and open source, with a running header and footer.
 */
export function ResumeDocument({ data }: { data: ResumeData }) {
  const { copy } = data;
  return (
    <Document
      title={`${data.name} | ${copy.title}`}
      author={data.name}
      subject={`${data.role}. ${copy.title}`}
      keywords={copy.keywords}
      creator={data.contacts[1]!.href}
      producer={data.contacts[1]!.href}
      language={data.lang}
    >
      <Page size="A4" style={s.page}>
        <View fixed style={s.runHead}>
          <View style={s.runBrand}>
            <Mark size={11} />
            <Text style={s.runName}>{data.name}</Text>
          </View>
          <Text style={s.runMeta}>
            {data.role.toUpperCase()} · {copy.label}
          </Text>
        </View>
        <View fixed style={s.footer}>
          <Text>
            {data.contacts[1]!.label} · {data.contacts[0]!.label}
          </Text>
          <Text>{data.updated}</Text>
          <Text style={{ width: 80 }} />
        </View>
        <Text
          fixed
          style={s.pageNo}
          render={({ pageNumber, totalPages }) =>
            copy.page
              .replace("{n}", String(pageNumber))
              .replace("{total}", String(totalPages))
          }
        />

        <View style={s.hero}>
          <Mark size={50} />
          <View>
            <Text style={s.name}>{data.name}</Text>
            <Text style={s.role}>{data.role}</Text>
            <Text style={s.roleSub}>{data.subtitle}</Text>
          </View>
        </View>
        <View style={s.contactBar}>
          {data.contacts.map((c) => (
            <Link key={c.href} src={c.href} style={s.contactVal}>
              {c.label}
            </Link>
          ))}
        </View>

        <Section title={copy.sections.summary}>
          {data.summary.map((text, i) => (
            <Text key={text} style={i ? [s.lead, s.para] : s.lead}>
              {text}
            </Text>
          ))}
        </Section>

        <Section title={copy.sections.experience}>
          <View wrap={false}>
            <View style={s.itemHead}>
              <Text style={s.itemTitle}>{data.experience.company}</Text>
              <Text style={s.date}>{data.experience.period}</Text>
            </View>
            <Text style={s.meta}>{data.experience.place}</Text>
            <Text style={s.desc}>{data.experience.product}</Text>
          </View>
          <View style={s.roles}>
            {data.experience.roles.map((r) => (
              <View key={r.id} style={s.roleItem} wrap={false}>
                <View style={s.itemHead}>
                  <Text style={s.roleTitle}>{r.role}</Text>
                  <Text style={s.date}>{r.period}</Text>
                </View>
                {r.points.map((text) => (
                  <Bullet key={text}>{text}</Bullet>
                ))}
              </View>
            ))}
          </View>
          <Tech label={copy.technologies} items={data.experience.skills} />
        </Section>

        <Section title={copy.sections.education}>
          <View wrap={false}>
            <View style={s.itemHead}>
              <Text style={s.itemTitle}>{data.education.degree}</Text>
              <Text style={s.date}>{data.education.period}</Text>
            </View>
            <Text style={s.meta}>
              {data.education.institution} · {data.education.note}
            </Text>
          </View>
        </Section>

        <Section title={copy.sections.skills} keep={150}>
          <View wrap={false}>
            {data.skills.map((sk, i) => (
              <View
                key={sk.key}
                style={
                  i === data.skills.length - 1
                    ? [s.skillRow, { borderBottomWidth: 0 }]
                    : s.skillRow
                }
              >
                <Text style={s.skillKey}>{sk.key}</Text>
                <Text style={s.skillVal}>{sk.value}</Text>
              </View>
            ))}
          </View>
        </Section>

        <Section title={copy.sections.journey} keep={150}>
          {data.journey.map((m) => (
            <View key={m.year} style={s.tl} wrap={false}>
              <Text style={s.tlYear}>{m.year}</Text>
              <View style={{ flex: 1 }}>
                <Text style={s.tlTitle}>{m.title}</Text>
                {m.text.map((para) => (
                  <Text key={para} style={s.tlText}>
                    {emphasis(para).map((r, j) =>
                      r.strong ? (
                        <Text
                          key={j}
                          style={{ fontFamily: "Helvetica-Bold", color: C.ink }}
                        >
                          {r.text}
                        </Text>
                      ) : (
                        r.text
                      ),
                    )}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </Section>

        <Section title={copy.sections.projects} keep={170}>
          {data.projects.map((p) => (
            <View key={p.slug} style={s.item} wrap={false}>
              <View style={s.itemHead}>
                <Link src={p.url} style={s.itemTitle}>
                  {p.name}
                </Link>
                <Text style={s.date}>{p.year}</Text>
              </View>
              <Text style={s.meta}>{p.meta}</Text>
              <Text style={s.desc}>{p.desc}</Text>
              {p.points.map((text) => (
                <Bullet key={text}>{text}</Bullet>
              ))}
              <Tech label={copy.technologies} items={p.stack} />
              <View style={s.links}>
                {p.live && (
                  <Link src={p.live.href} style={s.link}>
                    {p.live.label}
                  </Link>
                )}
                {p.repo && (
                  <Link src={p.repo.href} style={s.link}>
                    {p.repo.label}
                  </Link>
                )}
              </View>
            </View>
          ))}
        </Section>

        <Section title={copy.sections.openSource} keep={120}>
          {data.packages.map((p) => (
            <View key={p.name} style={{ marginBottom: 10 }} wrap={false}>
              <View style={s.itemHead}>
                <Link src={p.href} style={{ ...s.itemTitle, fontSize: 10 }}>
                  {p.name}
                </Link>
                <Text style={s.date}>{p.registry}</Text>
              </View>
              <Text style={{ marginTop: 2 }}>{p.topic}</Text>
              {p.quality && <Text style={s.tech}>{p.quality}</Text>}
            </View>
          ))}
        </Section>
      </Page>
    </Document>
  );
}
