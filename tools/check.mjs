// Run with node tools/check.mjs from any directory. No third-party packages.
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { runInNewContext } from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = path => readFileSync(join(root, path), "utf8");
const { sections, projects, filterProjects } = runInNewContext(
  read("catalog.js") + "\n" + read("assets/app.js") + "\n({sections, projects, filterProjects})"
);

// Match the case-sensitive paths served on GitHub, even when testing on Windows.
function verifyFile(path) {
  assert(typeof path === "string" && !/[:?#\\]/.test(path), "请使用站内相对路径 " + path);
  let folder = root;
  for (const part of path.split("/")) {
    assert(readdirSync(folder).includes(part), "路径不存在或大小写错误 " + path);
    folder = join(folder, part);
  }
  assert(statSync(folder).isFile(), "请指定文件名 " + path);
}

assert(!Object.hasOwn(sections, "all"), "all 由首页保留");
for (const [id, label] of Object.entries(sections)) {
  assert(/^[a-z][a-z0-9-]*$/.test(id) && label.trim(), "分区名不正确 " + id);
}
const seen = new Set();
for (const item of projects) {
  for (const key of ["title","type","subject","summary","href","section"]) {
    assert(typeof item[key] === "string" && item[key].trim(), "缺少字段 " + key + " " + item.title);
  }
  assert(Object.hasOwn(sections, item.section), "未知分区 " + item.section);
  assert(!seen.has(item.href), "重复登记 " + item.href);
  seen.add(item.href);
  verifyFile(item.href);
  if (item.cover) verifyFile(item.cover);
  assert(filterProjects(projects, sections, item.section, item.title).includes(item));
}
for (const [,link] of read("index.html").matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (!link.startsWith("#") && !link.startsWith("https://")) verifyFile(link);
}

const fixture = [{section:"os", title:"Fork Lab", keywords:"并发 死锁"}];
const count = (section, query) => filterProjects(fixture, {os:"操作系统"}, section, query).length;
assert.equal(count("all", "ＦＯＲＫ   死锁"), 1);
assert.equal(count("os", "操作系统"), 1);
assert.equal(count("other", ""), 0);
assert.equal(count("os", "缺页"), 0);
console.log("通过检查 · " + Object.keys(sections).length + " 个分区 / " + projects.length + " 个作品");
