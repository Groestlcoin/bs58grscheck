'use strict';
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var groestl256_1 = require("hashes-grs/groestl256");
var groestl512_1 = require("hashes-grs/groestl512");
var base_js_1 = __importDefault(require("./base.cjs"));
// Groestlcoin uses double Groestl-512, truncated to 32 bytes.
// In hashes-grs, groestl256() returns the first 256 bits of Groestl-512.
function groestl(buffer) {
    return (0, groestl256_1.groestl256)((0, groestl512_1.groestl512)(buffer));
}
exports.default = (0, base_js_1.default)(groestl);
