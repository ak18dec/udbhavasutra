import AppLayout from '../../../layouts/AppLayout'
import './insights.css'

const insights = [
  ['01','Observed pattern','Hypertension appears across three generations','Raghavan, Vikram and Aarav have documented instances. Medical records support this observation; it is not a diagnosis or prediction.','3 people · 18 records'],
  ['02','Shared ancestor','The Pune and Hyderabad branches converge','Four records indicate both branches descend from Govind and Tara Deshmukh, but one marriage link remains unverified.','4 people · 6 sources'],
  ['03','Potential discovery','Two physical traits recur in the Rao branch','Reported eye color and height patterns appear in three generations. No genetic conclusion can be made from this observation.','5 people · Hypothesis'],
]

function InsightsPage() {
  return (
    <AppLayout active="insights">
      <div className="insights-page">
        <header className="page-heading"><div><span className="eyebrow">Family Intelligence</span><h1>Discoveries in your archive</h1></div><button className="btn">Recalculate insights</button></header>
        <section className="insight-filter"><button className="active">All discoveries <b>12</b></button><button>Verified <b>4</b></button><button>Observations <b>5</b></button><button>Hypotheses <b>3</b></button></section>
        <div className="insights-grid">
          {insights.map(([num,type,title,body,meta])=><article className="insight-card plate" key={title}><div className="insight-card__top"><span>{num}</span><em>{type}</em></div><h2>{title}</h2><p>{body}</p><div className="insight-card__foot"><span>{meta}</span><a href="/explorer">Explore <b>→</b></a></div></article>)}
        </div>
      </div>
    </AppLayout>
  )
}

export default InsightsPage
