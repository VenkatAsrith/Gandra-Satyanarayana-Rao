import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { resolveMediaUrl } from '../../services/api';

export const DEFAULT_PROJECTS = [
  {
    _id: 'proj-canal',
    slug: 'ghanapur-canal-modernization',
    category: 'agriculture',
    categoryLabel: 'Irrigation Modernization',
    categoryLabelTe: 'సాగునీటి ఆధునికీకరణ',
    title: 'Ghanapur Reservoir Crop Canals Modernization',
    titleTe: 'ఘనపూర్ రిజర్వాయర్ పంట కాలువల ఆధునికీకరణ',
    summary:
      'Announced sanction of ₹31 crore for the comprehensive modernization and concrete lining of four major crop canals under the Ghanapur reservoir. Works safeguard water security for 44,000 acres utilizing Devadula lift irrigation networks and Sriram Sagar Project (SRSP) allocations.',
    summaryTe:
      'ఘనపూర్ రిజర్వాయర్ పరిధిలోని 4 ప్రధాన పంట కాలువల ఆధునికీకరణ మరియు కాంక్రీట్ లైనింగ్ పనుల కోసం ₹31 కోట్లు మంజూరు. దేవాదుల మరియు ఎస్సారెస్పీ కాల్వల ద్వారా 44,000 ఎకరాల రైతులకు సాగునీటి భద్రత లభిస్తుంది.',
    amountFormatted: '₹31 Crore Sanction',
    amountFormattedTe: '₹31 కోట్ల మంజూరు',
    statusNote: 'Tenders completed · Works progressing',
    statusNoteTe: 'టెండర్లు పూర్తి · పనులు పురోగతిలో ఉన్నాయి',
    representativeAction: 'Secured state government cabinet approval and budgetary allocation',
    representativeActionTe: 'రాష్ట్ర కేబినెట్ ఆమోదం & నిధుల కేటాయింపు సాధించారు',
    mediaUrl: '/images/work/irrigation.jpg',
    mandal: 'Ghanapuram',
    mandalTe: 'ఘనపూర్',
    stats: [
      { val: '₹31 Cr', valTe: '₹31 కోట్లు', lbl: 'Sanction', lblTe: 'మంజూరు నిధులు' },
      { val: '44,000', valTe: '44,000', lbl: 'Acres Irrigated', lblTe: 'సాగునీటి విస్తీర్ణం (ఎకరాలు)' },
      { val: '4 Canals', valTe: '4 కాలువలు', lbl: 'Major Canals', lblTe: 'ప్రధాన పంట కాల్వలు' }
    ]
  },
  {
    _id: 'proj-temple',
    slug: 'kotanchu-temple-restoration',
    category: 'heritage',
    categoryLabel: 'Heritage & Tourism',
    categoryLabelTe: 'ఆధ్యాత్మికం & పర్యాటకం',
    title: 'Kotanchu Sri Lakshmi Narasimha Swamy Temple Upgrade',
    titleTe: 'కోటంచ శ్రీ లక్ష్మీ నరసింహ స్వామి ఆలయ సమగ్ర అభివృద్ధి',
    summary:
      'Special development initiative securing ₹12.15 crore for temple conservation, modern queue complexes, annadanam dining halls, and tourism amenities at Sri Lakshmi Narasimha Swamy Temple in Kotanchu, Regonda mandal.',
    summaryTe:
      'రేగొండ మండలంలోని ప్రసిద్ధ కోటంచ లక్ష్మీ నరసింహ స్వామి ఆలయ పరిరక్షణ, భక్తుల క్యూ కాంప్లెక్స్, నిత్య అన్నదాన సత్రాలు మరియు పర్యాటక వసతుల కోసం ₹12.15 కోట్లు మంజూరు సాధించారు.',
    amountFormatted: '₹12.15 Crore Sanction',
    amountFormattedTe: '₹12.15 కోట్ల మంజూరు',
    statusNote: 'Construction progressing on pilgrim amenities',
    statusNoteTe: 'నిర్మాణ పనులు ముమ్మరంగా సాగుతున్నాయి',
    representativeAction: 'Spearheaded proposal to Tourism & Endowments department',
    representativeActionTe: 'దేవాదాయ మరియు పర్యాటక శాఖల ద్వారా నిధుల మంజూరు',
    mediaUrl: '/images/work/temple.jpg',
    mandal: 'Regonda',
    mandalTe: 'రేగొండ',
    stats: [
      { val: '₹12.15 Cr', valTe: '₹12.15 కోట్లు', lbl: 'Tourism Sanction', lblTe: 'పర్యాటక నిధులు' },
      { val: 'Regonda', valTe: 'రేగొండ', lbl: 'Mandal', lblTe: 'మండలం' }
    ]
  },
  {
    _id: 'proj-housing',
    slug: 'indiramma-housing-monitoring',
    category: 'welfare',
    categoryLabel: 'Housing & Welfare',
    categoryLabelTe: 'సంక్షేమం & గృహనిర్మాణం',
    title: 'Indiramma Housing Scheme Implementation & Monitoring',
    titleTe: 'ఇందిరమ్మ ఇండ్ల పథకం అమలు & క్షేత్రస్థాయి పరిశీలన',
    summary:
      'Direct monitoring across all gram panchayats to ensure transparent allotment of Indiramma subsidized homes to economically weaker sections. ₹5 lakh per unit state assistance with zero contractor interference.',
    summaryTe:
      'భూపాలపల్లి నియోజకవర్గంలోని అన్ని గ్రామపంచాయతీల్లో నిరుపేద అర్హులకే ఇందిరమ్మ ఇండ్లు దక్కేలా అధికారులకు ఆదేశాలు. మధ్యవర్తుల ప్రమేయం లేకుండా ప్రతి యూనిట్‌కు ₹5 లక్షల ప్రభుత్వ సాయం అందజేత.',
    amountFormatted: '₹5 Lakh / House Subsidy',
    amountFormattedTe: 'ఇంటికి ₹5 లక్షల సాయం',
    statusNote: 'Enrolment and site approvals underway',
    statusNoteTe: 'దరఖాస్తుల నమోదు మరియు స్థలాల పరిశీలన',
    representativeAction: 'Direct camp office monitoring to eliminate middlemen',
    representativeActionTe: 'క్యాంపు కార్యాలయం ద్వారా నేరుగా పర్యవేక్షణ',
    mediaUrl: '/images/work/housing.jpg',
    mandal: 'Constituency Wide',
    mandalTe: 'నియోజకవర్గ వ్యాప్తంగా',
    stats: [
      { val: '₹5 Lakh', valTe: '₹5 లక్షలు', lbl: 'Unit Subsidy', lblTe: 'ఒక్కో ఇంటికి సాయం' },
      { val: '3,500+', valTe: '3,500+', lbl: 'Target Beneficiaries', lblTe: 'లబ్ధిదారుల లక్ష్యం' }
    ]
  },
  {
    _id: 'proj-chityal-infra',
    slug: 'chityal-rural-infrastructure',
    category: 'development',
    categoryLabel: 'Civic Infrastructure',
    categoryLabelTe: 'గ్రామీణ మౌలిక వసతులు',
    title: 'Foundation Laid for ₹2.14 Crore Development Works in Chityal',
    titleTe: 'రూ.2.14 కోట్లతో చిట్యాల మండలంలో అభివృద్ధి పనుల శంకుస్థాపన',
    summary:
      'Groundbreaking of high-priority rural infrastructure across Chityal Mandal, including modern Mahila Samakhya community buildings, child-friendly Anganwadi centers, and new Gram Panchayat administrative buildings.',
    summaryTe:
      'చిట్యాల మండలంలో సుమారు రూ.2.14 కోట్ల వ్యయంతో పలు గ్రామీణ అభివృద్ధి పనులకు (మహిళా సమాఖ్య భవనాలు, ఆధునిక అంగన్వాడీ కేంద్రాలు, జీపీ భవనాలు) భూపాలపల్లి ఎమ్మెల్యే గండ్ర సత్యనారాయణ రావు శంకుస్థాపన చేశారు.',
    amountFormatted: '₹2.14 Crore Sanction',
    amountFormattedTe: '₹2.14 కోట్ల మంజూరు',
    statusNote: 'Foundation stones laid · Construction active',
    statusNoteTe: 'శిలాఫలకాల ఆవిష్కరణ · పనులు ప్రారంభం',
    representativeAction: 'Sanctioned under Special Development Grants',
    representativeActionTe: 'ప్రత్యేక అభివృద్ధి నిధుల ద్వారా మంజూరు',
    mediaUrl: '/images/updates/chityal-development.jpg',
    mandal: 'Chityal',
    mandalTe: 'చిట్యాల',
    stats: [
      { val: '₹2.14 Cr', valTe: '₹2.14 కోట్లు', lbl: 'Works Sanction', lblTe: 'మంజూరు నిధులు' },
      { val: '7 GPs', valTe: '7 గ్రామాలు', lbl: 'Habitations', lblTe: 'లబ్ధి గ్రామాలు' }
    ]
  },
  {
    _id: 'proj-substations',
    slug: 'substations-power-grid',
    category: 'energy',
    categoryLabel: 'Power & Sub-stations',
    categoryLabelTe: 'విద్యుత్ & సబ్‌స్టేషన్లు',
    title: '33/11 KV Sub-stations for Uninterrupted Agrarian Power',
    titleTe: 'నిరంతర వ్యవసాయ విద్యుత్ సరఫరాకై 33/11 కేవీ సబ్‌స్టేషన్లు',
    summary:
      'Inauguration of three 33/11 KV sub-stations (₹2 crore each) in Tekumatla and surrounding mandals alongside Deputy CM Mallu Bhatti Vikramarka, stabilizing low-voltage agricultural pump feeders and domestic supply.',
    summaryTe:
      'రైతాంగానికి నాణ్యమైన లో-వోల్టేజ్ రహిత విద్యుత్ అందించేందుకు ఒక్కొక్కటి ₹2 కోట్ల వ్యయంతో 33/11 కేవీ విద్యుత్ సబ్‌స్టేషన్ల నిర్మాణం మరియు ప్రారంభోత్సవం.',
    amountFormatted: '₹6 Crore Power Sanction',
    amountFormattedTe: '₹6 కోట్ల విద్యుత్ పనులు',
    statusNote: 'Sub-stations commissioned and functional',
    statusNoteTe: 'సబ్‌స్టేషన్లు అందుబాటులోకి వచ్చాయి',
    representativeAction: 'Inaugurated alongside Deputy CM Mallu Bhatti Vikramarka',
    representativeActionTe: 'ఉప ముఖ్యమంత్రి భట్టి విక్రమార్క గారితో కలిసి ప్రారంభం',
    mediaUrl: '/images/work/landscape.jpg',
    mandal: 'Tekumatla & Chityal',
    mandalTe: 'టేకుమట్ల & చిట్యాల',
    stats: [
      { val: '₹6 Cr', valTe: '₹6 కోట్లు', lbl: 'Power Sanction', lblTe: 'విద్యుత్ నిధులు' },
      { val: '3 Units', valTe: '3 కేంద్రాలు', lbl: '33/11 KV Stations', lblTe: 'సబ్‌స్టేషన్లు' },
      { val: '18', valTe: '18 గ్రామాలు', lbl: 'Villages Stabilized', lblTe: 'లబ్ధి గ్రామాలు' }
    ]
  },
  {
    _id: 'proj-bhupalpalle-rural',
    slug: 'bhupalpalle-rural-tour-infra',
    category: 'development',
    categoryLabel: 'Rural Community Centers',
    categoryLabelTe: 'గ్రామీణాభివృద్ధి & మహిళా కేంద్రాలు',
    title: 'Mahila Samakhya Buildings & Anganwadi Centers in 13 Villages',
    titleTe: 'భూపాలపల్లి రూరల్ మండలంలో మహిళా భవనాలు & అంగన్వాడీ కేంద్రాలు',
    summary:
      'Sanction and foundation ceremonies for permanent Mahila Samakhya community self-help halls and Anganwadi centers across 13 habitations in Bhupalpalle Rural Mandal including Nagaram, Dudekulapalli, Gollabuddhram, and Rampur.',
    summaryTe:
      'భూపాలపల్లి రూరల్ మండల పరిధిలోని నాగరం, దూదేకులపల్లి, గొల్లబుద్ధారం, రాంపూర్ తదితర 13 గ్రామాల్లో శాశ్వత మహిళా సమాఖ్య భవనాలు మరియు నూతన అంగన్వాడీ కేంద్రాల నిర్మాణాలకు శంకుస్థాపన.',
    amountFormatted: 'State Rural Grants',
    amountFormattedTe: 'గ్రామీణ అభివృద్ధి నిధులు',
    statusNote: 'Foundation stones unveiled · Works progressing',
    statusNoteTe: 'శంకుస్థాపనలు పూర్తి · పనులు ముమ్మరం',
    representativeAction: 'Extensive whirlwind tour and direct grassroots sanctions',
    representativeActionTe: 'నియోజకవర్గ పర్యటనలో నేరుగా నిధుల కేటాయింపు',
    mediaUrl: '/images/updates/bhupalpalle-rural-welfare-tour-1.jpg',
    mandal: 'Bhupalpalle Rural',
    mandalTe: 'భూపాలపల్లి రూరల్',
    stats: [
      { val: '13', valTe: '13 గ్రామాలు', lbl: 'Habitations', lblTe: 'లబ్ధి గ్రామాలు' },
      { val: '100%', valTe: '100%', lbl: 'Community Access', lblTe: 'మహిళా స్వయం సహాయం' }
    ]
  }
];

export default function WorkSpreads({ projects }) {
  const { isTelugu, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');

  // Categories definitions
  const categories = useMemo(
    () => [
      { key: 'all', label: isTelugu ? 'అన్ని అభివృద్ధి పనులు' : 'All Works' },
      { key: 'agriculture', label: isTelugu ? 'సాగునీరు & వ్యవసాయం' : 'Irrigation & Canals' },
      { key: 'heritage', label: isTelugu ? 'ఆలయాలు & ఆధ్యాత్మికం' : 'Heritage & Temples' },
      { key: 'welfare', label: isTelugu ? 'గృహనిర్మాణం & సంక్షేమం' : 'Housing & Welfare' },
      { key: 'development', label: isTelugu ? 'గ్రామీణాభివృద్ధి' : 'Civic Infrastructure' },
      { key: 'energy', label: isTelugu ? 'విద్యుత్ & సబ్‌స్టేషన్లు' : 'Power & Sub-stations' }
    ],
    [isTelugu]
  );

  // Combine database projects with default fallback records
  const allProjects = useMemo(() => {
    if (projects && Array.isArray(projects) && projects.length > 0) {
      // Merge unique projects based on slug or _id
      const apiIds = new Set(projects.map((p) => p.slug || p._id));
      const filteredDefaults = DEFAULT_PROJECTS.filter((dp) => !apiIds.has(dp.slug) && !apiIds.has(dp._id));
      return [...projects, ...filteredDefaults];
    }
    return DEFAULT_PROJECTS;
  }, [projects]);

  // Filter based on active category
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return allProjects;
    return allProjects.filter((p) => p.category === activeCategory);
  }, [allProjects, activeCategory]);

  const leadProject = filteredProjects[0];
  const secondaryProjects = filteredProjects.slice(1);

  return (
    <section className="section bg-sand" id="development-works" aria-label="Constituency Development Works">
      <div className="container">
        {/* Section Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div style={{ maxWidth: '820px' }}>
            <div className="tag-label saffron">
              {isTelugu ? 'క్షేత్రస్థాయి ప్రగతి & అభివృద్ధి' : 'Constituency Development & Infrastructure'}
            </div>
            <h2 className="section-title" style={{ marginTop: '0.5rem', marginBottom: '0.75rem' }}>
              {isTelugu ? 'భూపాలపల్లి సమగ్ర ప్రగతి ప్రస్థానం' : 'Documented Development Works & Key Sanctions'}
            </h2>
            <p className="section-subtitle" style={{ margin: 0 }}>
              {isTelugu
                ? 'రైతాంగానికి సాగునీరు, మహిళా సాధికారత, గ్రామీణ రోడ్లు, విద్యుత్ నెట్‌వర్క్ మరియు ఇందిరమ్మ సంక్షేమ పథకాల అమలులో ఎమ్మెల్యే గండ్ర సత్యనారాయణ రావు సాధించిన విజయాలు.'
                : 'Verified infrastructure projects, irrigation modernizations, temple restorations, and public amenities sanctioned and executed under the leadership of MLA Gandra Satyanarayana Rao.'}
            </p>
          </div>

          <div>
            <Link to="/work" className="btn-pill btn-secondary">
              {isTelugu ? 'పూర్తి నివేదిక చూడండి' : 'Full Development Record'}
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="dev-category-filter-bar" role="tablist" aria-label="Development Categories">
          {categories.map((cat) => {
            const count =
              cat.key === 'all'
                ? allProjects.length
                : allProjects.filter((p) => p.category === cat.key).length;

            return (
              <button
                key={cat.key}
                type="button"
                className={`dev-filter-chip ${activeCategory === cat.key ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.key)}
                role="tab"
                aria-selected={activeCategory === cat.key}
              >
                <span>{cat.label}</span>
                <span className="dev-chip-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Development Projects Showcase */}
        {filteredProjects.length === 0 ? (
          <div className="dev-empty-state">
            <p>{isTelugu ? 'ఈ వర్గంలో ప్రస్తుతం ప్రాజెక్టులు అందుబాటులో లేవు.' : 'No projects found in this category.'}</p>
          </div>
        ) : (
          <div className="dev-asymmetric-grid">
            {/* Featured Lead Card */}
            {leadProject && (
              <article className="dev-lead-card">
                <div className="dev-lead-media">
                  <img
                    src={resolveMediaUrl(leadProject.mediaUrl || '/images/work/irrigation.jpg')}
                    alt={isTelugu ? (leadProject.translations?.te?.title || leadProject.titleTe || leadProject.title) : leadProject.title}
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = '/images/work/landscape.jpg';
                    }}
                  />
                  <span className="dev-lead-pill">
                    {isTelugu
                      ? (leadProject.translations?.te?.categoryLabel || leadProject.categoryLabelTe || leadProject.categoryLabel)
                      : (leadProject.categoryLabel || 'Major Initiative')}
                  </span>
                </div>

                <div className="dev-lead-content">
                  <div className="dev-lead-meta-row">
                    <span className="dev-lead-amount">
                      {isTelugu
                        ? (leadProject.amountFormattedTe || leadProject.amountFormatted || 'ప్రభుత్వ మంజూరు')
                        : (leadProject.amountFormatted || 'Sanctioned')}
                    </span>
                    <span className="dev-status-tag">
                      ✓ {isTelugu
                        ? (leadProject.translations?.te?.statusNote || leadProject.statusNoteTe || leadProject.statusNote)
                        : (leadProject.statusNote || 'In Progress')}
                    </span>
                  </div>

                  <h3 className="dev-lead-title">
                    {isTelugu
                      ? (leadProject.translations?.te?.title || leadProject.titleTe || leadProject.title)
                      : leadProject.title}
                  </h3>

                  <p className="dev-lead-desc">
                    {isTelugu
                      ? (leadProject.translations?.te?.summary || leadProject.summaryTe || leadProject.summary)
                      : leadProject.summary}
                  </p>

                  {/* Statistics Strip */}
                  {leadProject.stats && leadProject.stats.length > 0 && (
                    <div className="dev-lead-stats-strip">
                      {leadProject.stats.map((st, i) => (
                        <div key={i} className="dev-lead-stat-item">
                          <span className="dev-stat-number">
                            {isTelugu ? (st.valTe || st.val) : st.val}
                          </span>
                          <span className="dev-stat-label">
                            {isTelugu ? (st.lblTe || st.lbl) : st.lbl}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="dev-lead-action">
                    <div className="dev-action-note">
                      <strong>{t('works.actionTaken', isTelugu ? 'ప్రజాప్రతినిధి చొరవ' : 'Action Initiated')}:</strong>{' '}
                      {isTelugu
                        ? (leadProject.translations?.te?.representativeAction || leadProject.representativeActionTe || leadProject.representativeAction)
                        : leadProject.representativeAction}
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* Secondary Grid Cards */}
            {secondaryProjects.length > 0 && (
              <div className="dev-secondary-grid">
                {secondaryProjects.map((proj) => {
                  const projTitle = isTelugu
                    ? (proj.translations?.te?.title || proj.titleTe || proj.title)
                    : proj.title;
                  const projSummary = isTelugu
                    ? (proj.translations?.te?.summary || proj.summaryTe || proj.summary)
                    : proj.summary;
                  const projCat = isTelugu
                    ? (proj.translations?.te?.categoryLabel || proj.categoryLabelTe || proj.categoryLabel)
                    : (proj.categoryLabel || 'Public Welfare');
                  const projAction = isTelugu
                    ? (proj.translations?.te?.representativeAction || proj.representativeActionTe || proj.representativeAction)
                    : (proj.representativeAction || 'Documented Initiative');
                  const projAmount = isTelugu
                    ? (proj.amountFormattedTe || proj.amountFormatted || 'ప్రభుత్వ మంజూరు')
                    : (proj.amountFormatted || 'State Sanction');
                  const projMandal = isTelugu
                    ? (proj.mandalTe || proj.mandal || 'భూపాలపల్లి')
                    : (proj.mandal || 'Bhupalpalle');

                  return (
                    <article key={proj._id || proj.slug} className="dev-secondary-card">
                      <div className="dev-sec-media">
                        <img
                          src={resolveMediaUrl(proj.mediaUrl || '/images/work/landscape.jpg')}
                          alt={projTitle}
                          loading="lazy"
                          onError={(e) => {
                            e.target.src = '/images/work/landscape.jpg';
                          }}
                        />
                        <span className="dev-sec-pill">{projCat}</span>
                      </div>
                      <div className="dev-sec-content">
                        <div className="dev-sec-meta">
                          <span className="dev-sec-amount">{projAmount}</span>
                          <span className="dev-sec-mandal">{projMandal}</span>
                        </div>
                        <h4 className="dev-sec-title">{projTitle}</h4>
                        <p className="dev-sec-text">{projSummary}</p>
                        <div className="dev-sec-attribution">
                          <strong>{t('works.actionTaken', isTelugu ? 'చొరవ' : 'Action')}:</strong> {projAction}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
