/**
 * sideStories.js — 八条重要支线
 * 每条支线以 ret 返回主线；既支持 call（返回栈），也支持 if 直接跳入（fallback）。
 */
import nagi from "./side/ss_nagi.js";
import memory from "./side/ss_memory.js";
import heart from "./side/ss_heart.js";
import ash from "./side/ss_ash.js";
import archive from "./side/ss_archive.js";
import daylight from "./side/ss_daylight.js";
import family from "./side/ss_family.js";
import dream from "./side/ss_dream.js";

export const SIDE_STORIES = [nagi, memory, heart, ash, archive, daylight, family, dream];
export default SIDE_STORIES;
