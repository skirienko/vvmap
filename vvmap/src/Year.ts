import { Topic, Legend } from "./Topic";
// @ts-ignore
import yearURL from './year.geojson?url';
import { ExpressionSpecification } from "@maplibre/maplibre-gl-style-spec";
import { SCHEME } from "./colors";

type YearGJProperties = {
  name: string,
  descr: string,
  part: string,
  year: string,
  src: string,
}

const topic = 'year';

const legend: Legend = {
  '1860': {from: '1860', to: '1907', color: '#1fc627', description: '1860—1907'},
  '1908': {from: '1908', to: '1917', color: '#0d7719', description: '1908—1917'},
  '1918': {from: '1918', to: '1922', color: '#ebcc04', description: '1918—1922'},
  '1923': {from: '1923', to: '1924', color: '#ff8f33', description: '1923—1924'},
  '1925': {from: '1925', to: '1940', color: '#f90505', description: '1924—1940'},
  '1941': {from: '1941', to: '1952', color: '#d40b0b', description: '1941—1952'},
  '1953': {from: '1953', to: '1960', color: '#ba0b0b', description: '1953—1960'},
  '1961': {from: '1961', to: '1984', color: '#942b10', description: '1961—1984'},
  '1985': {from: '1985', to: '1990', color: '#6a361e', description: '1985—1990'},
  '1991': {from: '1991', to: '2000', color: '#cc1eaf', description: '1991—2000'},
  '2001': {from: '2001', to: '2011', color: '#7627c0', description: '2001—2011'},
  '2012': {from: '2012', to: '2021', color: '#431ec6', description: '2012—2021'},
  '2022': {from: '2022', to: '2099', color: '#1212f3', description: '2022—н.в.'},
   '?': {from: '0', to: '0', color: SCHEME.neutral, description: 'неизвестный год'},
}

const ML_YEAR: ExpressionSpecification = [
  'step',
  ['to-number', ['get', topic]],
  '#1fc627',
    1908,
  '#0d7719',
    1922,
  '#ebcc04',
    1923,
  '#ff8f33',
    1924,
  '#f90505',
    1941,
  '#d40b0b',
    1953,
  '#ba0b0b',
    1961,
  '#942b10',
    1985,
  '#6a361e',
    1991,
  '#cc1eaf',
    2001,
  '#7627c0',
    2012,
  '#431ec6',
    2022,
  '#1212f3'
];

const MAIN = 'mainland';
const getTitle = (name: string, part: string): string => {
  return part != MAIN ? `<b>${name}</b> (${part})` : `<b>${name}</b>`;
};

function getSource(src: string) {
  if (src === 'wikimapia') return '<abbr title="Wikimapia">W</abbr>';
  if (src && src.startsWith('https://')) return `<a href="${src}">${src}</a>`;
  return src || '';
}

export default class Year extends Topic {
  topic: string = topic;
  geojsonURL: string = yearURL;
  title: string = "Карта Владивостока — улицы по годам";
  legend: Legend = legend;
  maplibreColorMatch: ExpressionSpecification = ML_YEAR;
  getText = ({name, descr, part, year, src}: YearGJProperties) => {

    return `<h3>${getTitle(name, part)}: ${year}</h3>
            <p>${descr}</p>
            <p style="text-align:right">${getSource(src)}</p>`;
  };
}
