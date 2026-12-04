import { describe, expect, it } from "vitest";

import base from "../mock/dramas/tbs-1.json";
import { parseDramaFile, parseSite } from "./parse-drama-file";

describe("parseDramaFile", () => {
  it("파일 이름과 id가 같으면 작품을 돌려준다", () => {
    expect(parseDramaFile("tbs-1.json", JSON.stringify(base)).id).toBe("tbs-1");
  });

  it("파일 이름과 id가 다르면 파일 이름을 담아 실패한다", () => {
    expect(() => parseDramaFile("tbs-2.json", JSON.stringify(base))).toThrow("tbs-2.json");
  });

  it("JSON이 깨지면 파일 이름을 담아 실패한다", () => {
    expect(() => parseDramaFile("tbs-1.json", "{")).toThrow("tbs-1.json");
  });

  it("스키마에 맞지 않으면 파일 이름을 담아 실패한다", () => {
    expect(() => parseDramaFile("tbs-1.json", JSON.stringify({ ...base, status: "x" }))).toThrow(
      "tbs-1.json",
    );
  });
});

describe("parseSite", () => {
  it("분기를 돌려준다", () => {
    expect(
      parseSite("site.json", '{"currentQuarter":"2027-1","collectedAt":null}').currentQuarter,
    ).toBe("2027-1");
  });

  it("분기 형식이 틀리면 파일 이름을 담아 실패한다", () => {
    expect(() => parseSite("site.json", '{"currentQuarter":"2027-5","collectedAt":null}')).toThrow(
      "site.json",
    );
  });
});
