import {projectList} from "../../assets/navLinks"
import "./Project.css"
import { FaRegFolderOpen } from "react-icons/fa6";
import { FaCode } from "react-icons/fa";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Parallax, Pagination, Navigation } from 'swiper/modules';

const Project = () => {

 

  return (
    <div className="project-section-container" id="projects">
          <h2 className="projects-title">My <span style={{ fontFamily:'"Ephesis", cursive'}} className="accent">Projects</span></h2>
        <div className="project-section">
              <Swiper
                  style={{
                      '--swiper-navigation-color': '#fff',
                      '--swiper-pagination-color': '#fff',
                      width:"100%",
                  }}
                  speed={600}
                  parallax={true}
                  pagination={{
                      clickable: true,
                  }}
                  navigation={true}
                  modules={[Parallax, Pagination, Navigation]}
                  className="mySwiper"
              >
                  <div
                      slot="container-start"
                      className="parallax-bg"
                      style={{
                          'backgroundImage':
                              'url(https://swiperjs.com/demos/images/abstract-1.jpg)',
                      }}
                      data-swiper-parallax="-23%"
                  ></div>
                  {projectList.map((project, i) => {
                      return <SwiperSlide key={project.id}>
                        <div style={{ zIndex: i + 1, marginBottom: i + 1 * 2 }} className="project-container" key={project.id}>
                          <div className="project-left-content">
                              <img src={project.displayImage} alt={project.name} />
                          </div>
                          <div className="project-right-content">
                              <h2>{project.name}</h2>
                              <p className="text">{project.insights}</p>
                              <div className="dual-btn-container">
                                      <a className="filledBtn" href={project.src} target="_blank"><FaRegFolderOpen /> View Project</a><a className="outlinedBtn" href={project.code} target="_blank" ><FaCode /> View Code</a>
                              </div>
                              <div className="project-tags">
                                <h4 className="tag-title">Tech Used:</h4>
                                <div className="project-tag-list">
                                {project.tech.map((tech, index) =>{
                                    if(window.innerWidth < 500 && index <= 4){
                                        if(index % 2 === 0){
                                            return <div className="tech-tag" style={{ background: "var(--primary-bg", border: "1px solid white", borderRadius: "25px" }}>
                                                {tech}
                                            </div>
                                        }else{
                                            return <div className="tech-tag" style={{ background: "var(--accent-color" }}>
                                                {tech}
                                            </div>
                                        }
                                       
                                    } else if(window.innerWidth > 500){
                                        
                                        if (index % 2 === 0) {
                                            return <div className="tech-tag" style={{ background: "var(--primary-bg", border:"1px solid white", borderRadius:"25px" }}>
                                                {tech}
                                            </div>
                                        } else {
                                            return <div className="tech-tag" style={{ background: "var(--accent-color" }}>
                                                {tech}
                                            </div>
                                        }
                                    }else{
                                        return;
                                    }
                                    
                                })}
                                      </div>
                              </div>
                          </div>

                      </div>
                      </SwiperSlide>
                  })}
              </Swiper>
            
        </div>
    </div>
  )
}

export default Project