import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import projectsBg from 'src/Assests/images/backImageDesign.webp';
import Design from 'src/assets/images/project-design.webp';
import useVisible from 'src/hooks/useVisible';
import ProjectData from '../../data/projectsData.json';
import TiltCard from "../base/TiltCard";
import { Modal } from "../base/modal";
import { ModalSmall } from "../base/modalSmall";


const billed = [
      { id: 1, label: "Web Development" },
      { id: 2, label: "App Development" },
      { id: 3, label: "E-Commerce" },
      { id: 4, label: "Logo Design" },
      { id: 5, label: "Social Media Marketing" },
      { id: 6, label: "Branding" }
];


function Projects() {
      const [activeFilter, setActiveFilter] = useState("Web Development");
      // Seed the list from the default filter on the FIRST render (lazy initializer)
      // instead of starting empty. An empty start renders a short/blank section for
      // one frame, then jumps taller once the mount effect fills it in (layout shift
      // + the white flash). Seeding it means the correct height is there immediately.
      const [visibleItems, setVisibleItems] = useState(() =>
            ProjectData.filter(item => item.category.includes(activeFilter))
      );
      const { ref, controls } = useVisible()
      const { ref: ref2, controls: controls2 } = useVisible()
      const controlsRow = useAnimation();

      const [selectedImage, setSelectedImage] = useState({
      });
      const [refRow, inView] = useInView({
            triggerOnce: true,
            rootMargin: '-100px 0px',
      });

      const cardVariants = {
            visible: { opacity: 1, translateY: 0, transition: { duration: 0.5 } },
            hidden: { opacity: 0, translateY: 50 }
      };

      const openModal = (project) => {

            setSelectedImage(project);
      };
      const closeModal = () => {
            setSelectedImage({
            });
      };


      const handleChange = (label) => {
            setActiveFilter(label);
      };



      const hoverVariants = {
            initial: {
                  y: 0,
                  transition: {
                        duration: 2,
                        ease: "linear"
                  }
            },
            hover: {
                  // y: '-50%',
                  y: '-55%',
                  transition: {
                        duration: 2,
                        ease: "linear"
                  }
            }
      };

      const tiltVariants = {
            initial: {
                  scale: 1,
                  rotateX: 0,
                  rotateY: 0,
                  transition: {
                        type: "spring",
                        stiffness: 100,
                  }
            },
            hover: {
                  scale: 1.05,
                  rotateX: 5,
                  rotateY: 5,
                  transition: {
                        type: "spring",
                        stiffness: 100,
                  }
            }
      };

      // Warm the section's CSS background image on mount so it is fetched and
      // decoded before the user scrolls here. Otherwise the browser only starts
      // loading it when the section is about to paint, which pops in late and
      // causes a scroll hitch while it decodes on the main thread.
      useEffect(() => {
            const img = new Image();
            img.src = projectsBg;
            if (img.decode) img.decode().catch(() => { });
      }, []);

      useEffect(() => {
            const filteredItems = ProjectData.filter(item => item.category.includes(activeFilter));
            setVisibleItems(filteredItems);
      }, [activeFilter]);

      useEffect(() => {
            if (inView) {
                  controlsRow.start("visible");
            }
      }, [controlsRow, inView])

      return (

            <div className="projects container" id="projects">
                  <img className='design' src={Design} alt={`${Design}dsa`} loading="lazy" />
                  <div className="text-row">

                        <motion.div
                              variants={{
                                    hidden: { opacity: 0, x: -75 },
                                    visible: { opacity: 1, x: 0 },
                              }}
                              initial={'hidden'}
                              animate={controls}
                              transition={{ duration: 0.5, delay: 0.5 }}
                              className='heading'
                        >

                              <div ref={ref}>
                                    <p >Experience <br /> speaks in growing your</p>
                                    <h1>Business</h1>
                              </div>
                        </motion.div>


                        <motion.div
                              id='portfolio'
                              variants={{
                                    hidden: { opacity: 0, x: -75 },
                                    visible: { opacity: 1, x: 0 },
                              }}
                              initial={'hidden'}
                              animate={controls}
                              transition={{ duration: 0.5, delay: 0.5 }}
                              className='desc'
                        >

                              <p ref={ref}>
                                    In the competitive online world, a standout website is your gateway to success. Our UAE-based web development company specializes in crafting tailored solutions for businesses of all sizes.
                              </p>
                        </motion.div>

                  </div>
                  <div className="heading-portfolio">
                        <p className="heading-port">Portfolio</p>
                  </div>
                  <motion.div
                        variants={{
                              hidden: { opacity: 0, y: -75 },
                              visible: { opacity: 1, y: 0 },
                        }}
                        initial={'hidden'}
                        animate={controls}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="tabs"
                  >
                        {billed.map((data) => (

                              <div key={data.id} className={activeFilter?.toLowerCase() === data?.label?.toLowerCase() ? "tab active" : "tab"} onClick={() => handleChange(data.label)}>
                                    {data?.label}
                              </div>

                        ))}
                  </motion.div>

                  <motion.div
                        // variants={{
                        //       hidden: { opacity: 0, y: 75 },
                        //       visible: { opacity: 1, y: 0 },
                        // }}
                        variants={cardVariants}
                        ref={refRow}
                        initial={'hidden'}
                        animate={controlsRow}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="cards"
                  > {
                        visibleItems?.map((elem, index) =>
                        (
                              elem?.category[0] === "Web Development" || elem?.category[0] === "E-Commerce" || elem?.category[0] === "Social Media Marketing" ?
                                    <div className="card" key={`${elem.id ?? 'item'}-${index}`}>
                                          {/* <img className='attach' src={Attach} alt="" />
                                        <img className='border' src={Border} alt="" /> */}
                                          {/* <img className='main-img' src={elem.image} alt="" /> */}
                                          <motion.img
                                                className='main-img'
                                                src={elem?.image}
                                                onClick={() => openModal(elem)}
                                                alt=""
                                                loading="lazy"
                                                initial="initial"
                                                animate="initial"
                                                variants={hoverVariants}
                                                whileHover="hover"
                                                style={{ originX: 0.5, originY: 0.5 }}
                                          />
                                    </div>
                                    : <TiltCard key={`${elem.id ?? 'item'}-${index}`} img={elem?.image} onClick={() => openModal(elem)} />
                        ))}
                        <ModalSmall isOpen={!!selectedImage?.image && selectedImage.category[0] == "Logo Design"} onClose={closeModal} data={selectedImage} />
                        <Modal isOpen={!!selectedImage?.image && selectedImage.category[0] == "App Development"} onClose={closeModal} data={selectedImage} />
                  </motion.div>
                  <div className="divider"></div>
            </div>
      )
}

export default Projects

