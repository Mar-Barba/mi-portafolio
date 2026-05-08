// Tech stack assets module - consolidates all tech stack icons
import CPP from './CPP.svg';
import CS from './CS.svg';
import CSS from './CSS.svg';
import Docker from './Docker.svg';
import GithubLight from './Github-Light.svg';
import JavaScript from './JavaScript.svg';
import NotionLight from './Notion-Light.svg';
import NpmLight from './Npm-Light.svg';
import Postman from './Postman.svg';
import ReactLight from './React-Light.svg';
import TypeScript from './TypeScript.svg';
import UnityLight from './Unity-Light.svg';
import MySQL from './MySQL.svg';
import Python from './Python.svg';
import Word from './word.svg';

export const techStackIcons = {
  CPP,
  CS,
  CSS,
  Docker,
  JavaScript,
  NotionLight,
  NpmLight,
  Postman,
  ReactLight,
  TypeScript,
  UnityLight,
  MySQL,
  Python,
  Word,
  GithubLight,
};

// Export as array for easier iteration if needed
export const techStackArray = Object.entries(techStackIcons).map(([name, icon]) => ({
  name,
  icon,
}));

export default techStackIcons;