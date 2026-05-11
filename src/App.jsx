import {
  ArrowUpRight,
  BookOpen,
  Bug,
  Circle,
  Feather,
  Fish,
  Globe2,
  Leaf,
  Microscope,
  MapPinned,
  PawPrint,
  Ruler,
  Search,
  ShieldAlert,
  Sprout,
  Utensils,
  Waves,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  generatedAt,
  groupOrder,
  organisms,
  redListDescriptions,
  sourceName,
  sourcePolicy,
  sourceUrl,
  statusOrder,
} from "./data/organisms.js";

const ALL = "すべて";
const APP_NAME = "デザイン動物図鑑";

const groupMeta = {
  哺乳類: {
    icon: PawPrint,
    label: "哺乳類",
    tone: "bg-[#233f33] text-white",
    wash: "bg-[#e2ead8] text-[#233f33]",
    line: "border-[#8da483]",
  },
  鳥類: {
    icon: Feather,
    label: "鳥類",
    tone: "bg-[#244f66] text-white",
    wash: "bg-[#dce9ef] text-[#244f66]",
    line: "border-[#8aa8b6]",
  },
  爬虫類: {
    icon: Leaf,
    label: "爬虫類",
    tone: "bg-[#49652f] text-white",
    wash: "bg-[#e3ecd2] text-[#344b23]",
    line: "border-[#a6b986]",
  },
  両生類: {
    icon: Waves,
    label: "両生類",
    tone: "bg-[#23625f] text-white",
    wash: "bg-[#d9ebe8] text-[#1f514e]",
    line: "border-[#87aca8]",
  },
  魚類: {
    icon: Fish,
    label: "魚類",
    tone: "bg-[#245d7a] text-white",
    wash: "bg-[#dceaf0] text-[#20475e]",
    line: "border-[#8aafbf]",
  },
  昆虫類: {
    icon: Bug,
    label: "昆虫類",
    tone: "bg-[#6b5528] text-white",
    wash: "bg-[#efe4c6] text-[#51401d]",
    line: "border-[#b9a46e]",
  },
  無脊椎動物: {
    icon: Circle,
    label: "無脊椎動物",
    tone: "bg-[#5b5365] text-white",
    wash: "bg-[#e5e1ea] text-[#443d4d]",
    line: "border-[#a39aac]",
  },
  植物: {
    icon: Sprout,
    label: "植物",
    tone: "bg-[#2f5f46] text-white",
    wash: "bg-[#e3ead6] text-[#234734]",
    line: "border-[#8cae86]",
  },
  菌類: {
    icon: Circle,
    label: "菌類",
    tone: "bg-[#6a4e38] text-white",
    wash: "bg-[#eadfce] text-[#503a29]",
    line: "border-[#b59b78]",
  },
  原生生物: {
    icon: Microscope,
    label: "原生生物",
    tone: "bg-[#4e5b76] text-white",
    wash: "bg-[#e0e5ee] text-[#384358]",
    line: "border-[#9ca8be]",
  },
  細菌: {
    icon: Microscope,
    label: "細菌",
    tone: "bg-[#6a3f5f] text-white",
    wash: "bg-[#eadde7] text-[#513049]",
    line: "border-[#b88dac]",
  },
  古細菌: {
    icon: Microscope,
    label: "古細菌",
    tone: "bg-[#5f4930] text-white",
    wash: "bg-[#eadfce] text-[#473624]",
    line: "border-[#b69c78]",
  },
  その他: {
    icon: Circle,
    label: "その他",
    tone: "bg-stone-700 text-white",
    wash: "bg-stone-100 text-stone-800",
    line: "border-stone-300",
  },
};

const statusStyles = {
  EX: "border-stone-400 bg-stone-200 text-stone-950",
  EW: "border-purple-300 bg-purple-50 text-purple-950",
  CR: "border-red-300 bg-red-50 text-red-950",
  EN: "border-orange-300 bg-orange-50 text-stone-950",
  VU: "border-amber-300 bg-amber-50 text-stone-950",
  NT: "border-lime-300 bg-lime-50 text-lime-950",
  LC: "border-emerald-300 bg-emerald-50 text-emerald-950",
  DD: "border-slate-300 bg-slate-50 text-slate-950",
  LP: "border-rose-300 bg-rose-50 text-rose-950",
  NE: "border-stone-300 bg-stone-50 text-stone-700",
};

function normalize(value) {
  return String(value || "").toLowerCase();
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function areaLabel(name) {
  return name.replace(/^上野動物園・/, "");
}

function matchesSearch(organism, query) {
  if (!query) return true;

  const searchable = [
    organism.japaneseName,
    organism.englishName,
    organism.scientificName,
    organism.group,
    organism.kingdom,
    organism.classification,
    organism.distribution,
    organism.habitat,
    organism.food,
    organism.size,
    organism.ecology?.habitat,
    organism.ecology?.distribution,
    organism.ecology?.food,
    organism.ecology?.behavior,
    organism.ecology?.lifeHistory,
    organism.ecology?.size,
    organism.ecology?.conservation,
    organism.redList?.code,
    organism.redList?.label,
    organism.redList?.text,
    organism.summary,
    ...(organism.primarySources || []).flatMap((source) => [
      source.title,
      source.publisher,
      source.type,
      ...(source.usedFor || []),
    ]),
    ...organism.exhibitArea.map((area) => area.name),
  ]
    .join(" ")
    .toLowerCase();

  return searchable.includes(query);
}

function selectClass(value) {
  return [
    "h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm font-bold outline-none transition focus:border-[#2f5f46] focus:ring-2 focus:ring-[#bfd4c0]",
    value === ALL ? "text-stone-500" : "text-stone-900",
  ].join(" ");
}

function Field({ icon: Icon, label, children, wide = false }) {
  return (
    <div className={wide ? "min-w-0 sm:col-span-2" : "min-w-0"}>
      <div className="mb-1 flex items-center gap-1.5 text-xs font-black text-stone-500">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        {label}
      </div>
      <div className="whitespace-pre-line break-words text-sm leading-6 text-stone-800">
        {children || "未掲載"}
      </div>
    </div>
  );
}

function StatusBadge({ redList }) {
  const code = redList?.code || "NE";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-black ${
        statusStyles[code] || statusStyles.NE
      }`}
      title={redListDescriptions[code] || redListDescriptions.NE}
    >
      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
      {code}
      <span className="font-bold">{redList?.label || "未掲載"}</span>
    </span>
  );
}

function GroupMark({ group }) {
  const meta = groupMeta[group] || groupMeta.その他;
  const Icon = meta.icon;

  return (
    <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-lg ${meta.tone}`}>
      <Icon className="h-8 w-8" aria-hidden="true" />
    </div>
  );
}

function SourceBadge() {
  return (
    <a
      href={sourceUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-[#99b690] bg-white px-3 py-1.5 text-xs font-black text-[#2f5f46] transition hover:bg-[#eef4e7]"
    >
      一次資料: {sourceName}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

function OrganismCard({ organism }) {
  const meta = groupMeta[organism.group] || groupMeta.その他;
  const areas = organism.exhibitArea.map((area) => areaLabel(area.name)).join(" / ");
  const ecology = organism.ecology || {};
  const sources = organism.primarySources || [
    {
      title: "公式ページ",
      url: organism.officialUrl,
      publisher: sourceName,
      usedFor: ["ecology"],
    },
  ];

  return (
    <article className={`rounded-lg border bg-[#fffdf7] p-4 shadow-[0_10px_26px_rgba(37,32,25,0.08)] ${meta.line}`}>
      <div className="flex gap-4">
        <GroupMark group={organism.group} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2.5 py-1 text-xs font-black ${meta.wash}`}>
                  {organism.group}
                </span>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-black text-stone-600">
                  {organism.kingdom || "Animalia"}
                </span>
                <StatusBadge redList={organism.redList} />
              </div>
              <h2 className="mt-2 break-words text-xl font-black tracking-normal text-stone-950">
                {organism.japaneseName}
              </h2>
              <p className="text-sm font-bold text-emerald-800">{organism.englishName}</p>
              <p className="mt-0.5 break-words text-sm italic text-stone-600">
                {organism.scientificName}
              </p>
            </div>
            <a
              href={organism.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md bg-stone-900 px-3 text-xs font-black text-white transition hover:bg-stone-700"
            >
              公式ページ
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-3 rounded-md bg-[#f4f0e6] px-3 py-3">
            <p className="text-xs font-black text-stone-500">生態メモ</p>
            <p className="mt-1 text-sm leading-7 text-stone-700">{organism.summary}</p>
          </div>

          <div className="mt-4 grid gap-x-5 gap-y-3 border-t border-stone-200 pt-4 sm:grid-cols-2">
            <Field icon={BookOpen} label="分類">
              {organism.classification}
            </Field>
            <Field icon={MapPinned} label="展示エリア">
              {areas}
            </Field>
            <Field icon={Globe2} label="分布">
              {ecology.distribution || organism.distribution}
            </Field>
            <Field icon={Sprout} label="すみか">
              {ecology.habitat || organism.habitat}
            </Field>
            <Field icon={Utensils} label="食べ物">
              {ecology.food || organism.food}
            </Field>
            <Field icon={Ruler} label="大きさ">
              {ecology.size || organism.size}
            </Field>
            <Field icon={Microscope} label="行動・生活史" wide>
              {[ecology.behavior, ecology.lifeHistory].filter(Boolean).join("\n")}
            </Field>
            <Field icon={ShieldAlert} label="レッドリスト" wide>
              {[organism.redList.text, ecology.conservation].filter(Boolean).join("\n")}
            </Field>
          </div>

          <div className="mt-4 border-t border-stone-200 pt-3">
            <p className="text-xs font-black text-stone-500">一次資料</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {sources.slice(0, 3).map((source) => (
                <a
                  key={`${organism.id}-${source.url}`}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-black text-stone-700 transition hover:bg-stone-100"
                  title={`${source.publisher || "source"} / ${(source.usedFor || []).join(", ")}`}
                >
                  {source.publisher || source.title}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function GroupOverview({ counts }) {
  return (
    <section className="mb-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {groupOrder
        .filter((group) => counts[group])
        .map((group) => {
          const meta = groupMeta[group] || groupMeta.その他;
          const Icon = meta.icon;
          return (
            <div key={group} className="rounded-md border border-stone-200 bg-white/90 px-3 py-3">
              <div className="flex items-center justify-between gap-2">
                <span className={`grid h-8 w-8 place-items-center rounded-md ${meta.wash}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xl font-black text-stone-950">{counts[group]}</span>
              </div>
              <p className="mt-2 text-xs font-black text-stone-600">{group}</p>
            </div>
          );
        })}
    </section>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const [area, setArea] = useState(ALL);

  const groups = useMemo(() => {
    const present = new Set(organisms.map((organism) => organism.group));
    return [ALL, ...groupOrder.filter((item) => present.has(item))];
  }, []);

  const statuses = useMemo(() => {
    const present = new Set(organisms.map((organism) => organism.redList?.code || "NE"));
    return [ALL, ...statusOrder.filter((item) => present.has(item))];
  }, []);

  const areas = useMemo(() => {
    const values = unique(
      organisms.flatMap((organism) => organism.exhibitArea.map((item) => item.name))
    ).sort((a, b) => areaLabel(a).localeCompare(areaLabel(b), "ja"));
    return [ALL, ...values];
  }, []);

  const groupCounts = useMemo(
    () =>
      organisms.reduce((acc, organism) => {
        acc[organism.group] = (acc[organism.group] || 0) + 1;
        return acc;
      }, {}),
    []
  );

  const filteredOrganisms = useMemo(() => {
    const normalizedQuery = normalize(query.trim());

    return organisms
      .filter((organism) => {
        const groupMatch = group === ALL || organism.group === group;
        const statusMatch = status === ALL || organism.redList?.code === status;
        const areaMatch =
          area === ALL || organism.exhibitArea.some((item) => item.name === area);

        return groupMatch && statusMatch && areaMatch && matchesSearch(organism, normalizedQuery);
      })
      .sort((a, b) => {
        const groupDiff = groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group);
        return groupDiff || a.japaneseName.localeCompare(b.japaneseName, "ja");
      });
  }, [area, group, query, status]);

  const threatenedCount = useMemo(
    () => organisms.filter((organism) => ["CR", "EN", "VU"].includes(organism.redList?.code)).length,
    []
  );

  const hasFilters = query || group !== ALL || status !== ALL || area !== ALL;

  return (
    <main className="min-h-screen bg-[#f1eee4] px-4 py-6 text-stone-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-5 overflow-hidden rounded-lg border border-stone-300 bg-[#fffdf7] shadow-sm">
          <div className="grid gap-5 border-b-4 border-[#2f5f46] px-4 py-5 sm:px-6 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#e3ead6] px-3 py-1.5 text-xs font-black text-[#2f5f46]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Ecology Design Atlas
                </span>
                <SourceBadge />
              </div>
              <h1 className="mt-3 text-3xl font-black tracking-normal text-stone-950 sm:text-4xl">
                {APP_NAME}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-stone-700">
                生態、すみか、食べ物、保全状況を一次資料ベースで見比べる図鑑です。現在の収録データは上野動物園公式掲載種を初期データとして残し、毎日1種ずつ全生物へ拡張できる目録構造にしています。
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-md bg-[#e3ead6] px-3 py-3">
                <p className="text-xs font-black text-stone-600">掲載</p>
                <p className="mt-1 text-2xl font-black">{organisms.length}</p>
              </div>
              <div className="rounded-md bg-[#dce9ef] px-3 py-3">
                <p className="text-xs font-black text-stone-600">表示</p>
                <p className="mt-1 text-2xl font-black">{filteredOrganisms.length}</p>
              </div>
              <div className="rounded-md bg-[#f0dfbd] px-3 py-3">
                <p className="text-xs font-black text-stone-600">危惧</p>
                <p className="mt-1 text-2xl font-black">{threatenedCount}</p>
              </div>
            </div>
          </div>
        </header>

        <GroupOverview counts={groupCounts} />

        <section className="sticky top-0 z-10 mb-5 rounded-lg border border-stone-300 bg-white/95 p-4 shadow-sm backdrop-blur">
          <div className="grid gap-3 lg:grid-cols-[minmax(280px,1fr)_180px_180px_minmax(220px,260px)_auto]">
            <label className="flex h-11 min-w-0 items-center gap-2 rounded-md border border-stone-300 bg-white px-3 transition focus-within:border-[#2f5f46] focus-within:ring-2 focus-within:ring-[#bfd4c0]">
              <Search className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="名前・英名・学名・分類・生態で検索"
                className="w-full min-w-0 bg-transparent text-sm font-bold text-stone-900 outline-none placeholder:text-stone-400"
              />
            </label>

            <label className="min-w-0">
              <span className="sr-only">分類</span>
              <select
                value={group}
                onChange={(event) => setGroup(event.target.value)}
                className={selectClass(group)}
              >
                {groups.map((item) => (
                  <option key={item} value={item}>
                    分類: {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="min-w-0">
              <span className="sr-only">レッドリスト</span>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className={selectClass(status)}
              >
                {statuses.map((item) => (
                  <option key={item} value={item}>
                    状況: {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="min-w-0">
              <span className="sr-only">展示エリア</span>
              <select
                value={area}
                onChange={(event) => setArea(event.target.value)}
                className={selectClass(area)}
              >
                {areas.map((item) => (
                  <option key={item} value={item}>
                    エリア: {item === ALL ? item : areaLabel(item)}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              disabled={!hasFilters}
              onClick={() => {
                setQuery("");
                setGroup(ALL);
                setStatus(ALL);
                setArea(ALL);
              }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-stone-900 px-3 text-xs font-black text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              解除
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold text-stone-600">
            <span>一次資料のみを出典に使用</span>
            <span>{sourcePolicy || "各カードに一次資料を記録"}</span>
            <span>取得日: {generatedAt}</span>
            <span>公式写真は使用せず分類アイコンで表示</span>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          {filteredOrganisms.map((organism) => (
            <OrganismCard key={organism.id} organism={organism} />
          ))}
        </section>

        {filteredOrganisms.length === 0 && (
          <section className="rounded-lg border border-stone-300 bg-white p-8 text-center shadow-sm">
            <Search className="mx-auto h-8 w-8 text-stone-400" aria-hidden="true" />
            <p className="mt-3 font-bold text-stone-700">
              条件に合う生き物が見つかりません。
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
