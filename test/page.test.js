// Adapted from the course engine's INTROWEB m1a1 Vitest/jsdom checks.
// See NOTICE for source attribution and license information.
import { describe, expect, it } from "vitest"
import { existsSync, readFileSync } from "node:fs"
import { createHash } from "node:crypto"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { JSDOM } from "jsdom"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "src")
const identity = JSON.parse(readFileSync(new URL("../student.json", import.meta.url), "utf8"))
const html = readFileSync(resolve(root, "index.html"), "utf8")
const dom = new JSDOM(html)
const doc = dom.window.document
const href = doc.querySelector("link[rel~=stylesheet]")?.getAttribute("href") ?? ""
const cssPath = href && !/^(https?:)?\/\//.test(href) ? resolve(root, href) : ""
const css = cssPath && existsSync(cssPath) ? readFileSync(cssPath, "utf8") : ""
const style = doc.createElement("style")
style.textContent = css
doc.head.append(style)
const win = dom.window
const get = (selector, prop) => win.getComputedStyle(doc.querySelector(selector)).getPropertyValue(prop)
const rules = () => [...doc.styleSheets].flatMap((s) => [...s.cssRules]).filter((r) => r.selectorText)
// The value of a property from the last rule that matches the element, for properties jsdom does not expand.
const declared = (selector, prop) => {
  const el = doc.querySelector(selector)
  let value = ""
  for (const r of rules()) {
    if (el.matches(r.selectorText) && r.style.getPropertyValue(prop)) value = r.style.getPropertyValue(prop)
  }
  return value
}
const px = (v) => parseFloat(v) || 0

const HTML_HASH = "78f71b5273cdfb5d1fb69a57db8089e1a3938f7a5927e9db0cd8aa2f35307564"
const rgb = (r, g, b) => `rgb(${r}, ${g}, ${b})`

describe("M5A2: Sip Trail Restyle the Matcha Bar", () => {
  it("leaves the given HTML exactly as it was", () => {
    const sum = createHash("sha256").update(html).digest("hex")
    expect(sum, "Do not edit src/index.html. Reach the existing markup with selectors instead.").toBe(HTML_HASH)
    expect(existsSync(cssPath), "Write your rules in src/style.css.").toBe(true)
  })

  it("applies the palette to the page", () => {
    expect(get("body", "background-color"), "Page background must be #f4f1e8.").toBe(rgb(244, 241, 232))
    expect(get("body", "color"), "Body text must be #2b2b2b.").toBe(rgb(43, 43, 43))
    expect(get("h1", "color"), "The h1 must be #2f5d3a.").toBe(rgb(47, 93, 58))
    expect(get("h2", "color"), "The h2 must be #2f5d3a.").toBe(rgb(47, 93, 58))
  })

  it("pairs a serif body with sans-serif headings", () => {
    expect(get("body", "font-family"), "The body text must start with Georgia and end in serif.").toMatch(/^["']?Georgia["']?,.*serif$/i)
    expect(get("h1", "font-family"), "Headings must start with Trebuchet MS and end in sans-serif.").toMatch(/^["']?Trebuchet MS["']?,.*sans-serif$/i)
    expect(get("h2", "font-family"), "The h2 must use the same pairing as the h1.").toMatch(/^["']?Trebuchet MS["']?,.*sans-serif$/i)
  })

  it("marks the menu with squares and spaces the items", () => {
    const type = declared(".menu ul", "list-style-type") || declared(".menu ul", "list-style")
    expect(type, "The menu list markers must be square.").toMatch(/square/)
    expect(px(get(".menu li", "margin-bottom")), "Give each menu item at least 8px of space below.").toBeGreaterThanOrEqual(8)
  })

  it("styles the prices through the menu, not through a new class", () => {
    expect(get(".menu .price", "font-weight"), "Prices must be bold.").toMatch(/^(bold|[6-9]00)$/)
    expect(get(".menu .price", "color"), "Prices must be #8a4b08.").toBe(rgb(138, 75, 8))
  })

  it("turns the hours into a rounded panel", () => {
    expect(get(".hours", "background-color"), "The hours panel must be #e6efe0.").toBe(rgb(230, 239, 224))
    expect(px(get(".hours", "padding-top")), "Give the hours panel 16px of padding.").toBeGreaterThanOrEqual(16)
    expect(px(get(".hours", "border-top-left-radius")) || px(declared(".hours", "border-radius")), "Round the corners by at least 8px.").toBeGreaterThanOrEqual(8)
  })

  it("makes the footer text small and quiet", () => {
    expect(px(get("footer p", "font-size")), "Footer text must be 14px.").toBe(14)
    expect(get("footer p", "color"), "Footer text must be #5a5a5a.").toBe(rgb(90, 90, 90))
  })
})

describe("Student identity in your private copy", () => {
  it("contains the required details as non-empty text", () => {
    for (const field of ["fullName", "studentNumber", "studentEmail", "classCode", "githubAccount", "room", "pcNumber"]) {
      expect(typeof identity[field], `Keep ${field} as text.`).toBe("string")
      expect(identity[field]?.trim(), `Fill in ${field} in student.json.`).toBeTruthy()
    }
  })

  it("uses class code 2006", () => {
    expect(identity.classCode).toBe("2006")
  })
})
