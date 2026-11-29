import { techBannerImages } from "../../assets/navLinks"
import "./TechBanner.css"

const TechBanner = () => {
  return (
    <div className="tech-banner-container">
      <div className="banner-section">
      {techBannerImages.map((tech, i) => {
        return <div className="tech-container"  key={tech.id}>
            <img className="tech-logo" title={tech.name} src={tech.img} alt={tech.name} />
        </div>
      })}
      </div>
    </div>
  )
}

export default TechBanner