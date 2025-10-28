export type ZipResultRow = {
    "address1": string; //"大阪府",
    "address2": string; // "大阪市天王寺区",
    "address3": string; //"東高津町",
    "kana1": string; //"ｵｵｻｶﾌ",
    "kana2": string; //"ｵｵｻｶｼﾃﾝﾉｳｼﾞｸ",
    "kana3": string; //"ﾋｶﾞｼｺｳﾂﾞﾁｮｳ",
    "prefcode": string; //"27",
    "zipcode": string; //"5430021"
};

export type ZipResponse = {
    "message": string | null,
    "results": ZipResultRow[],
    "status": number,
}