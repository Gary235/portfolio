import { useEffect, useRef, useState } from "react"
import TextGradient from "../../components/text-gradient/TextGradient"
import { TitleL } from "../../styled-components/titles"
import Project, { getLinkProps } from "../../components/project/Project"
import TechStack from "../../components/tech-stack/TechStack"

import { MyProjectsContainer, ProjectModal } from "./styles"

import footballvision from '../../assets/projects/footballvision.jpg'
import cvtailor from '../../assets/projects/cvtailor.jpg'
import menubuilder from '../../assets/projects/menubuilder.jpg'
import benefits from '../../assets/projects/benefits.jpg'
import umlcollab from '../../assets/projects/umlcollab.jpg'
import video2ascii from '../../assets/projects/video2ascii.jpg'
import tuki from '../../assets/projects/tuki.jpg'
import { LinkAnchor, LinkImage } from "../../components/project/styles"

const PROJECTS = [
  {
    title: 'FootballVision',
    description: 'Video analysis for amateur and youth football clubs. Upload match footage and it <strong>detects and tracks players and the ball</strong>, separates teams by kit colour and maps everyone onto a <strong>top-down tactical view</strong> of the pitch. <br/><br/> Built with YOLO, ByteTrack and OpenCV, and measured against ground-truth data. <em>Currently a Phase 1 technical experiment.</em>',
    image: footballvision,
    stack: ['python'],
    links: ['https://github.com/Gary235/football-analysis']
  },
  {
    title: 'CV Tailor',
    description: 'Build one detailed professional profile, paste a job posting and get a <strong>CV tailored to its keywords and tone</strong>, plus a <strong>match score and a gap report</strong>. Available in Spanish and English, with PDF and DOCX export. <br/><br/> <em>It never invents qualifications:</em> every AI rewrite that adds a number or skill not in your profile is rejected automatically.',
    image: cvtailor,
    stack: ['python', 'html', 'css', 'javascript'],
    links: ['https://github.com/Gary235/cv-builder']
  },
  {
    title: 'Menu Builder',
    description: 'Menu-in-minutes for restaurants: a <strong>hosted mobile menu</strong>, QR code, print-ready PDF, <strong>bulk price updates</strong> with preview and one-tap "sold out" toggles. <br/><br/> <em>Fast to set up, easy to keep up to date.</em>',
    image: menubuilder,
    stack: ['typescript', 'react'],
    links: ['https://github.com/Gary235/menu-builder']
  },
  {
    title: 'Benefits Today',
    description: 'A mobile-first web app that collects <strong>Argentine bank, wallet and membership discounts</strong> and shows which ones apply <strong>today</strong> for the cards you own, sorted by real savings on the amount you plan to spend. <br/><br/> <em>Pick your cards, type an amount, pay with the best one.</em>',
    image: benefits,
    stack: ['typescript', 'react', 'vercel'],
    links: ['https://github.com/Gary235/benefits-today', 'https://benefits-today.vercel.app/']
  },
  {
    title: 'UMLCollab',
    description: 'UMLCollab is an innovative tool that enhances UML diagramming with <strong>real-time collaborative features</strong>. With support for various diagram types and robust access controls, it is ideal for developers, project managers, and teams seeking a powerful solution for their diagramming needs. <br/><br/> Empower Your Team\'s Creativity - Diagram Together with UMLCollab!',
    image: umlcollab,
    stack: ['typescript', 'react', 'bun', 'tailwind', 'vercel'],
    links: ['https://github.com/Gary235/uml-collab', 'https://uml-collab-app.vercel.app/']
  },
  {
    title: 'Video2ASCII',
    description: 'Video2ASCII is an application designed to transform video streams into ASCII art <strong>in real time</strong>. This tool analyzes each frame of a video and converts it into a detailed ASCII representation, using the luminance of individual pixels to select appropriate ASCII characters. <br/><br/> <em>Bring your videos to life in a whole new dimension of art with every frame - <strong>where classic meets code.</strong></em>',
    image: video2ascii,
    stack: ['typescript', 'react', 'vercel'],
    links: ['https://github.com/Gary235/video2ascii', 'https://video2ascii.vercel.app/']
  },
  {
    title: 'T.U.K.I.',
    description: 'This project is about an imitation of how a real <strong>Operating System</strong> works, consisting of 5 modules (Kernel - Memory - FileSystem - CPU - Console). It can perform instructions such as <i>CREATE_SEGMENT, F_READ, MOV_IN,</i> among others. <br/><br/> It features a memory segmentation system and a UFS (EXT2) type for the filesystem.',
    image: tuki,
    stack: ['c', 'shell'],
    links: ['https://github.com/Gary235/tuki']
  }
]

const MyProjects = () => {
  const dialogRef = useRef(null);
  const [projectInDialog, setProjectInDialog] = useState({});

  useEffect(() => {
    const onOutsideDialogClick = (e) => {
      const rect = dialogRef.current.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width
      );

      if (!isInDialog) {
        dialogRef.current.close();
        document.querySelector('body').classList.remove('freeze')
      }
    }

    dialogRef.current.addEventListener('click', onOutsideDialogClick);
    return () => dialogRef.current.removeEventListener('click', onOutsideDialogClick)
  }, [])

  const renderProjects = projects => projects.map(
    (project, position) => (
      <Project
        key={`project-${position}`}
        dialogRef={dialogRef}
        position={position}
        setProjectInDialog={setProjectInDialog}
        {...project}
      />
    )
  )

  return (
    <MyProjectsContainer id="myprojects">
      <TitleL>my <TextGradient>projects</TextGradient></TitleL>

      {renderProjects(PROJECTS)}

      <ProjectModal ref={dialogRef}>
        <img src={projectInDialog.image} />
        <div className="modal-body">
          <span className="title">
            <h3><TextGradient>{projectInDialog.title}</TextGradient></h3>
            <TechStack stack={projectInDialog.stack} width={18} />
          </span>
          <div dangerouslySetInnerHTML={{ __html: projectInDialog.description }} />
          <span className="links">
            {projectInDialog.links?.map(link => (
              <LinkAnchor
                key={link}
                href={link}
                target="_blank"
                aria-label={`link to ${link.includes('github.com') ? 'repository' : 'website'}`}
                title={`go to ${link.includes('github.com') ? 'repository' : 'website'}`}
              >
                <LinkImage {...getLinkProps(link)} />
              </LinkAnchor>
            ))}
          </span>
        </div>
      </ProjectModal>
    </MyProjectsContainer>
  )
}

export default MyProjects
