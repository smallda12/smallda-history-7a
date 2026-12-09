// 歷史 1 上互動模擬器與會考向量配圖路由
import { mountH1Sim, getH1ExamSvg } from "./sims-h1.js";
import { mountKitSim } from "./sims-kit.js";
import { getKitExamSvg } from "./exam-figs.js";

export function mountSimulator(container, type) {
  if (!container || !type) return;
  if (type.startsWith("h1-")) mountH1Sim(container, type);
  else mountKitSim(container, type);
}

export function getExamSvg(type) {
  if (!type) return "";
  if (type.startsWith("examH1_")) return getH1ExamSvg(type);
  return getKitExamSvg(type);
}
