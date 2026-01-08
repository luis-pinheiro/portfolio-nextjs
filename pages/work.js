import { useState } from 'react';
import CardFolio from '../components/CardFolio';
import CardHeader from '../components/CardHeader';
import '@fortawesome/fontawesome-free';
// import CardWork from '../components/CardWork';
import CardWork from '../components/CardWork2';
import AllPagesLayout from '../layouts/allPagesLayout';
import useTranslation from 'next-translate/useTranslation';
import { NextSeo } from 'next-seo';
import Button from '../components/Button';

const Work = (props) => {
  let { t } = useTranslation('work');
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      img: "/images/portfolio/next-portfolio.png",
      title: "Next-Portfolio",
      description: "Website",
      tags: "ReactJs NextJs TailwindCss Nord framer-motion next-translate postcss react-speech-recognition use-dencrypt-effect",
      link: "",
      linkCode: "https://github.com/luis-pinheiro/portfolio-nextjs",
      linkDeployed: "",
      codepenLink: "",
      type: "personal"
    },
    {
      img: "/images/portfolio/profitcreations.png",
      title: t('work:oldPortfolio.title'),
      description: t('work:oldPortfolio.description'),
      tags: "BOOTSTRAP JQUERY SASS gulp materialize-css t-scroll",
      link: "https://luis-pinheiro.github.io/",
      linkCode: "https://github.com/luis-pinheiro/luis-pinheiro.github.io",
      linkDeployed: "",
      codepenLink: "",
      type: "personal"
    },
    {
      img: "/images/portfolio/markdown.png",
      title: "Markdown Previewer",
      description: "App made in ReactJs",
      tags: "React bootstrap marked freecodecamp",
      link: "",
      linkCode: "",
      linkDeployed: "",
      codepenLink: "https://codepen.io/ProfitCreations/full/JjRoyoz",
      type: "personal"
    },
    {
      img: "/images/portfolio/drum.png",
      title: "Drum machine",
      description: "Drum machine app made in reactJs",
      tags: "React bootstrap freecodecamp",
      link: "",
      linkCode: "",
      linkDeployed: "",
      codepenLink: "https://codepen.io/ProfitCreations/full/GRjZXbV",
      type: "personal"
    },
    {
      img: "/images/portfolio/simon.png",
      title: "Simon Game",
      description: "Game in JavaScript",
      tags: "Html5 CSS3 Javascript Bootstrap AnimateCss jQuery Sass",
      link: "",
      linkCode: "",
      linkDeployed: "",
      codepenLink: "http://codepen.io/ProfitCreations/full/aWjMRa/",
      type: "personal"
    },
    {
      img: "/images/portfolio/Calculator.png",
      title: "Javascript Calculator",
      description: "Responsive Calculator made with JavaScript",
      tags: "Html5 CSS3 Javascript Bootstrap jQuery Sass",
      link: "",
      linkCode: "",
      linkDeployed: "",
      codepenLink: "http://codepen.io/ProfitCreations/full/VbwmRZ/",
      type: "personal"
    },
    {
      img: "/images/portfolio/Pomodoro.png",
      title: "Pomodoro Clock",
      description: "Pomodoro Clock made in Javascript",
      tags: "Html5 CSS3 Javascript Bootstrap jQuery Sass",
      link: "",
      linkCode: "",
      linkDeployed: "",
      codepenLink: "https://codepen.io/ProfitCreations/full/YVWYOm/",
      type: "personal"
    },
    {
      img: "/images/portfolio/TicTacToe.png",
      title: "TicTacToe Game",
      description: "TicTacToe game made in JavaScript",
      tags: "Html5 CSS3 Javascript Bootstrap jQuery Sass",
      link: "",
      linkCode: "",
      linkDeployed: "",
      codepenLink: "http://codepen.io/ProfitCreations/full/vmXVxE/",
      type: "personal"
    },
    {
      img: "/images/portfolio/twitchtv.png",
      title: "TwitchTv api",
      description: "FreeCodeCamp Project",
      tags: "Html5 CSS3 Javascript Bootstrap jQuery Sass",
      link: "",
      linkCode: "",
      linkDeployed: "",
      codepenLink: "http://codepen.io/ProfitCreations/full/apaJyd/",
      type: "personal"
    },
    {
      img: "/images/portfolio/random-quotes.png",
      title: "Random Quotes",
      description: "FreeCodeCamp Project",
      tags: "Html5 CSS3 Javascript Bootstrap jQuery Sass",
      link: "",
      linkCode: "",
      linkDeployed: "",
      codepenLink: "http://codepen.io/ProfitCreations/full/dNdmJd/",
      type: "personal"
    },
    {
      img: "/images/portfolio/wiki.png",
      title: "Wikipedia Viewer",
      description: "FreeCodeCamp Project",
      tags: "Html5 CSS3 Javascript Bootstrap jQuery Sass",
      link: "",
      linkCode: "",
      linkDeployed: "",
      codepenLink: "https://codepen.io/ProfitCreations/full/pRVWMO/",
      type: "personal"
    },
    {
      img: "/images/portfolio/latuta.png",
      title: "Latuta",
      description: "WordPress Theme",
      tags: "MATERIALIZECSS WORDPRESS SASS sage gulp",
      link: "",
      linkCode: "https://github.com/luis-pinheiro/Latuta",
      linkDeployed: "",
      codepenLink: "",
      type: "client"
    },
    {
      img: "/images/portfolio/nc-customs.png",
      title: "NC-Customs",
      description: "WordPress Theme",
      tags: "MATERIALIZECSS WORDPRESS SASS php",
      link: "",
      linkCode: "https://bitbucket.org/ProfitCreations/nccustoms-wp/src/master/",
      linkDeployed: "",
      codepenLink: "",
      type: "client"
    },
    {
      img: "/images/portfolio/vastgoedjunior.png",
      title: "VastGoedJunior",
      description: "Joomla Theme",
      tags: "BOOTSTRAP JQUERY JOOMLA LESS php",
      link: "",
      linkCode: "https://github.com/luis-pinheiro/VastGoedJunior",
      linkDeployed: "",
      codepenLink: "",
      type: "client"
    },
    {
      img: "/images/portfolio/teetopup.png",
      title: "TeeTopUp",
      description: "PSD to Html5, CSS3, Javascript",
      tags: "Html5 CSS3 Javascript Bootstrap jQuery Gulp Npm Coffeescript Sass",
      link: "",
      linkDeployed: "https://teetopup-profitcreations.vercel.app/",
      codepenLink: "",
      linkCode: "https://github.com/luis-pinheiro/teetopup",
      type: "client"
    }
  ];

  const filteredProjects = projects.filter(project => filter === 'all' || project.type === filter);

  return (
    <div>
      <NextSeo
        title={`${t('common:pages.work')} | Luis Pinheiro`}
        description="Check out my latest e-commerce and web development projects."
        canonical="https://luispinheiro.dev/work"
        openGraph={{
          url: 'https://luispinheiro.dev/work',
          title: `${t('common:pages.work')} | Luis Pinheiro`,
          description: "Check out my latest e-commerce and web development projects.",
        }}
      />
      <CardHeader icon="fas fa-briefcase" title={t('common:pages.work')} />

      <CardFolio classes="">
        <div className="container mx-auto px-5 mb-10 pt-24 text-center">
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-sm font-medium border border-gray-900 rounded-l-lg hover:bg-gray-900 hover:text-white focus:z-10 focus:ring-2 focus:ring-gray-500 focus:bg-gray-900 focus:text-white dark:border-white dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:bg-gray-700 ${filter === 'all' ? 'bg-gray-900 text-white dark:bg-gray-700' : 'bg-transparent text-gray-900'}`}
            >
              {t('common:projectType.all')}
            </button>
            <button
              type="button"
              onClick={() => setFilter('client')}
              className={`px-4 py-2 text-sm font-medium border-t border-b border-gray-900 hover:bg-gray-900 hover:text-white focus:z-10 focus:ring-2 focus:ring-gray-500 focus:bg-gray-900 focus:text-white dark:border-white dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:bg-gray-700 ${filter === 'client' ? 'bg-gray-900 text-white dark:bg-gray-700' : 'bg-transparent text-gray-900'}`}
            >
              {t('common:projectType.clientWork')}
            </button>
            <button
              type="button"
              onClick={() => setFilter('personal')}
              className={`px-4 py-2 text-sm font-medium border border-gray-900 rounded-r-lg hover:bg-gray-900 hover:text-white focus:z-10 focus:ring-2 focus:ring-gray-500 focus:bg-gray-900 focus:text-white dark:border-white dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:bg-gray-700 ${filter === 'personal' ? 'bg-gray-900 text-white dark:bg-gray-700' : 'bg-transparent text-gray-900'}`}
            >
              {t('common:projectType.personalProject')}
            </button>
          </div>
        </div>

        <div className="container grid w-full h-full px-5 mx-auto mb-28 gap-7 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 auto-rows-auto">
          {filteredProjects.map((project, index) => (
            <CardWork
              key={index}
              {...project}
            />
          ))}
        </div>
      </CardFolio>
    </div>
  );
};

Work.Layout = AllPagesLayout;

export function getStaticProps() {
  return { props: {} };
}

export default Work;
