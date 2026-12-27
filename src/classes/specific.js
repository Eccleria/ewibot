// jsons import
import { readFileSync } from "fs";

import { COMMONS_Ewilib, Commons } from "ewilib";

import { isProduction } from "../helpers/index.js";
const specific = JSON.parse(readFileSync("static/specific.json"));


/**
 * Class giving access to commons config data for all bot files,
 * combining commons data from Ewilib and specific config from
 * this project.
 */
class Specific extends Commons {
  constructor(...args) {
    super(...args);
  }

  /**
   * get correct commons data according to .env setup
   * @returns
   */
  fetchFromEnv() {
    return isProduction ? this.getProd() : this.getTest();
  }
}

//Unique instance of Commons class, used in all files
//NOTE: if there is any property with same name, specific.json overwrites
export const COMMONS = new Specific(
  { ...COMMONS_Ewilib.getTest(), ...specific.test }, 
  { ...COMMONS_Ewilib.getProd(), ...specific.prod }, 
  { ...COMMONS_Ewilib.getShared(), ...specific.shared }
);
