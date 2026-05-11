import {
  BookOpen,
  Bug,
  Circle,
  Dna,
  Feather,
  Fish,
  Globe2,
  Leaf,
  Microscope,
  PawPrint,
  Ruler,
  Search,
  ShieldAlert,
  Sparkles,
  Sprout,
  Utensils,
  Waves,
  X,
} from "lucide-react";
import React, { useMemo, useState } from "react";
import {
  generatedAt,
  groupOrder,
  organisms,
  redListDescriptions,
  sourcePolicy,
  statusOrder,
} from "./data/organisms.js";

const ALL = "すべて";
const APP_NAME = "デザイン動物図鑑";

const groupMeta = {
  哺乳類: {
    icon: PawPrint,
    tone: "bg-[#233f33] text-white",
    wash: "bg-[#e2ead8] text-[#233f33]",
    line: "border-[#8da483]",
  },
  鳥類: {
    icon: Feather,
    tone: "bg-[#244f66] text-white",
    wash: "bg-[#dce9ef] text-[#244f66]",
    line: "border-[#8aa8b6]",
  },
  爬虫類: {
    icon: Leaf,
    tone: "bg-[#49652f] text-white",
    wash: "bg-[#e3ecd2] text-[#344b23]",
    line: "border-[#a6b986]",
  },
  両生類: {
    icon: Waves,
    tone: "bg-[#23625f] text-white",
    wash: "bg-[#d9ebe8] text-[#1f514e]",
    line: "border-[#87aca8]",
  },
  魚類: {
    icon: Fish,
    tone: "bg-[#245d7a] text-white",
    wash: "bg-[#dceaf0] text-[#20475e]",
    line: "border-[#8aafbf]",
  },
  昆虫類: {
    icon: Bug,
    tone: "bg-[#6b5528] text-white",
    wash: "bg-[#efe4c6] text-[#51401d]",
    line: "border-[#b9a46e]",
  },
  無脊椎動物: {
    icon: Circle,
    tone: "bg-[#5b5365] text-white",
    wash: "bg-[#e5e1ea] text-[#443d4d]",
    line: "border-[#a39aac]",
  },
  植物: {
    icon: Sprout,
    tone: "bg-[#2f5f46] text-white",
    wash: "bg-[#e3ead6] text-[#234734]",
    line: "border-[#8cae86]",
  },
  菌類: {
    icon: Circle,
    tone: "bg-[#6a4e38] text-white",
    wash: "bg-[#eadfce] text-[#503a29]",
    line: "border-[#b59b78]",
  },
  原生生物: {
    icon: Microscope,
    tone: "bg-[#4e5b76] text-white",
    wash: "bg-[#e0e5ee] text-[#384358]",
    line: "border-[#9ca8be]",
  },
  細菌: {
    icon: Microscope,
    tone: "bg-[#6a3f5f] text-white",
    wash: "bg-[#eadde7] text-[#513049]",
    line: "border-[#b88dac]",
  },
  古細菌: {
    icon: Microscope,
    tone: "bg-[#5f4930] text-white",
    wash: "bg-[#eadfce] text-[#473624]",
    line: "border-[#b69c78]",
  },
  その他: {
    icon: Circle,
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

const kingdomLabels = {
  Animalia: "動物界",
  Plantae: "植物界",
  Fungi: "菌界",
  Bacteria: "細菌",
  Archaea: "古細菌",
  Chromista: "クロミスタ",
  Protista: "原生生物",
};

function normalize(value) {
  return String(value || "").toLowerCase();
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function kingdomLabel(value) {
  return kingdomLabels[value] || value || "未分類";
}

function fallbackText(value) {
  return value || "一次資料で確認中";
}

function matchesSearch(organism, query) {
  if (!query) return true;

  const ecology = organism.ecology || {};
  const searchable = [
    organism.japaneseName,
    organism.englishName,
    organism.scientificName,
    organism.group,
    organism.kingdom,
    kingdomLabel(organism.kingdom),
    organism.classification,
    organism.distribution,
    organism.habitat,
    organism.food,
    organism.size,
    ecology.habitat,
    ecology.distribution,
    ecology.food,
    ecology.behavior,
    ecology.lifeHistory,
    ecology.size,
    ecology.conservation,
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
        {fallbackText(children)}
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
      <span className="font-bold">{redList?.label || "未評価"}</span>
    </span>
  );
}

function GroupMark({ group }) {
  const meta = groupMeta[group] || groupMeta.その他;
  const Icon = meta.icon;

  return (
    <span className={`inline-grid h-10 w-10 place-items-center rounded-md ${meta.tone}`}>
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

function SourceChips({ organism }) {
  const sources = organism.primarySources || [];
  if (sources.length === 0) {
    return <span className="text-xs font-bold text-stone-500">出典確認中</span>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {sources.slice(0, 4).map((source, index) => (
        <span
          key={`${organism.id}-${source.publisher || source.title}-${index}`}
          className="inline-flex items-center rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-black text-stone-700"
          title={`${source.title || source.publisher} / ${(source.usedFor || []).join(", ")}`}
        >
          {source.publisher || source.title}
        </span>
      ))}
    </div>
  );
}

function OrganismCard({ organism }) {
  const meta = groupMeta[organism.group] || groupMeta.その他;
  const ecology = organism.ecology || {};
  const illustration = organism.illustration || {};

  return (
    <article
      className={`overflow-hidden rounded-lg border bg-[#fffdf7] shadow-[0_12px_30px_rgba(37,32,25,0.08)] ${meta.line}`}
    >
      <div className="grid gap-0 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="relative border-b border-stone-200 bg-[#e9e2d1] lg:border-b-0 lg:border-r">
          <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
            <img
              src={illustration.src}
              alt={illustration.alt || `${organism.japaneseName}のリアルな生物イラスト`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <GroupMark group={organism.group} />
            <span className={`rounded-full px-2.5 py-1 text-xs font-black ${meta.wash}`}>
              {organism.group}
            </span>
          </div>
        </div>

        <div className="min-w-0 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-black text-stone-600">
                  {kingdomLabel(organism.kingdom)}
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
          </div>

          <div className="mt-3 border-l-4 border-[#8da483] bg-[#f4f0e6] px-3 py-3">
            <p className="text-xs font-black text-stone-500">生態メモ</p>
            <p className="mt-1 text-sm leading-7 text-stone-700">{organism.summary}</p>
          </div>

          <div className="mt-4 grid gap-x-5 gap-y-3 border-t border-stone-200 pt-4 sm:grid-cols-2">
            <Field icon={BookOpen} label="分類">
              {organism.classification}
            </Field>
            <Field icon={Globe2} label="分布">
              {ecology.distribution || organism.distribution}
            </Field>
            <Field icon={Sprout} label="すみか・生育環境">
              {ecology.habitat || organism.habitat}
            </Field>
            <Field icon={Utensils} label="栄養・食性">
              {ecology.food || organism.food}
            </Field>
            <Field icon={Ruler} label="大きさ">
              {ecology.size || organism.size}
            </Field>
            <Field icon={Dna} label="行動・生活史">
              {[ecology.behavior, ecology.lifeHistory].filter(Boolean).join("\n")}
            </Field>
            <Field icon={ShieldAlert} label="保全メモ" wide>
              {[organism.redList?.text, ecology.conservation].filter(Boolean).join("\n")}
            </Field>
          </div>

          <div className="mt-4 border-t border-stone-200 pt-3">
            <p className="mb-2 text-xs font-black text-stone-500">確認に使う資料</p>
            <SourceChips organism={organism} />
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
  const [kingdom, setKingdom] = useState(ALL);

  const groups = useMemo(() => {
    const present = new Set(organisms.map((organism) => organism.group));
    return [ALL, ...groupOrder.filter((item) => present.has(item))];
  }, []);

  const statuses = useMemo(() => {
    const present = new Set(organisms.map((organism) => organism.redList?.code || "NE"));
    return [ALL, ...statusOrder.filter((item) => present.has(item))];
  }, []);

  const kingdoms = useMemo(() => {
    const values = unique(organisms.map((organism) => organism.kingdom)).sort((a, b) =>
      kingdomLabel(a).localeCompare(kingdomLabel(b), "ja")
    );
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
        const kingdomMatch = kingdom === ALL || organism.kingdom === kingdom;

        return groupMatch && statusMatch && kingdomMatch && matchesSearch(organism, normalizedQuery);
      })
      .sort((a, b) => {
        const groupDiff = groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group);
        return groupDiff || a.japaneseName.localeCompare(b.japaneseName, "ja");
      });
  }, [group, kingdom, query, status]);

  const threatenedCount = useMemo(
    () => organisms.filter((organism) => ["CR", "EN", "VU"].includes(organism.redList?.code)).length,
    []
  );

  const hasFilters = query || group !== ALL || status !== ALL || kingdom !== ALL;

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
                <span className="inline-flex items-center gap-2 rounded-full border border-[#99b690] bg-white px-3 py-1.5 text-xs font-black text-[#2f5f46]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  AI生成リアルイラスト掲載
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-black tracking-normal text-stone-950 sm:text-4xl">
                {APP_NAME}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-stone-700">
                動物を中心に、植物・菌類・微生物まで広げられる生態図鑑です。資料は公的・学術データベースと原典資料を優先し、外部サイトへ飛ばさずに探せる目録として整理しています。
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
                <p className="text-xs font-black text-stone-600">危機</p>
                <p className="mt-1 text-2xl font-black">{threatenedCount}</p>
              </div>
            </div>
          </div>
        </header>

        <GroupOverview counts={groupCounts} />

        <section className="sticky top-0 z-10 mb-5 rounded-lg border border-stone-300 bg-white/95 p-4 shadow-sm backdrop-blur">
          <div className="grid gap-3 lg:grid-cols-[minmax(280px,1fr)_180px_180px_180px_auto]">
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
              <span className="sr-only">分類群</span>
              <select
                value={group}
                onChange={(event) => setGroup(event.target.value)}
                className={selectClass(group)}
              >
                {groups.map((item) => (
                  <option key={item} value={item}>
                    分類群: {item}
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
                    保全: {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="min-w-0">
              <span className="sr-only">界</span>
              <select
                value={kingdom}
                onChange={(event) => setKingdom(event.target.value)}
                className={selectClass(kingdom)}
              >
                {kingdoms.map((item) => (
                  <option key={item} value={item}>
                    界: {item === ALL ? item : kingdomLabel(item)}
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
                setKingdom(ALL);
              }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-stone-900 px-3 text-xs font-black text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              解除
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold text-stone-600">
            <span>{sourcePolicy}</span>
            <span>更新日: {generatedAt}</span>
            <span>公式写真は使用せず、各カードに保存済みAI生成イラストを表示</span>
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
              条件に合う生物が見つかりません。
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
