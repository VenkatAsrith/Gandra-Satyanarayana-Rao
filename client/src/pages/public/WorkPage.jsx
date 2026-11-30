import React, { useState, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import WorkSpreads from '../../components/public/WorkSpreads';
import { api } from '../../services/api';
import { useLanguage } from '../../i18n/LanguageContext';

export default function WorkPage() {
  const { isTelugu, formatDate } = useLanguage();
  const [settings, setSettings] = useState(null);
  const [projects, setProjects] = useState([]);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = isTelugu
      ? 'అభివృద్ధి పనులు & శాసనసభ రికార్డు | గండ్ర సత్యనారాయణ రావు'
      : 'Development Works & Legislative Record | Gandra Satyanarayana Rao';

    const loadData = async () => {
      try {
        const [settRes, projRes, actRes] = await Promise.all([
          api.getSettings(),
          api.getProjects('limit=100'),
          api.getActivities('limit=100')
        ]);
        if (settRes?.data) setSettings(settRes.data);
        if (projRes?.data) setProjects(projRes.data);
        if (actRes?.data) setActivities(actRes.data);
      } catch (err) {
        console.error('Error loading work page:', err);
      }
    };

    loadData();
  }, [isTelugu]);

  return (
    <>
      <Header settings={settings} />
      <main id="main-content">
        {/* Page Header */}
        <section className="page-header-section">
          <div className="container">
            <div className="page-header-content">
              <div className="tag-label saffron">
                {isTelugu ? 'భూపాలపల్లి సమగ్ర ప్రగతి & శాసనసభ వేదిక' : 'Constituency Development & Legislative Record'}
              </div>
              <h1 className="page-header-title">
                {isTelugu ? 'అభివృద్ధి పనులు & శాసనసభ గళం' : 'Development Works & Legislative Interventions'}
              </h1>
              <p className="page-header-subtitle">
                {isTelugu
                  ? 'భూపాలపల్లి నియోజకవర్గంలో మంజూరైన ప్రధాన సాగునీరు, దేవాలయాలు, విద్యుత్, గృహనిర్మాణ ప్రాజెక్టులు మరియు తెలంగాణ శాసనసభలో ప్రజా సమస్యలపై లేవనెత్తిన అధికారిక ప్రశ్నల సమగ్ర నివేదిక.'
                  : 'A comprehensive chronicle of major infrastructure sanctions, irrigation modernizations, welfare housing, and documented floor questions delivered in the Telangana Legislative Assembly by MLA Gandra Satyanarayana Rao.'}
              </p>
            </div>
          </div>
        </section>

        {/* Development Works & Key Sanctions Section */}
        <WorkSpreads projects={projects} />

        {/* Legislative Interventions Section */}
        <section id="assembly" className="section bg-off-white">
          <div className="container">
            <div style={{ maxWidth: '850px', marginBottom: '2.5rem' }}>
              <div className="tag-label green">
                {isTelugu ? 'అధికారిక హన్సార్డ్ రికార్డు' : 'Official Hansard Proceedings'}
              </div>
              <h2 className="section-title">
                {isTelugu ? 'ప్రజా సమస్యలకై శాసనసభలో గళం' : 'Documented Assembly Interventions'}
              </h2>
              <p className="section-subtitle">
                {isTelugu
                  ? 'శాసనసభ రికార్డుల ద్వారా నమోదైన ముఖ్యమైన ప్రసంగాలు, రైతాంగ హక్కులు మరియు విధానపరమైన డిమాండ్లు.'
                  : 'Chronological proceedings and policy interventions delivered on the floor of the House.'}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {activities
                .filter((a) => a.category === 'legislative' || a.isHighlighted)
                .map((act) => {
                  const actTitle = (isTelugu && act.translations?.te?.title) ? act.translations.te.title : act.title;
                  const actSummary = (isTelugu && act.translations?.te?.summary) ? act.translations.te.summary : act.summary;
                  const dateStr = act.activityDate ? formatDate(act.activityDate) : (isTelugu ? 'సభా రికార్డు' : 'Session Record');

                  return (
                    <div
                      key={act._id}
                      style={{
                        background: '#FFFFFF',
                        padding: '2rem',
                        borderRadius: '16px',
                        border: '1px solid var(--border)',
                        boxShadow: '0 4px 16px rgba(0,0,0,0.02)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.75rem' }}>
                        <span className="tag-label green">
                          {act.categoryLabel || (isTelugu ? 'శాసనసభ ప్రశ్న' : 'Legislative Question')}
                        </span>
                        <span style={{ fontSize: '0.85rem', color: 'var(--gray)', fontWeight: 600 }}>
                          {dateStr}
                        </span>
                      </div>

                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--black)', marginBottom: '0.75rem' }}>
                        {actTitle}
                      </h3>
                      <p style={{ fontSize: '0.95rem', color: 'var(--gray-dark)', lineHeight: 1.7 }}>
                        {actSummary}
                      </p>
                      <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--gray)' }}>
                        <strong>{isTelugu ? 'హన్సార్డ్ ప్రొసీడింగ్స్:' : 'Hansard Record:'}</strong> {act.sourceLabel || 'Telangana Legislative Assembly Proceedings'}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}
