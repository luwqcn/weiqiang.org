// Cloudflare Pages Advanced Mode Worker（模板）
//
// scripts/stage.sh 会把下面那个占位符换成项目真正的 pages.dev 域名，
// 写成 public/_worker.js 一起发布（本地预览时 public/ 里没有这个文件）。
//
// 作用只有一个：把项目自带的 *.pages.dev 301 到正式域名，免得同一份内容
// 在两个域名下被搜索引擎当成重复页。
//
// 为什么不按 *.pages.dev 通配：预览部署（<hash>.<项目>.pages.dev）要留着，
// 出问题时靠它核对「到底是哪一版上线了」，一起跳走就没法查了。
//
// 其余所有请求原样交给静态资源，行为与没有这个文件时一致。

const CANONICAL_HOST = "weiqiang-org.pages.dev";
const TARGET_ORIGIN = "https://weiqiang.org";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === CANONICAL_HOST) {
      const target = new URL(TARGET_ORIGIN);
      target.pathname = url.pathname;
      target.search = url.search;
      return Response.redirect(target.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
