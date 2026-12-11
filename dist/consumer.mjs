import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/sax@1.6.0/node_modules/sax/lib/sax.js
var require_sax = __commonJS({
  "../emf.services/ddsr-ts-client/node_modules/.pnpm/sax@1.6.0/node_modules/sax/lib/sax.js"(exports) {
    (function(sax2) {
      sax2.parser = function(strict, opt) {
        return new SAXParser(strict, opt);
      };
      sax2.SAXParser = SAXParser;
      sax2.SAXStream = SAXStream;
      sax2.createStream = createStream;
      sax2.MAX_BUFFER_LENGTH = 64 * 1024;
      var buffers = [
        "comment",
        "sgmlDecl",
        "textNode",
        "tagName",
        "doctype",
        "procInstName",
        "procInstBody",
        "entity",
        "attribName",
        "attribValue",
        "cdata",
        "script"
      ];
      sax2.EVENTS = [
        "text",
        "processinginstruction",
        "sgmldeclaration",
        "doctype",
        "comment",
        "opentagstart",
        "attribute",
        "opentag",
        "closetag",
        "opencdata",
        "cdata",
        "closecdata",
        "error",
        "end",
        "ready",
        "script",
        "opennamespace",
        "closenamespace"
      ];
      function SAXParser(strict, opt) {
        if (!(this instanceof SAXParser)) {
          return new SAXParser(strict, opt);
        }
        var parser = this;
        clearBuffers(parser);
        parser.q = parser.c = "";
        parser.bufferCheckPosition = sax2.MAX_BUFFER_LENGTH;
        parser.encoding = null;
        parser.opt = opt || {};
        parser.opt.lowercase = parser.opt.lowercase || parser.opt.lowercasetags;
        parser.looseCase = parser.opt.lowercase ? "toLowerCase" : "toUpperCase";
        parser.opt.maxEntityCount = parser.opt.maxEntityCount || 512;
        parser.opt.maxEntityDepth = parser.opt.maxEntityDepth || 4;
        parser.entityCount = parser.entityDepth = 0;
        parser.tags = [];
        parser.closed = parser.closedRoot = parser.sawRoot = false;
        parser.tag = parser.error = null;
        parser.strict = !!strict;
        parser.noscript = !!(strict || parser.opt.noscript);
        parser.state = S.BEGIN;
        parser.strictEntities = parser.opt.strictEntities;
        parser.ENTITIES = parser.strictEntities ? Object.create(sax2.XML_ENTITIES) : Object.create(sax2.ENTITIES);
        parser.attribList = [];
        if (parser.opt.xmlns) {
          parser.ns = Object.create(rootNS);
        }
        if (parser.opt.unquotedAttributeValues === void 0) {
          parser.opt.unquotedAttributeValues = !strict;
        }
        parser.trackPosition = parser.opt.position !== false;
        if (parser.trackPosition) {
          parser.position = parser.line = parser.column = 0;
        }
        emit(parser, "onready");
      }
      if (!Object.create) {
        Object.create = function(o) {
          function F() {
          }
          F.prototype = o;
          var newf = new F();
          return newf;
        };
      }
      if (!Object.keys) {
        Object.keys = function(o) {
          var a = [];
          for (var i in o) if (o.hasOwnProperty(i)) a.push(i);
          return a;
        };
      }
      function checkBufferLength(parser) {
        var maxAllowed = Math.max(sax2.MAX_BUFFER_LENGTH, 10);
        var maxActual = 0;
        for (var i = 0, l = buffers.length; i < l; i++) {
          var len = parser[buffers[i]].length;
          if (len > maxAllowed) {
            switch (buffers[i]) {
              case "textNode":
                closeText(parser);
                break;
              case "cdata":
                emitNode(parser, "oncdata", parser.cdata);
                parser.cdata = "";
                break;
              case "script":
                emitNode(parser, "onscript", parser.script);
                parser.script = "";
                break;
              default:
                error2(parser, "Max buffer length exceeded: " + buffers[i]);
            }
          }
          maxActual = Math.max(maxActual, len);
        }
        var m = sax2.MAX_BUFFER_LENGTH - maxActual;
        parser.bufferCheckPosition = m + parser.position;
      }
      function clearBuffers(parser) {
        for (var i = 0, l = buffers.length; i < l; i++) {
          parser[buffers[i]] = "";
        }
      }
      function flushBuffers(parser) {
        closeText(parser);
        if (parser.cdata !== "") {
          emitNode(parser, "oncdata", parser.cdata);
          parser.cdata = "";
        }
        if (parser.script !== "") {
          emitNode(parser, "onscript", parser.script);
          parser.script = "";
        }
      }
      SAXParser.prototype = {
        end: function() {
          end(this);
        },
        write,
        resume: function() {
          this.error = null;
          return this;
        },
        close: function() {
          return this.write(null);
        },
        flush: function() {
          flushBuffers(this);
        }
      };
      var Stream;
      try {
        Stream = __require("stream").Stream;
      } catch (ex) {
        Stream = function() {
        };
      }
      if (!Stream) Stream = function() {
      };
      var streamWraps = sax2.EVENTS.filter(function(ev) {
        return ev !== "error" && ev !== "end";
      });
      function createStream(strict, opt) {
        return new SAXStream(strict, opt);
      }
      function determineBufferEncoding(data, isEnd) {
        if (data.length >= 2) {
          if (data[0] === 255 && data[1] === 254) {
            return "utf-16le";
          }
          if (data[0] === 254 && data[1] === 255) {
            return "utf-16be";
          }
        }
        if (data.length >= 3 && data[0] === 239 && data[1] === 187 && data[2] === 191) {
          return "utf8";
        }
        if (data.length >= 4) {
          if (data[0] === 60 && data[1] === 0 && data[2] === 63 && data[3] === 0) {
            return "utf-16le";
          }
          if (data[0] === 0 && data[1] === 60 && data[2] === 0 && data[3] === 63) {
            return "utf-16be";
          }
          return "utf8";
        }
        return isEnd ? "utf8" : null;
      }
      function SAXStream(strict, opt) {
        if (!(this instanceof SAXStream)) {
          return new SAXStream(strict, opt);
        }
        Stream.apply(this);
        this._parser = new SAXParser(strict, opt);
        this.writable = true;
        this.readable = true;
        var me = this;
        this._parser.onend = function() {
          me.emit("end");
        };
        this._parser.onerror = function(er) {
          me.emit("error", er);
          me._parser.error = null;
        };
        this._decoder = null;
        this._decoderBuffer = null;
        streamWraps.forEach(function(ev) {
          Object.defineProperty(me, "on" + ev, {
            get: function() {
              return me._parser["on" + ev];
            },
            set: function(h) {
              if (!h) {
                me.removeAllListeners(ev);
                me._parser["on" + ev] = h;
                return h;
              }
              me.on(ev, h);
            },
            enumerable: true,
            configurable: false
          });
        });
      }
      SAXStream.prototype = Object.create(Stream.prototype, {
        constructor: {
          value: SAXStream
        }
      });
      SAXStream.prototype._decodeBuffer = function(data, isEnd) {
        if (this._decoderBuffer) {
          data = Buffer.concat([this._decoderBuffer, data]);
          this._decoderBuffer = null;
        }
        if (!this._decoder) {
          var encoding = determineBufferEncoding(data, isEnd);
          if (!encoding) {
            this._decoderBuffer = data;
            return "";
          }
          this._parser.encoding = encoding;
          this._decoder = new TextDecoder(encoding);
        }
        return this._decoder.decode(data, { stream: !isEnd });
      };
      SAXStream.prototype.write = function(data) {
        if (typeof Buffer === "function" && typeof Buffer.isBuffer === "function" && Buffer.isBuffer(data)) {
          data = this._decodeBuffer(data, false);
        } else if (this._decoderBuffer) {
          var remaining = this._decodeBuffer(Buffer.alloc(0), true);
          if (remaining) {
            this._parser.write(remaining);
            this.emit("data", remaining);
          }
        }
        this._parser.write(data.toString());
        this.emit("data", data);
        return true;
      };
      SAXStream.prototype.end = function(chunk) {
        if (chunk && chunk.length) {
          this.write(chunk);
        }
        if (this._decoderBuffer) {
          var finalChunk = this._decodeBuffer(Buffer.alloc(0), true);
          if (finalChunk) {
            this._parser.write(finalChunk);
            this.emit("data", finalChunk);
          }
        } else if (this._decoder) {
          var remaining = this._decoder.decode();
          if (remaining) {
            this._parser.write(remaining);
            this.emit("data", remaining);
          }
        }
        this._parser.end();
        return true;
      };
      SAXStream.prototype.on = function(ev, handler) {
        var me = this;
        if (!me._parser["on" + ev] && streamWraps.indexOf(ev) !== -1) {
          me._parser["on" + ev] = function() {
            var args = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
            args.splice(0, 0, ev);
            me.emit.apply(me, args);
          };
        }
        return Stream.prototype.on.call(me, ev, handler);
      };
      var CDATA = "[CDATA[";
      var DOCTYPE = "DOCTYPE";
      var XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
      var XMLNS_NAMESPACE = "http://www.w3.org/2000/xmlns/";
      var rootNS = { xml: XML_NAMESPACE, xmlns: XMLNS_NAMESPACE };
      var nameStart = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
      var nameBody = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
      var entityStart = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
      var entityBody = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
      function isWhitespace(c) {
        return c === " " || c === "\n" || c === "\r" || c === "	";
      }
      function isQuote(c) {
        return c === '"' || c === "'";
      }
      function isAttribEnd(c) {
        return c === ">" || isWhitespace(c);
      }
      function isMatch(regex, c) {
        return regex.test(c);
      }
      function notMatch(regex, c) {
        return !isMatch(regex, c);
      }
      var S = 0;
      sax2.STATE = {
        BEGIN: S++,
        // leading byte order mark or whitespace
        BEGIN_WHITESPACE: S++,
        // leading whitespace
        TEXT: S++,
        // general stuff
        TEXT_ENTITY: S++,
        // &amp and such.
        OPEN_WAKA: S++,
        // <
        SGML_DECL: S++,
        // <!BLARG
        SGML_DECL_QUOTED: S++,
        // <!BLARG foo "bar
        DOCTYPE: S++,
        // <!DOCTYPE
        DOCTYPE_QUOTED: S++,
        // <!DOCTYPE "//blah
        DOCTYPE_DTD: S++,
        // <!DOCTYPE "//blah" [ ...
        DOCTYPE_DTD_QUOTED: S++,
        // <!DOCTYPE "//blah" [ "foo
        COMMENT_STARTING: S++,
        // <!-
        COMMENT: S++,
        // <!--
        COMMENT_ENDING: S++,
        // <!-- blah -
        COMMENT_ENDED: S++,
        // <!-- blah --
        CDATA: S++,
        // <![CDATA[ something
        CDATA_ENDING: S++,
        // ]
        CDATA_ENDING_2: S++,
        // ]]
        PROC_INST: S++,
        // <?hi
        PROC_INST_BODY: S++,
        // <?hi there
        PROC_INST_ENDING: S++,
        // <?hi "there" ?
        OPEN_TAG: S++,
        // <strong
        OPEN_TAG_SLASH: S++,
        // <strong /
        ATTRIB: S++,
        // <a
        ATTRIB_NAME: S++,
        // <a foo
        ATTRIB_NAME_SAW_WHITE: S++,
        // <a foo _
        ATTRIB_VALUE: S++,
        // <a foo=
        ATTRIB_VALUE_QUOTED: S++,
        // <a foo="bar
        ATTRIB_VALUE_CLOSED: S++,
        // <a foo="bar"
        ATTRIB_VALUE_UNQUOTED: S++,
        // <a foo=bar
        ATTRIB_VALUE_ENTITY_Q: S++,
        // <foo bar="&quot;"
        ATTRIB_VALUE_ENTITY_U: S++,
        // <foo bar=&quot
        CLOSE_TAG: S++,
        // </a
        CLOSE_TAG_SAW_WHITE: S++,
        // </a   >
        SCRIPT: S++,
        // <script> ...
        SCRIPT_ENDING: S++
        // <script> ... <
      };
      sax2.XML_ENTITIES = {
        amp: "&",
        gt: ">",
        lt: "<",
        quot: '"',
        apos: "'"
      };
      sax2.ENTITIES = {
        amp: "&",
        gt: ">",
        lt: "<",
        quot: '"',
        apos: "'",
        AElig: 198,
        Aacute: 193,
        Acirc: 194,
        Agrave: 192,
        Aring: 197,
        Atilde: 195,
        Auml: 196,
        Ccedil: 199,
        ETH: 208,
        Eacute: 201,
        Ecirc: 202,
        Egrave: 200,
        Euml: 203,
        Iacute: 205,
        Icirc: 206,
        Igrave: 204,
        Iuml: 207,
        Ntilde: 209,
        Oacute: 211,
        Ocirc: 212,
        Ograve: 210,
        Oslash: 216,
        Otilde: 213,
        Ouml: 214,
        THORN: 222,
        Uacute: 218,
        Ucirc: 219,
        Ugrave: 217,
        Uuml: 220,
        Yacute: 221,
        aacute: 225,
        acirc: 226,
        aelig: 230,
        agrave: 224,
        aring: 229,
        atilde: 227,
        auml: 228,
        ccedil: 231,
        eacute: 233,
        ecirc: 234,
        egrave: 232,
        eth: 240,
        euml: 235,
        iacute: 237,
        icirc: 238,
        igrave: 236,
        iuml: 239,
        ntilde: 241,
        oacute: 243,
        ocirc: 244,
        ograve: 242,
        oslash: 248,
        otilde: 245,
        ouml: 246,
        szlig: 223,
        thorn: 254,
        uacute: 250,
        ucirc: 251,
        ugrave: 249,
        uuml: 252,
        yacute: 253,
        yuml: 255,
        copy: 169,
        reg: 174,
        nbsp: 160,
        iexcl: 161,
        cent: 162,
        pound: 163,
        curren: 164,
        yen: 165,
        brvbar: 166,
        sect: 167,
        uml: 168,
        ordf: 170,
        laquo: 171,
        not: 172,
        shy: 173,
        macr: 175,
        deg: 176,
        plusmn: 177,
        sup1: 185,
        sup2: 178,
        sup3: 179,
        acute: 180,
        micro: 181,
        para: 182,
        middot: 183,
        cedil: 184,
        ordm: 186,
        raquo: 187,
        frac14: 188,
        frac12: 189,
        frac34: 190,
        iquest: 191,
        times: 215,
        divide: 247,
        OElig: 338,
        oelig: 339,
        Scaron: 352,
        scaron: 353,
        Yuml: 376,
        fnof: 402,
        circ: 710,
        tilde: 732,
        Alpha: 913,
        Beta: 914,
        Gamma: 915,
        Delta: 916,
        Epsilon: 917,
        Zeta: 918,
        Eta: 919,
        Theta: 920,
        Iota: 921,
        Kappa: 922,
        Lambda: 923,
        Mu: 924,
        Nu: 925,
        Xi: 926,
        Omicron: 927,
        Pi: 928,
        Rho: 929,
        Sigma: 931,
        Tau: 932,
        Upsilon: 933,
        Phi: 934,
        Chi: 935,
        Psi: 936,
        Omega: 937,
        alpha: 945,
        beta: 946,
        gamma: 947,
        delta: 948,
        epsilon: 949,
        zeta: 950,
        eta: 951,
        theta: 952,
        iota: 953,
        kappa: 954,
        lambda: 955,
        mu: 956,
        nu: 957,
        xi: 958,
        omicron: 959,
        pi: 960,
        rho: 961,
        sigmaf: 962,
        sigma: 963,
        tau: 964,
        upsilon: 965,
        phi: 966,
        chi: 967,
        psi: 968,
        omega: 969,
        thetasym: 977,
        upsih: 978,
        piv: 982,
        ensp: 8194,
        emsp: 8195,
        thinsp: 8201,
        zwnj: 8204,
        zwj: 8205,
        lrm: 8206,
        rlm: 8207,
        ndash: 8211,
        mdash: 8212,
        lsquo: 8216,
        rsquo: 8217,
        sbquo: 8218,
        ldquo: 8220,
        rdquo: 8221,
        bdquo: 8222,
        dagger: 8224,
        Dagger: 8225,
        bull: 8226,
        hellip: 8230,
        permil: 8240,
        prime: 8242,
        Prime: 8243,
        lsaquo: 8249,
        rsaquo: 8250,
        oline: 8254,
        frasl: 8260,
        euro: 8364,
        image: 8465,
        weierp: 8472,
        real: 8476,
        trade: 8482,
        alefsym: 8501,
        larr: 8592,
        uarr: 8593,
        rarr: 8594,
        darr: 8595,
        harr: 8596,
        crarr: 8629,
        lArr: 8656,
        uArr: 8657,
        rArr: 8658,
        dArr: 8659,
        hArr: 8660,
        forall: 8704,
        part: 8706,
        exist: 8707,
        empty: 8709,
        nabla: 8711,
        isin: 8712,
        notin: 8713,
        ni: 8715,
        prod: 8719,
        sum: 8721,
        minus: 8722,
        lowast: 8727,
        radic: 8730,
        prop: 8733,
        infin: 8734,
        ang: 8736,
        and: 8743,
        or: 8744,
        cap: 8745,
        cup: 8746,
        int: 8747,
        there4: 8756,
        sim: 8764,
        cong: 8773,
        asymp: 8776,
        ne: 8800,
        equiv: 8801,
        le: 8804,
        ge: 8805,
        sub: 8834,
        sup: 8835,
        nsub: 8836,
        sube: 8838,
        supe: 8839,
        oplus: 8853,
        otimes: 8855,
        perp: 8869,
        sdot: 8901,
        lceil: 8968,
        rceil: 8969,
        lfloor: 8970,
        rfloor: 8971,
        lang: 9001,
        rang: 9002,
        loz: 9674,
        spades: 9824,
        clubs: 9827,
        hearts: 9829,
        diams: 9830
      };
      Object.keys(sax2.ENTITIES).forEach(function(key) {
        var e = sax2.ENTITIES[key];
        var s2 = typeof e === "number" ? String.fromCharCode(e) : e;
        sax2.ENTITIES[key] = s2;
      });
      for (var s in sax2.STATE) {
        sax2.STATE[sax2.STATE[s]] = s;
      }
      S = sax2.STATE;
      function emit(parser, event, data) {
        parser[event] && parser[event](data);
      }
      function getDeclaredEncoding(body) {
        var match = body && body.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);
        return match ? match[2] : null;
      }
      function normalizeEncodingName(encoding) {
        if (!encoding) {
          return null;
        }
        return encoding.toLowerCase().replace(/[^a-z0-9]/g, "");
      }
      function encodingsMatch(detectedEncoding, declaredEncoding) {
        const detected = normalizeEncodingName(detectedEncoding);
        const declared = normalizeEncodingName(declaredEncoding);
        if (!detected || !declared) {
          return true;
        }
        if (declared === "utf16") {
          return detected === "utf16le" || detected === "utf16be";
        }
        return detected === declared;
      }
      function validateXmlDeclarationEncoding(parser, data) {
        if (!parser.strict || !parser.encoding || !data || data.name !== "xml") {
          return;
        }
        var declaredEncoding = getDeclaredEncoding(data.body);
        if (declaredEncoding && !encodingsMatch(parser.encoding, declaredEncoding)) {
          strictFail(
            parser,
            "XML declaration encoding " + declaredEncoding + " does not match detected stream encoding " + parser.encoding.toUpperCase()
          );
        }
      }
      function emitNode(parser, nodeType, data) {
        if (parser.textNode) closeText(parser);
        emit(parser, nodeType, data);
      }
      function closeText(parser) {
        parser.textNode = textopts(parser.opt, parser.textNode);
        if (parser.textNode) emit(parser, "ontext", parser.textNode);
        parser.textNode = "";
      }
      function textopts(opt, text) {
        if (opt.trim) text = text.trim();
        if (opt.normalize) text = text.replace(/\s+/g, " ");
        return text;
      }
      function error2(parser, er) {
        closeText(parser);
        if (parser.trackPosition) {
          er += "\nLine: " + parser.line + "\nColumn: " + parser.column + "\nChar: " + parser.c;
        }
        er = new Error(er);
        parser.error = er;
        emit(parser, "onerror", er);
        return parser;
      }
      function end(parser) {
        if (parser.sawRoot && !parser.closedRoot)
          strictFail(parser, "Unclosed root tag");
        if (parser.state !== S.BEGIN && parser.state !== S.BEGIN_WHITESPACE && parser.state !== S.TEXT) {
          error2(parser, "Unexpected end");
        }
        closeText(parser);
        parser.c = "";
        parser.closed = true;
        emit(parser, "onend");
        SAXParser.call(parser, parser.strict, parser.opt);
        return parser;
      }
      function strictFail(parser, message) {
        if (typeof parser !== "object" || !(parser instanceof SAXParser)) {
          throw new Error("bad call to strictFail");
        }
        if (parser.strict) {
          error2(parser, message);
        }
      }
      function newTag(parser) {
        if (!parser.strict) parser.tagName = parser.tagName[parser.looseCase]();
        var parent = parser.tags[parser.tags.length - 1] || parser;
        var tag = parser.tag = { name: parser.tagName, attributes: {} };
        if (parser.opt.xmlns) {
          tag.ns = parent.ns;
        }
        parser.attribList.length = 0;
        emitNode(parser, "onopentagstart", tag);
      }
      function qname(name, attribute) {
        var i = name.indexOf(":");
        var qualName = i < 0 ? ["", name] : name.split(":");
        var prefix = qualName[0];
        var local = qualName[1];
        if (attribute && name === "xmlns") {
          prefix = "xmlns";
          local = "";
        }
        return { prefix, local };
      }
      function attrib(parser) {
        if (!parser.strict) {
          parser.attribName = parser.attribName[parser.looseCase]();
        }
        if (parser.attribList.indexOf(parser.attribName) !== -1 || parser.tag.attributes.hasOwnProperty(parser.attribName)) {
          parser.attribName = parser.attribValue = "";
          return;
        }
        if (parser.opt.xmlns) {
          var qn = qname(parser.attribName, true);
          var prefix = qn.prefix;
          var local = qn.local;
          if (prefix === "xmlns") {
            if (local === "xml" && parser.attribValue !== XML_NAMESPACE) {
              strictFail(
                parser,
                "xml: prefix must be bound to " + XML_NAMESPACE + "\nActual: " + parser.attribValue
              );
            } else if (local === "xmlns" && parser.attribValue !== XMLNS_NAMESPACE) {
              strictFail(
                parser,
                "xmlns: prefix must be bound to " + XMLNS_NAMESPACE + "\nActual: " + parser.attribValue
              );
            } else {
              var tag = parser.tag;
              var parent = parser.tags[parser.tags.length - 1] || parser;
              if (tag.ns === parent.ns) {
                tag.ns = Object.create(parent.ns);
              }
              tag.ns[local] = parser.attribValue;
            }
          }
          parser.attribList.push([parser.attribName, parser.attribValue]);
        } else {
          parser.tag.attributes[parser.attribName] = parser.attribValue;
          emitNode(parser, "onattribute", {
            name: parser.attribName,
            value: parser.attribValue
          });
        }
        parser.attribName = parser.attribValue = "";
      }
      function openTag(parser, selfClosing) {
        if (parser.opt.xmlns) {
          var tag = parser.tag;
          var qn = qname(parser.tagName);
          tag.prefix = qn.prefix;
          tag.local = qn.local;
          tag.uri = tag.ns[qn.prefix] || "";
          if (tag.prefix && !tag.uri) {
            strictFail(
              parser,
              "Unbound namespace prefix: " + JSON.stringify(parser.tagName)
            );
            tag.uri = qn.prefix;
          }
          var parent = parser.tags[parser.tags.length - 1] || parser;
          if (tag.ns && parent.ns !== tag.ns) {
            Object.keys(tag.ns).forEach(function(p) {
              emitNode(parser, "onopennamespace", {
                prefix: p,
                uri: tag.ns[p]
              });
            });
          }
          for (var i = 0, l = parser.attribList.length; i < l; i++) {
            var nv = parser.attribList[i];
            var name = nv[0];
            var value = nv[1];
            var qualName = qname(name, true);
            var prefix = qualName.prefix;
            var local = qualName.local;
            var uri = prefix === "" ? "" : tag.ns[prefix] || "";
            var a = {
              name,
              value,
              prefix,
              local,
              uri
            };
            if (prefix && prefix !== "xmlns" && !uri) {
              strictFail(
                parser,
                "Unbound namespace prefix: " + JSON.stringify(prefix)
              );
              a.uri = prefix;
            }
            parser.tag.attributes[name] = a;
            emitNode(parser, "onattribute", a);
          }
          parser.attribList.length = 0;
        }
        parser.tag.isSelfClosing = !!selfClosing;
        parser.sawRoot = true;
        parser.tags.push(parser.tag);
        emitNode(parser, "onopentag", parser.tag);
        if (!selfClosing) {
          if (!parser.noscript && parser.tagName.toLowerCase() === "script") {
            parser.state = S.SCRIPT;
          } else {
            parser.state = S.TEXT;
          }
          parser.tag = null;
          parser.tagName = "";
        }
        parser.attribName = parser.attribValue = "";
        parser.attribList.length = 0;
      }
      function closeTag(parser) {
        if (!parser.tagName) {
          strictFail(parser, "Weird empty close tag.");
          parser.textNode += "</>";
          parser.state = S.TEXT;
          return;
        }
        if (parser.script) {
          if (parser.tagName !== "script") {
            parser.script += "</" + parser.tagName + ">";
            parser.tagName = "";
            parser.state = S.SCRIPT;
            return;
          }
          emitNode(parser, "onscript", parser.script);
          parser.script = "";
        }
        var t = parser.tags.length;
        var tagName = parser.tagName;
        if (!parser.strict) {
          tagName = tagName[parser.looseCase]();
        }
        var closeTo = tagName;
        while (t--) {
          var close = parser.tags[t];
          if (close.name !== closeTo) {
            strictFail(parser, "Unexpected close tag");
          } else {
            break;
          }
        }
        if (t < 0) {
          strictFail(parser, "Unmatched closing tag: " + parser.tagName);
          parser.textNode += "</" + parser.tagName + ">";
          parser.state = S.TEXT;
          return;
        }
        parser.tagName = tagName;
        var s2 = parser.tags.length;
        while (s2-- > t) {
          var tag = parser.tag = parser.tags.pop();
          parser.tagName = parser.tag.name;
          emitNode(parser, "onclosetag", parser.tagName);
          var x = {};
          for (var i in tag.ns) {
            x[i] = tag.ns[i];
          }
          var parent = parser.tags[parser.tags.length - 1] || parser;
          if (parser.opt.xmlns && tag.ns !== parent.ns) {
            Object.keys(tag.ns).forEach(function(p) {
              var n = tag.ns[p];
              emitNode(parser, "onclosenamespace", { prefix: p, uri: n });
            });
          }
        }
        if (t === 0) parser.closedRoot = true;
        parser.tagName = parser.attribValue = parser.attribName = "";
        parser.attribList.length = 0;
        parser.state = S.TEXT;
      }
      function parseEntity(parser) {
        var entity = parser.entity;
        var entityLC = entity.toLowerCase();
        var num;
        var numStr = "";
        if (parser.ENTITIES[entity]) {
          return parser.ENTITIES[entity];
        }
        if (parser.ENTITIES[entityLC]) {
          return parser.ENTITIES[entityLC];
        }
        entity = entityLC;
        if (entity.charAt(0) === "#") {
          if (entity.charAt(1) === "x") {
            entity = entity.slice(2);
            num = parseInt(entity, 16);
            numStr = num.toString(16);
          } else {
            entity = entity.slice(1);
            num = parseInt(entity, 10);
            numStr = num.toString(10);
          }
        }
        entity = entity.replace(/^0+/, "");
        if (isNaN(num) || numStr.toLowerCase() !== entity || num < 0 || num > 1114111) {
          strictFail(parser, "Invalid character entity");
          return "&" + parser.entity + ";";
        }
        return String.fromCodePoint(num);
      }
      function beginWhiteSpace(parser, c) {
        if (c === "<") {
          parser.state = S.OPEN_WAKA;
          parser.startTagPosition = parser.position;
        } else if (!isWhitespace(c)) {
          strictFail(parser, "Non-whitespace before first tag.");
          parser.textNode = c;
          parser.state = S.TEXT;
        }
      }
      function charAt(chunk, i) {
        var result = "";
        if (i < chunk.length) {
          result = chunk.charAt(i);
        }
        return result;
      }
      function write(chunk) {
        var parser = this;
        if (this.error) {
          throw this.error;
        }
        if (parser.closed) {
          return error2(
            parser,
            "Cannot write after close. Assign an onready handler."
          );
        }
        if (chunk === null) {
          return end(parser);
        }
        if (typeof chunk === "object") {
          chunk = chunk.toString();
        }
        var i = 0;
        var c = "";
        while (true) {
          c = charAt(chunk, i++);
          parser.c = c;
          if (!c) {
            break;
          }
          if (parser.trackPosition) {
            parser.position++;
            if (c === "\n") {
              parser.line++;
              parser.column = 0;
            } else {
              parser.column++;
            }
          }
          switch (parser.state) {
            case S.BEGIN:
              parser.state = S.BEGIN_WHITESPACE;
              if (c === "\uFEFF") {
                continue;
              }
              beginWhiteSpace(parser, c);
              continue;
            case S.BEGIN_WHITESPACE:
              beginWhiteSpace(parser, c);
              continue;
            case S.TEXT:
              if (parser.sawRoot && !parser.closedRoot) {
                var starti = i - 1;
                while (c && c !== "<" && c !== "&") {
                  c = charAt(chunk, i++);
                  if (c && parser.trackPosition) {
                    parser.position++;
                    if (c === "\n") {
                      parser.line++;
                      parser.column = 0;
                    } else {
                      parser.column++;
                    }
                  }
                }
                parser.textNode += chunk.substring(starti, i - 1);
              }
              if (c === "<" && !(parser.sawRoot && parser.closedRoot && !parser.strict)) {
                parser.state = S.OPEN_WAKA;
                parser.startTagPosition = parser.position;
              } else {
                if (!isWhitespace(c) && (!parser.sawRoot || parser.closedRoot)) {
                  strictFail(parser, "Text data outside of root node.");
                }
                if (c === "&") {
                  parser.state = S.TEXT_ENTITY;
                } else {
                  parser.textNode += c;
                }
              }
              continue;
            case S.SCRIPT:
              if (c === "<") {
                parser.state = S.SCRIPT_ENDING;
              } else {
                parser.script += c;
              }
              continue;
            case S.SCRIPT_ENDING:
              if (c === "/") {
                parser.state = S.CLOSE_TAG;
              } else {
                parser.script += "<" + c;
                parser.state = S.SCRIPT;
              }
              continue;
            case S.OPEN_WAKA:
              if (c === "!") {
                parser.state = S.SGML_DECL;
                parser.sgmlDecl = "";
              } else if (isWhitespace(c)) {
              } else if (isMatch(nameStart, c)) {
                parser.state = S.OPEN_TAG;
                parser.tagName = c;
              } else if (c === "/") {
                parser.state = S.CLOSE_TAG;
                parser.tagName = "";
              } else if (c === "?") {
                parser.state = S.PROC_INST;
                parser.procInstName = parser.procInstBody = "";
              } else {
                strictFail(parser, "Unencoded <");
                if (parser.startTagPosition + 1 < parser.position) {
                  var pad = parser.position - parser.startTagPosition;
                  c = new Array(pad).join(" ") + c;
                }
                parser.textNode += "<" + c;
                parser.state = S.TEXT;
              }
              continue;
            case S.SGML_DECL:
              if (parser.sgmlDecl + c === "--") {
                parser.state = S.COMMENT;
                parser.comment = "";
                parser.sgmlDecl = "";
                continue;
              }
              if (parser.doctype && parser.doctype !== true && parser.sgmlDecl) {
                parser.state = S.DOCTYPE_DTD;
                parser.doctype += "<!" + parser.sgmlDecl + c;
                parser.sgmlDecl = "";
              } else if ((parser.sgmlDecl + c).toUpperCase() === CDATA) {
                emitNode(parser, "onopencdata");
                parser.state = S.CDATA;
                parser.sgmlDecl = "";
                parser.cdata = "";
              } else if ((parser.sgmlDecl + c).toUpperCase() === DOCTYPE) {
                parser.state = S.DOCTYPE;
                if (parser.doctype || parser.sawRoot) {
                  strictFail(
                    parser,
                    "Inappropriately located doctype declaration"
                  );
                }
                parser.doctype = "";
                parser.sgmlDecl = "";
              } else if (c === ">") {
                emitNode(parser, "onsgmldeclaration", parser.sgmlDecl);
                parser.sgmlDecl = "";
                parser.state = S.TEXT;
              } else if (isQuote(c)) {
                parser.state = S.SGML_DECL_QUOTED;
                parser.sgmlDecl += c;
              } else {
                parser.sgmlDecl += c;
              }
              continue;
            case S.SGML_DECL_QUOTED:
              if (c === parser.q) {
                parser.state = S.SGML_DECL;
                parser.q = "";
              }
              parser.sgmlDecl += c;
              continue;
            case S.DOCTYPE:
              if (c === ">") {
                parser.state = S.TEXT;
                emitNode(parser, "ondoctype", parser.doctype);
                parser.doctype = true;
              } else {
                parser.doctype += c;
                if (c === "[") {
                  parser.state = S.DOCTYPE_DTD;
                } else if (isQuote(c)) {
                  parser.state = S.DOCTYPE_QUOTED;
                  parser.q = c;
                }
              }
              continue;
            case S.DOCTYPE_QUOTED:
              parser.doctype += c;
              if (c === parser.q) {
                parser.q = "";
                parser.state = S.DOCTYPE;
              }
              continue;
            case S.DOCTYPE_DTD:
              if (c === "]") {
                parser.doctype += c;
                parser.state = S.DOCTYPE;
              } else if (c === "<") {
                parser.state = S.OPEN_WAKA;
                parser.startTagPosition = parser.position;
              } else if (isQuote(c)) {
                parser.doctype += c;
                parser.state = S.DOCTYPE_DTD_QUOTED;
                parser.q = c;
              } else {
                parser.doctype += c;
              }
              continue;
            case S.DOCTYPE_DTD_QUOTED:
              parser.doctype += c;
              if (c === parser.q) {
                parser.state = S.DOCTYPE_DTD;
                parser.q = "";
              }
              continue;
            case S.COMMENT:
              if (c === "-") {
                parser.state = S.COMMENT_ENDING;
              } else {
                parser.comment += c;
              }
              continue;
            case S.COMMENT_ENDING:
              if (c === "-") {
                parser.state = S.COMMENT_ENDED;
                parser.comment = textopts(parser.opt, parser.comment);
                if (parser.comment) {
                  emitNode(parser, "oncomment", parser.comment);
                }
                parser.comment = "";
              } else {
                parser.comment += "-" + c;
                parser.state = S.COMMENT;
              }
              continue;
            case S.COMMENT_ENDED:
              if (c !== ">") {
                strictFail(parser, "Malformed comment");
                parser.comment += "--" + c;
                parser.state = S.COMMENT;
              } else if (parser.doctype && parser.doctype !== true) {
                parser.state = S.DOCTYPE_DTD;
              } else {
                parser.state = S.TEXT;
              }
              continue;
            case S.CDATA:
              var starti = i - 1;
              while (c && c !== "]") {
                c = charAt(chunk, i++);
                if (c && parser.trackPosition) {
                  parser.position++;
                  if (c === "\n") {
                    parser.line++;
                    parser.column = 0;
                  } else {
                    parser.column++;
                  }
                }
              }
              parser.cdata += chunk.substring(starti, i - 1);
              if (c === "]") {
                parser.state = S.CDATA_ENDING;
              }
              continue;
            case S.CDATA_ENDING:
              if (c === "]") {
                parser.state = S.CDATA_ENDING_2;
              } else {
                parser.cdata += "]" + c;
                parser.state = S.CDATA;
              }
              continue;
            case S.CDATA_ENDING_2:
              if (c === ">") {
                if (parser.cdata) {
                  emitNode(parser, "oncdata", parser.cdata);
                }
                emitNode(parser, "onclosecdata");
                parser.cdata = "";
                parser.state = S.TEXT;
              } else if (c === "]") {
                parser.cdata += "]";
              } else {
                parser.cdata += "]]" + c;
                parser.state = S.CDATA;
              }
              continue;
            case S.PROC_INST:
              if (c === "?") {
                parser.state = S.PROC_INST_ENDING;
              } else if (isWhitespace(c)) {
                parser.state = S.PROC_INST_BODY;
              } else {
                parser.procInstName += c;
              }
              continue;
            case S.PROC_INST_BODY:
              if (!parser.procInstBody && isWhitespace(c)) {
                continue;
              } else if (c === "?") {
                parser.state = S.PROC_INST_ENDING;
              } else {
                parser.procInstBody += c;
              }
              continue;
            case S.PROC_INST_ENDING:
              if (c === ">") {
                const procInstEndData = {
                  name: parser.procInstName,
                  body: parser.procInstBody
                };
                validateXmlDeclarationEncoding(parser, procInstEndData);
                emitNode(parser, "onprocessinginstruction", procInstEndData);
                parser.procInstName = parser.procInstBody = "";
                parser.state = S.TEXT;
              } else {
                parser.procInstBody += "?" + c;
                parser.state = S.PROC_INST_BODY;
              }
              continue;
            case S.OPEN_TAG:
              if (isMatch(nameBody, c)) {
                parser.tagName += c;
              } else {
                newTag(parser);
                if (c === ">") {
                  openTag(parser);
                } else if (c === "/") {
                  parser.state = S.OPEN_TAG_SLASH;
                } else {
                  if (!isWhitespace(c)) {
                    strictFail(parser, "Invalid character in tag name");
                  }
                  parser.state = S.ATTRIB;
                }
              }
              continue;
            case S.OPEN_TAG_SLASH:
              if (c === ">") {
                openTag(parser, true);
                closeTag(parser);
              } else {
                strictFail(
                  parser,
                  "Forward-slash in opening tag not followed by >"
                );
                parser.state = S.ATTRIB;
              }
              continue;
            case S.ATTRIB:
              if (isWhitespace(c)) {
                continue;
              } else if (c === ">") {
                openTag(parser);
              } else if (c === "/") {
                parser.state = S.OPEN_TAG_SLASH;
              } else if (isMatch(nameStart, c)) {
                parser.attribName = c;
                parser.attribValue = "";
                parser.state = S.ATTRIB_NAME;
              } else {
                strictFail(parser, "Invalid attribute name");
              }
              continue;
            case S.ATTRIB_NAME:
              if (c === "=") {
                parser.state = S.ATTRIB_VALUE;
              } else if (c === ">") {
                strictFail(parser, "Attribute without value");
                parser.attribValue = parser.attribName;
                attrib(parser);
                openTag(parser);
              } else if (isWhitespace(c)) {
                parser.state = S.ATTRIB_NAME_SAW_WHITE;
              } else if (isMatch(nameBody, c)) {
                parser.attribName += c;
              } else {
                strictFail(parser, "Invalid attribute name");
              }
              continue;
            case S.ATTRIB_NAME_SAW_WHITE:
              if (c === "=") {
                parser.state = S.ATTRIB_VALUE;
              } else if (isWhitespace(c)) {
                continue;
              } else {
                strictFail(parser, "Attribute without value");
                parser.tag.attributes[parser.attribName] = "";
                parser.attribValue = "";
                emitNode(parser, "onattribute", {
                  name: parser.attribName,
                  value: ""
                });
                parser.attribName = "";
                if (c === ">") {
                  openTag(parser);
                } else if (isMatch(nameStart, c)) {
                  parser.attribName = c;
                  parser.state = S.ATTRIB_NAME;
                } else {
                  strictFail(parser, "Invalid attribute name");
                  parser.state = S.ATTRIB;
                }
              }
              continue;
            case S.ATTRIB_VALUE:
              if (isWhitespace(c)) {
                continue;
              } else if (isQuote(c)) {
                parser.q = c;
                parser.state = S.ATTRIB_VALUE_QUOTED;
              } else {
                if (!parser.opt.unquotedAttributeValues) {
                  error2(parser, "Unquoted attribute value");
                }
                parser.state = S.ATTRIB_VALUE_UNQUOTED;
                parser.attribValue = c;
              }
              continue;
            case S.ATTRIB_VALUE_QUOTED:
              if (c !== parser.q) {
                if (c === "&") {
                  parser.state = S.ATTRIB_VALUE_ENTITY_Q;
                } else {
                  parser.attribValue += c;
                }
                continue;
              }
              attrib(parser);
              parser.q = "";
              parser.state = S.ATTRIB_VALUE_CLOSED;
              continue;
            case S.ATTRIB_VALUE_CLOSED:
              if (isWhitespace(c)) {
                parser.state = S.ATTRIB;
              } else if (c === ">") {
                openTag(parser);
              } else if (c === "/") {
                parser.state = S.OPEN_TAG_SLASH;
              } else if (isMatch(nameStart, c)) {
                strictFail(parser, "No whitespace between attributes");
                parser.attribName = c;
                parser.attribValue = "";
                parser.state = S.ATTRIB_NAME;
              } else {
                strictFail(parser, "Invalid attribute name");
              }
              continue;
            case S.ATTRIB_VALUE_UNQUOTED:
              if (!isAttribEnd(c)) {
                if (c === "&") {
                  parser.state = S.ATTRIB_VALUE_ENTITY_U;
                } else {
                  parser.attribValue += c;
                }
                continue;
              }
              attrib(parser);
              if (c === ">") {
                openTag(parser);
              } else {
                parser.state = S.ATTRIB;
              }
              continue;
            case S.CLOSE_TAG:
              if (!parser.tagName) {
                if (isWhitespace(c)) {
                  continue;
                } else if (notMatch(nameStart, c)) {
                  if (parser.script) {
                    parser.script += "</" + c;
                    parser.state = S.SCRIPT;
                  } else {
                    strictFail(parser, "Invalid tagname in closing tag.");
                  }
                } else {
                  parser.tagName = c;
                }
              } else if (c === ">") {
                closeTag(parser);
              } else if (isMatch(nameBody, c)) {
                parser.tagName += c;
              } else if (parser.script) {
                parser.script += "</" + parser.tagName + c;
                parser.tagName = "";
                parser.state = S.SCRIPT;
              } else {
                if (!isWhitespace(c)) {
                  strictFail(parser, "Invalid tagname in closing tag");
                }
                parser.state = S.CLOSE_TAG_SAW_WHITE;
              }
              continue;
            case S.CLOSE_TAG_SAW_WHITE:
              if (isWhitespace(c)) {
                continue;
              }
              if (c === ">") {
                closeTag(parser);
              } else {
                strictFail(parser, "Invalid characters in closing tag");
              }
              continue;
            case S.TEXT_ENTITY:
            case S.ATTRIB_VALUE_ENTITY_Q:
            case S.ATTRIB_VALUE_ENTITY_U:
              var returnState;
              var buffer;
              switch (parser.state) {
                case S.TEXT_ENTITY:
                  returnState = S.TEXT;
                  buffer = "textNode";
                  break;
                case S.ATTRIB_VALUE_ENTITY_Q:
                  returnState = S.ATTRIB_VALUE_QUOTED;
                  buffer = "attribValue";
                  break;
                case S.ATTRIB_VALUE_ENTITY_U:
                  returnState = S.ATTRIB_VALUE_UNQUOTED;
                  buffer = "attribValue";
                  break;
              }
              if (c === ";") {
                var parsedEntity = parseEntity(parser);
                if (parser.opt.unparsedEntities && !Object.values(sax2.XML_ENTITIES).includes(parsedEntity)) {
                  if ((parser.entityCount += 1) > parser.opt.maxEntityCount) {
                    error2(
                      parser,
                      "Parsed entity count exceeds max entity count"
                    );
                  }
                  if ((parser.entityDepth += 1) > parser.opt.maxEntityDepth) {
                    error2(
                      parser,
                      "Parsed entity depth exceeds max entity depth"
                    );
                  }
                  parser.entity = "";
                  parser.state = returnState;
                  parser.write(parsedEntity);
                  parser.entityDepth -= 1;
                } else {
                  parser[buffer] += parsedEntity;
                  parser.entity = "";
                  parser.state = returnState;
                }
              } else if (isMatch(parser.entity.length ? entityBody : entityStart, c)) {
                parser.entity += c;
              } else {
                strictFail(parser, "Invalid character in entity name");
                parser[buffer] += "&" + parser.entity + c;
                parser.entity = "";
                parser.state = returnState;
              }
              continue;
            default: {
              throw new Error(parser, "Unknown state: " + parser.state);
            }
          }
        }
        if (parser.position >= parser.bufferCheckPosition) {
          checkBufferLength(parser);
        }
        return parser;
      }
      if (!String.fromCodePoint) {
        ;
        (function() {
          var stringFromCharCode = String.fromCharCode;
          var floor = Math.floor;
          var fromCodePoint = function() {
            var MAX_SIZE = 16384;
            var codeUnits = [];
            var highSurrogate;
            var lowSurrogate;
            var index = -1;
            var length = arguments.length;
            if (!length) {
              return "";
            }
            var result = "";
            while (++index < length) {
              var codePoint = Number(arguments[index]);
              if (!isFinite(codePoint) || // `NaN`, `+Infinity`, or `-Infinity`
              codePoint < 0 || // not a valid Unicode code point
              codePoint > 1114111 || // not a valid Unicode code point
              floor(codePoint) !== codePoint) {
                throw RangeError("Invalid code point: " + codePoint);
              }
              if (codePoint <= 65535) {
                codeUnits.push(codePoint);
              } else {
                codePoint -= 65536;
                highSurrogate = (codePoint >> 10) + 55296;
                lowSurrogate = codePoint % 1024 + 56320;
                codeUnits.push(highSurrogate, lowSurrogate);
              }
              if (index + 1 === length || codeUnits.length > MAX_SIZE) {
                result += stringFromCharCode.apply(null, codeUnits);
                codeUnits.length = 0;
              }
            }
            return result;
          };
          if (Object.defineProperty) {
            Object.defineProperty(String, "fromCodePoint", {
              value: fromCodePoint,
              configurable: true,
              writable: true
            });
          } else {
            String.fromCodePoint = fromCodePoint;
          }
        })();
      }
    })(typeof exports === "undefined" ? exports.sax = {} : exports);
  }
});

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/api/errors.js
var DdsrClientError = class extends Error {
  diagnostic;
  constructor(message, diagnostic) {
    super(message);
    this.name = "DdsrClientError";
    this.diagnostic = diagnostic;
  }
};
var DdsrTransportError = class extends DdsrClientError {
  cause;
  constructor(message, cause) {
    super(message);
    this.cause = cause;
    this.name = "DdsrTransportError";
  }
};
var DdsrServiceError = class extends DdsrClientError {
  exception;
  status;
  constructor(message, exception, status) {
    super(message);
    this.exception = exception;
    this.status = status;
    this.name = "DdsrServiceError";
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/InternalEObject.js
function isInternalEObject(obj) {
  return obj && typeof obj.eProxyURI === "function" && typeof obj.eSetProxyURI === "function";
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/notify/Notification.js
var NotificationType = {
  /** A feature has been set */
  SET: 1,
  /** A feature has been unset */
  UNSET: 2,
  /** A value has been added to a list */
  ADD: 3,
  /** A value has been removed from a list */
  REMOVE: 4,
  /** Multiple values have been added to a list */
  ADD_MANY: 5,
  /** Multiple values have been removed from a list */
  REMOVE_MANY: 6,
  /** A value has been moved within a list */
  MOVE: 7,
  /** An adapter is being removed */
  REMOVING_ADAPTER: 8,
  /** A proxy has been resolved */
  RESOLVE: 9
};
var NO_INDEX = -1;
var NO_FEATURE_ID = -1;
var NotificationImpl = class {
  constructor(notifier, eventType, feature, oldValue, newValue, position = NO_INDEX, wasSet = true) {
    this.notifier = notifier;
    this.eventType = eventType;
    this.feature = feature;
    this.featureID = NO_FEATURE_ID;
    this.oldValue = oldValue;
    this.newValue = newValue;
    this.position = position;
    this.wasSetFlag = wasSet;
  }
  getNotifier() {
    return this.notifier;
  }
  getEventType() {
    return this.eventType;
  }
  getFeature() {
    return this.feature;
  }
  getFeatureID() {
    return this.featureID;
  }
  getOldValue() {
    return this.oldValue;
  }
  getNewValue() {
    return this.newValue;
  }
  wasSet() {
    return this.wasSetFlag;
  }
  isTouch() {
    switch (this.eventType) {
      case NotificationType.RESOLVE:
      case NotificationType.REMOVING_ADAPTER:
        return true;
      case NotificationType.ADD:
      case NotificationType.ADD_MANY:
      case NotificationType.REMOVE:
      case NotificationType.REMOVE_MANY:
      case NotificationType.MOVE:
        return false;
      case NotificationType.SET:
      case NotificationType.UNSET:
        if (this.oldValue === this.newValue) {
          return true;
        }
        if (this.oldValue === null || this.newValue === null) {
          return false;
        }
        return this.oldValue === this.newValue;
      default:
        return false;
    }
  }
  isReset() {
    if (this.feature) {
      const defaultValue = this.feature.getDefaultValue();
      return this.newValue === defaultValue;
    }
    return false;
  }
  getPosition() {
    return this.position;
  }
  merge(notification) {
    return false;
  }
  toString() {
    const eventNames = {
      [NotificationType.SET]: "SET",
      [NotificationType.UNSET]: "UNSET",
      [NotificationType.ADD]: "ADD",
      [NotificationType.REMOVE]: "REMOVE",
      [NotificationType.ADD_MANY]: "ADD_MANY",
      [NotificationType.REMOVE_MANY]: "REMOVE_MANY",
      [NotificationType.MOVE]: "MOVE",
      [NotificationType.REMOVING_ADAPTER]: "REMOVING_ADAPTER",
      [NotificationType.RESOLVE]: "RESOLVE"
    };
    const featureName = this.feature?.getName() || "unknown";
    return `Notification(${eventNames[this.eventType]}, feature=${featureName}, old=${this.oldValue}, new=${this.newValue})`;
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/EList.js
var INDEX_KEY = /^(?:0|[1-9]\d*)$/;
var IS_INDEXED = /* @__PURE__ */ Symbol.for("emfts.indexedList");
var INDEX_ACCESS_HANDLER = {
  get(target, prop, receiver) {
    if (prop === IS_INDEXED) {
      return true;
    }
    if (typeof prop === "string" && INDEX_KEY.test(prop)) {
      const index = Number(prop);
      const data = target.data;
      if (data !== void 0) {
        return data[index];
      }
      return index < target.size() ? target.get(index) : void 0;
    }
    return Reflect.get(target, prop, receiver);
  },
  set(target, prop, value, receiver) {
    if (prop === "length") {
      const newLength = typeof value === "number" ? value : parseInt(value, 10);
      if (isNaN(newLength) || newLength < 0) {
        throw new RangeError(`Invalid list length: ${String(value)}`);
      }
      if (newLength === 0) {
        target.clear();
      } else {
        while (target.size() > newLength) {
          target.removeAt(target.size() - 1);
        }
      }
      return true;
    }
    if (typeof prop === "string" && INDEX_KEY.test(prop)) {
      const index = Number(prop);
      const size = target.size();
      if (index < size) {
        target.set(index, value);
      } else if (index === size) {
        target.add(value);
      } else {
        throw new RangeError(`Index ${index} out of bounds for list of size ${size}. ELists do not support sparse assignment - use add() or push().`);
      }
      return true;
    }
    return Reflect.set(target, prop, value, receiver);
  },
  has(target, prop) {
    if (typeof prop === "string" && INDEX_KEY.test(prop)) {
      return Number(prop) < target.size();
    }
    return Reflect.has(target, prop);
  }
};
var BasicEList = class _BasicEList {
  constructor(owner = null, feature = null) {
    this.data = [];
    this.owner = owner;
    this.feature = feature;
    return new Proxy(this, INDEX_ACCESS_HANDLER);
  }
  // ===== Array-compatible properties and methods =====
  /**
   * Array-compatible length property.
   */
  get length() {
    return this.data.length;
  }
  /**
   * Array-compatible push method. Adds elements to the end of the list.
   * Sends ADD or ADD_MANY notification.
   */
  push(...items) {
    if (items.length === 0) {
      return this.data.length;
    }
    if (items.length === 1) {
      this.add(items[0]);
    } else {
      this.addAll(items);
    }
    return this.data.length;
  }
  /**
   * Array-compatible pop method. Removes and returns the last element.
   * Sends REMOVE notification.
   */
  pop() {
    if (this.data.length === 0) {
      return void 0;
    }
    return this.removeAt(this.data.length - 1);
  }
  /**
   * Array-compatible shift method. Removes and returns the first element.
   * Sends REMOVE notification.
   */
  shift() {
    if (this.data.length === 0) {
      return void 0;
    }
    return this.removeAt(0);
  }
  /**
   * Array-compatible unshift method. Adds elements to the beginning of the list.
   * Sends ADD or ADD_MANY notification.
   */
  unshift(...items) {
    if (items.length === 0) {
      return this.data.length;
    }
    if (items.length === 1) {
      this.addAt(0, items[0]);
    } else {
      this.addAllAt(0, items);
    }
    return this.data.length;
  }
  /**
   * Array-compatible splice method.
   * Removes elements and/or inserts new elements.
   * Sends appropriate notifications.
   */
  splice(start, deleteCount, ...items) {
    const actualStart = start < 0 ? Math.max(this.data.length + start, 0) : Math.min(start, this.data.length);
    const actualDeleteCount = deleteCount === void 0 ? this.data.length - actualStart : Math.min(Math.max(deleteCount, 0), this.data.length - actualStart);
    const removed = [];
    for (let i = 0; i < actualDeleteCount; i++) {
      if (actualStart < this.data.length) {
        removed.push(this.removeAt(actualStart));
      }
    }
    for (let i = 0; i < items.length; i++) {
      this.addAt(actualStart + i, items[i]);
    }
    return removed;
  }
  /**
   * Array-compatible forEach method.
   */
  forEach(callback, thisArg) {
    this.data.forEach((value, index) => callback.call(thisArg, value, index, this.data));
  }
  /**
   * Array-compatible map method.
   */
  map(callback, thisArg) {
    return this.data.map((value, index) => callback.call(thisArg, value, index, this.data));
  }
  /**
   * Array-compatible filter method.
   */
  filter(callback, thisArg) {
    return this.data.filter((value, index) => callback.call(thisArg, value, index, this.data));
  }
  /**
   * Array-compatible find method.
   */
  find(callback, thisArg) {
    return this.data.find((value, index) => callback.call(thisArg, value, index, this.data));
  }
  /**
   * Array-compatible findIndex method.
   */
  findIndex(callback, thisArg) {
    return this.data.findIndex((value, index) => callback.call(thisArg, value, index, this.data));
  }
  /**
   * Array-compatible some method.
   */
  some(callback, thisArg) {
    return this.data.some((value, index) => callback.call(thisArg, value, index, this.data));
  }
  /**
   * Array-compatible every method.
   */
  every(callback, thisArg) {
    return this.data.every((value, index) => callback.call(thisArg, value, index, this.data));
  }
  /**
   * Array-compatible reduce method.
   */
  reduce(callback, initialValue) {
    return this.data.reduce((prev, curr, idx) => callback(prev, curr, idx, this.data), initialValue);
  }
  /**
   * Array-compatible includes method.
   */
  includes(element) {
    return this.contains(element);
  }
  /**
   * Array-compatible slice method. Returns a shallow copy.
   */
  slice(start, end) {
    return this.data.slice(start, end);
  }
  /**
   * Array-compatible concat method. Returns a new array, list is unchanged.
   * Accepts single values, arrays and other ELists as arguments.
   */
  concat(...items) {
    const result = [...this.data];
    for (const item of items) {
      if (Array.isArray(item)) {
        result.push(...item);
      } else if (item instanceof _BasicEList) {
        result.push(...item.data);
      } else {
        result.push(item);
      }
    }
    return result;
  }
  /**
   * Array-compatible sort method. Sorts in place and returns the list.
   *
   * The reordering is applied through move(), so each relocated element emits a
   * MOVE notification. This mirrors ECollections.sort() in Java EMF rather than
   * silently rewriting the backing array.
   */
  sort(compareFn) {
    this.reorderTo([...this.data].sort(compareFn));
    return this;
  }
  /**
   * Array-compatible reverse method. Reverses in place and returns the list.
   * Emits MOVE notifications, see {@link sort}.
   */
  reverse() {
    this.reorderTo([...this.data].reverse());
    return this;
  }
  /**
   * Rearranges the list to match the given order using move(), so that every
   * relocation is observable. The order must be a permutation of the list.
   */
  reorderTo(order) {
    for (let i = 0; i < order.length; i++) {
      if (this.data[i] === order[i]) {
        continue;
      }
      const from = this.data.indexOf(order[i], i);
      if (from > i) {
        this.move(i, from);
      }
    }
  }
  /**
   * Array-compatible join method.
   */
  join(separator) {
    return this.data.join(separator);
  }
  /**
   * Array-compatible at method. Negative indices count from the end.
   * Implemented directly rather than via Array.prototype.at, which the ES2020
   * target of this project does not provide.
   */
  at(index) {
    const resolved = index < 0 ? this.data.length + index : index;
    return resolved >= 0 && resolved < this.data.length ? this.data[resolved] : void 0;
  }
  /**
   * Array-compatible lastIndexOf method.
   */
  lastIndexOf(element) {
    return this.data.lastIndexOf(element);
  }
  /**
   * Array-compatible flatMap method.
   */
  flatMap(callback, thisArg) {
    return this.data.flatMap((value, index) => callback.call(thisArg, value, index, this.data));
  }
  /**
   * Makes JSON.stringify(list) produce a plain array. Without this the internal
   * fields would be serialized, and `owner` would drag the whole model along.
   */
  toJSON() {
    return [...this.data];
  }
  // ===== End Array-compatible methods =====
  getOwner() {
    return this.owner;
  }
  getFeature() {
    return this.feature;
  }
  size() {
    return this.data.length;
  }
  isEmpty() {
    return this.data.length === 0;
  }
  contains(element) {
    return this.data.indexOf(element) !== -1;
  }
  indexOf(element) {
    return this.data.indexOf(element);
  }
  get(index) {
    if (index < 0 || index >= this.data.length) {
      throw new RangeError(`Index ${index} out of bounds for list of size ${this.data.length}`);
    }
    return this.data[index];
  }
  set(index, element) {
    if (index < 0 || index >= this.data.length) {
      throw new RangeError(`Index ${index} out of bounds for list of size ${this.data.length}`);
    }
    const oldElement = this.data[index];
    if (oldElement === element) {
      return oldElement;
    }
    this.data[index] = element;
    this.didSet(index, element, oldElement);
    return oldElement;
  }
  add(element) {
    const index = this.data.length;
    this.data.push(element);
    this.didAdd(index, element);
    return true;
  }
  addAt(index, element) {
    if (index < 0 || index > this.data.length) {
      throw new RangeError(`Index ${index} out of bounds for list of size ${this.data.length}`);
    }
    this.data.splice(index, 0, element);
    this.didAdd(index, element);
  }
  addAll(elements) {
    if (elements.length === 0) {
      return false;
    }
    const index = this.data.length;
    this.data.push(...elements);
    this.didAddMany(index, elements);
    return true;
  }
  addAllAt(index, elements) {
    if (elements.length === 0) {
      return false;
    }
    if (index < 0 || index > this.data.length) {
      throw new RangeError(`Index ${index} out of bounds for list of size ${this.data.length}`);
    }
    this.data.splice(index, 0, ...elements);
    this.didAddMany(index, elements);
    return true;
  }
  remove(element) {
    const index = this.data.indexOf(element);
    if (index === -1) {
      return false;
    }
    this.removeAt(index);
    return true;
  }
  removeAt(index) {
    if (index < 0 || index >= this.data.length) {
      throw new RangeError(`Index ${index} out of bounds for list of size ${this.data.length}`);
    }
    const removed = this.data.splice(index, 1)[0];
    this.didRemove(index, removed);
    return removed;
  }
  clear() {
    if (this.data.length === 0) {
      return;
    }
    const oldData = [...this.data];
    this.data.length = 0;
    this.didClear(oldData);
  }
  move(toIndex, fromIndex) {
    if (fromIndex < 0 || fromIndex >= this.data.length) {
      throw new RangeError(`fromIndex ${fromIndex} out of bounds for list of size ${this.data.length}`);
    }
    if (toIndex < 0 || toIndex >= this.data.length) {
      throw new RangeError(`toIndex ${toIndex} out of bounds for list of size ${this.data.length}`);
    }
    const element = this.data[fromIndex];
    if (fromIndex === toIndex) {
      return element;
    }
    this.data.splice(fromIndex, 1);
    this.data.splice(toIndex, 0, element);
    this.didMove(toIndex, element, fromIndex);
    return element;
  }
  toArray() {
    return [...this.data];
  }
  [Symbol.iterator]() {
    return this.data[Symbol.iterator]();
  }
  // ===== Notification hooks =====
  didAdd(index, element) {
    this.dispatchNotification(NotificationType.ADD, null, element, index);
  }
  didAddMany(index, elements) {
    this.dispatchNotification(NotificationType.ADD_MANY, null, elements, index);
  }
  didRemove(index, element) {
    this.dispatchNotification(NotificationType.REMOVE, element, null, index);
  }
  didClear(oldData) {
    if (oldData.length === 1) {
      this.dispatchNotification(NotificationType.REMOVE, oldData[0], null, 0);
    } else {
      this.dispatchNotification(NotificationType.REMOVE_MANY, oldData, null, NO_INDEX);
    }
  }
  didSet(index, newElement, oldElement) {
    this.dispatchNotification(NotificationType.SET, oldElement, newElement, index);
  }
  didMove(toIndex, element, fromIndex) {
    this.dispatchNotification(NotificationType.MOVE, fromIndex, element, toIndex);
  }
  dispatchNotification(eventType, oldValue, newValue, position) {
    const feature = this.getFeature();
    if (!this.owner || !feature) {
      return;
    }
    if ("eDeliver" in this.owner && !this.owner.eDeliver()) {
      return;
    }
    if ("eAdapters" in this.owner) {
      const adapters = this.owner.eAdapters();
      if (!adapters || adapters.length === 0) {
        return;
      }
    } else {
      return;
    }
    const notification = new NotificationImpl(this.owner, eventType, feature, oldValue, newValue, position);
    if ("eNotify" in this.owner) {
      this.owner.eNotify(notification);
    }
  }
};
var EObjectContainmentEList = class extends BasicEList {
  constructor(owner, feature) {
    super(owner, feature);
  }
  didAdd(index, element) {
    this.setContainer(element);
    super.didAdd(index, element);
  }
  didAddMany(index, elements) {
    for (const element of elements) {
      this.setContainer(element);
    }
    super.didAddMany(index, elements);
  }
  didRemove(index, element) {
    this.unsetContainer(element);
    super.didRemove(index, element);
  }
  didClear(oldData) {
    for (const element of oldData) {
      this.unsetContainer(element);
    }
    super.didClear(oldData);
  }
  didSet(index, newElement, oldElement) {
    this.unsetContainer(oldElement);
    this.setContainer(newElement);
    super.didSet(index, newElement, oldElement);
  }
  add(element) {
    this.removeFromOldContainer(element);
    return super.add(element);
  }
  addAt(index, element) {
    this.removeFromOldContainer(element);
    super.addAt(index, element);
  }
  addAll(elements) {
    for (const element of elements) {
      this.removeFromOldContainer(element);
    }
    return super.addAll(elements);
  }
  addAllAt(index, elements) {
    for (const element of elements) {
      this.removeFromOldContainer(element);
    }
    return super.addAllAt(index, elements);
  }
  set(index, element) {
    this.removeFromOldContainer(element);
    return super.set(index, element);
  }
  setContainer(element) {
    const feature = this.getFeature();
    if (element && "eSetContainer" in element && this.owner) {
      element.eSetContainer(this.owner, feature);
    }
  }
  unsetContainer(element) {
    if (element && "eSetContainer" in element) {
      element.eSetContainer(null, null);
    }
  }
  removeFromOldContainer(element) {
    const oldContainer = element.eContainer();
    if (oldContainer && oldContainer !== this.owner) {
      const oldFeature = element.eContainmentFeature();
      if (oldFeature && oldFeature.isMany()) {
        const oldList = oldContainer.eGet(oldFeature);
        if (oldList && "remove" in oldList) {
          oldList.remove(element);
        } else if (Array.isArray(oldList)) {
          const idx = oldList.indexOf(element);
          if (idx >= 0) {
            oldList.splice(idx, 1);
          }
        }
      }
    }
  }
};
var EObjectContainmentWithInverseEListLazy = class extends EObjectContainmentEList {
  constructor(owner, featureResolver, inverseSetter) {
    super(owner, null);
    this.resolvedFeature = void 0;
    this.featureResolver = featureResolver;
    this.inverseSetter = inverseSetter;
  }
  getFeature() {
    if (this.resolvedFeature === void 0) {
      this.resolvedFeature = this.featureResolver();
    }
    return this.resolvedFeature;
  }
  didAdd(index, element) {
    this.inverseSetter(element, this.owner);
    super.didAdd(index, element);
  }
  didAddMany(index, elements) {
    for (const element of elements) {
      this.inverseSetter(element, this.owner);
    }
    super.didAddMany(index, elements);
  }
  didRemove(index, element) {
    this.inverseSetter(element, null);
    super.didRemove(index, element);
  }
  didClear(oldData) {
    for (const element of oldData) {
      this.inverseSetter(element, null);
    }
    super.didClear(oldData);
  }
  didSet(index, newElement, oldElement) {
    this.inverseSetter(oldElement, null);
    this.inverseSetter(newElement, this.owner);
    super.didSet(index, newElement, oldElement);
  }
  /**
   * This list holds EClass.eStructuralFeatures, which every derived feature list
   * is assembled from, so each change has to invalidate those caches.
   */
  dispatchNotification(eventType, oldValue, newValue, position) {
    bumpMetamodelRevision();
    super.dispatchNotification(eventType, oldValue, newValue, position);
  }
};
var EObjectEList = class extends BasicEList {
  constructor(owner, feature) {
    super(owner, feature);
  }
  get(index) {
    if (index < 0 || index >= this.data.length) {
      throw new RangeError(`Index ${index} out of bounds for list of size ${this.data.length}`);
    }
    let element = this.data[index];
    if (element && isInternalEObject(element) && element.eIsProxy()) {
      if (this.owner && "eResolveProxy" in this.owner) {
        const resolved = this.owner.eResolveProxy(element);
        if (resolved !== element) {
          this.data[index] = resolved;
          element = resolved;
        }
      }
    }
    return element;
  }
  [Symbol.iterator]() {
    const self = this;
    let index = 0;
    return {
      next() {
        if (index >= self.data.length) {
          return { done: true, value: void 0 };
        }
        const value = self.get(index++);
        return { done: false, value };
      }
    };
  }
};
function isEList(obj) {
  return obj && typeof obj.add === "function" && typeof obj.size === "function" && typeof obj.get === "function";
}
function replaceListContents(list2, value) {
  let items;
  if (Array.isArray(value)) {
    items = value;
  } else if (isEList(value)) {
    items = value.toArray();
  } else if (value !== null && typeof value === "object" && typeof value[Symbol.iterator] === "function") {
    items = [...value];
  } else {
    return false;
  }
  const snapshot = [...items];
  list2.clear();
  list2.addAll(snapshot);
  return true;
}
var UnmodifiableEList = class extends BasicEList {
  /**
   * @param data the computed contents; used as backing store, not copied
   * @param accessorName name of the accessor, used in the error message
   */
  constructor(data, accessorName) {
    super(null, null);
    this.data = data;
    this.accessorName = accessorName;
  }
  /**
   * Raises the error every mutating method funnels through.
   */
  refuse(operation) {
    throw new Error(`Cannot call ${operation}() on the result of ${this.accessorName}: it is a derived list and cannot be modified. Modify the owning list instead (e.g. getEStructuralFeatures()).`);
  }
  set(_index, _element) {
    this.refuse("set");
  }
  add(_element) {
    this.refuse("add");
  }
  addAt(_index, _element) {
    this.refuse("addAt");
  }
  addAll(_elements) {
    this.refuse("addAll");
  }
  addAllAt(_index, _elements) {
    this.refuse("addAllAt");
  }
  remove(_element) {
    this.refuse("remove");
  }
  removeAt(_index) {
    this.refuse("removeAt");
  }
  clear() {
    this.refuse("clear");
  }
  move(_toIndex, _fromIndex) {
    this.refuse("move");
  }
  push(..._items) {
    this.refuse("push");
  }
  pop() {
    this.refuse("pop");
  }
  shift() {
    this.refuse("shift");
  }
  unshift(..._items) {
    this.refuse("unshift");
  }
  splice(_start, _deleteCount, ..._items) {
    this.refuse("splice");
  }
  sort(_compareFn) {
    this.refuse("sort");
  }
  reverse() {
    this.refuse("reverse");
  }
};
function createUnmodifiableEList(data, accessorName) {
  return createIndexedProxy(new UnmodifiableEList(data, accessorName));
}
var metamodelRevision = 0;
function bumpMetamodelRevision() {
  metamodelRevision++;
}
function currentMetamodelRevision() {
  return metamodelRevision;
}
function cachedDerivedList(cache, accessorName, compute) {
  const revision = currentMetamodelRevision();
  if (cache.value !== null && cache.value.revision === revision) {
    return cache.value.list;
  }
  const list2 = createUnmodifiableEList(compute(), accessorName);
  cache.value = { revision, list: list2 };
  return list2;
}
var MetamodelEList = class extends BasicEList {
  constructor(owner, featureResolver) {
    super(owner, null);
    this.featureResolver = featureResolver ?? null;
  }
  getFeature() {
    if (this.feature === null && this.featureResolver !== null) {
      this.feature = this.featureResolver();
    }
    return this.feature;
  }
  dispatchNotification(eventType, oldValue, newValue, position) {
    bumpMetamodelRevision();
    super.dispatchNotification(eventType, oldValue, newValue, position);
  }
};
function createMetamodelEList(owner, featureResolver) {
  return createIndexedProxy(new MetamodelEList(owner, featureResolver));
}
var MetamodelResolvingEList = class extends EObjectEList {
  constructor(owner, featureResolver) {
    super(owner, null);
    this.featureResolver = featureResolver ?? null;
  }
  getFeature() {
    if (this.feature === null && this.featureResolver !== null) {
      this.feature = this.featureResolver();
    }
    return this.feature;
  }
  /** Every derived list is assembled from this one, so changes invalidate them. */
  dispatchNotification(eventType, oldValue, newValue, position) {
    bumpMetamodelRevision();
    super.dispatchNotification(eventType, oldValue, newValue, position);
  }
};
function createMetamodelResolvingEList(owner, featureResolver) {
  return createIndexedProxy(new MetamodelResolvingEList(owner, featureResolver));
}
function createMetamodelContainmentEList(owner, featureResolver, inverseSetter) {
  return createIndexedProxy(new EObjectContainmentWithInverseEListLazy(owner, featureResolver ?? (() => null), inverseSetter ?? (() => {
  })));
}
function createIndexedProxy(list2) {
  if (list2[IS_INDEXED]) {
    return list2;
  }
  return new Proxy(list2, INDEX_ACCESS_HANDLER);
}
function createContainmentEList(owner, feature) {
  return createIndexedProxy(new EObjectContainmentEList(owner, feature));
}
function createEObjectEList(owner, feature) {
  return createIndexedProxy(new EObjectEList(owner, feature));
}
function createBasicEList(owner, feature) {
  return createIndexedProxy(new BasicEList(owner, feature));
}
var ResourceContentsEList = class extends BasicEList {
  constructor(resource) {
    super(null, null);
    this.resource = resource;
  }
  didAdd(index, element) {
    this.setResource(element);
    this.dispatchResourceNotification(NotificationType.ADD, null, element, index);
  }
  didAddMany(index, elements) {
    for (const element of elements) {
      this.setResource(element);
    }
    this.dispatchResourceNotification(NotificationType.ADD_MANY, null, elements, index);
  }
  didRemove(index, element) {
    this.unsetResource(element);
    this.dispatchResourceNotification(NotificationType.REMOVE, element, null, index);
  }
  didClear(oldData) {
    for (const element of oldData) {
      this.unsetResource(element);
    }
    if (oldData.length === 1) {
      this.dispatchResourceNotification(NotificationType.REMOVE, oldData[0], null, 0);
    } else if (oldData.length > 1) {
      this.dispatchResourceNotification(NotificationType.REMOVE_MANY, oldData, null, NO_INDEX);
    }
  }
  didSet(index, newElement, oldElement) {
    this.unsetResource(oldElement);
    this.setResource(newElement);
    this.dispatchResourceNotification(NotificationType.SET, oldElement, newElement, index);
  }
  setResource(element) {
    if (element && "eSetResource" in element) {
      element.eSetResource(this.resource);
    }
  }
  unsetResource(element) {
    if (element && "eSetResource" in element) {
      element.eSetResource(null);
    }
  }
  /**
   * Dispatch notification to the Resource (which is a Notifier).
   * Uses a synthetic 'contents' feature for the notification.
   */
  dispatchResourceNotification(eventType, oldValue, newValue, position) {
    if (!this.resource)
      return;
    if ("eDeliver" in this.resource && !this.resource.eDeliver()) {
      return;
    }
    if ("eAdapters" in this.resource) {
      const adapters = this.resource.eAdapters();
      if (!adapters || adapters.length === 0) {
        return;
      }
    } else {
      return;
    }
    const contentsFeature = { getName: () => "contents" };
    const notification = new NotificationImpl(this.resource, eventType, contentsFeature, oldValue, newValue, position);
    if ("eNotify" in this.resource) {
      this.resource.eNotify(notification);
    }
  }
};
function createResourceContentsEList(resource) {
  return createIndexedProxy(new ResourceContentsEList(resource));
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/EPackage.js
var EPackageRegistry;
(function(EPackageRegistry2) {
  EPackageRegistry2.INSTANCE = createGlobalRegistry();
})(EPackageRegistry || (EPackageRegistry = {}));
function registerSubpackages(map, pkg) {
  for (const subPkg of pkg.getESubpackages()) {
    const subNsURI = subPkg.getNsURI();
    if (subNsURI) {
      map.set(subNsURI, subPkg);
    }
    registerSubpackages(map, subPkg);
  }
}
function requireNsURI(ePackage) {
  const nsURI = ePackage.getNsURI();
  if (!nsURI) {
    throw new Error(`Cannot register package '${ePackage.getName() ?? "<unnamed>"}': it has no nsURI.`);
  }
  return nsURI;
}
function createGlobalRegistry() {
  const map = /* @__PURE__ */ new Map();
  return {
    getEPackage(nsURI) {
      const value = map.get(nsURI);
      if (!value)
        return null;
      if ("getEPackage" in value) {
        return value.getEPackage();
      }
      return value;
    },
    getEFactory(nsURI) {
      const value = map.get(nsURI);
      if (!value)
        return null;
      if ("getEFactory" in value) {
        return value.getEFactory();
      }
      return value.getEFactoryInstance();
    },
    get(nsURI) {
      return map.get(nsURI) || null;
    },
    set(nsURI, value) {
      map.set(nsURI, value);
      if (!("getEPackage" in value)) {
        registerSubpackages(map, value);
      }
    },
    registerPackage(ePackage) {
      this.set(requireNsURI(ePackage), ePackage);
    },
    delete(nsURI) {
      return map.delete(nsURI);
    },
    has(nsURI) {
      return map.has(nsURI);
    },
    keys() {
      return map.keys();
    },
    values() {
      return map.values();
    }
  };
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/URI.js
var URI = class _URI {
  constructor(_scheme, _authority, _path, _query, _fragment) {
    this._scheme = _scheme;
    this._authority = _authority;
    this._path = _path;
    this._query = _query;
    this._fragment = _fragment;
  }
  /**
   * Creates a URI from a string.
   */
  static createURI(uriString) {
    if (!uriString) {
      return new _URI(null, null, "", null, null);
    }
    let scheme = null;
    let authority = null;
    let path = null;
    let query = null;
    let fragment = null;
    let i = 0;
    const len = uriString.length;
    const hashIndex = uriString.indexOf("#");
    if (hashIndex >= 0) {
      fragment = uriString.substring(hashIndex + 1);
      uriString = uriString.substring(0, hashIndex);
    }
    const questionIndex = uriString.indexOf("?");
    if (questionIndex >= 0) {
      query = uriString.substring(questionIndex + 1);
      uriString = uriString.substring(0, questionIndex);
    }
    const colonIndex = uriString.indexOf(":");
    if (colonIndex > 0) {
      let isScheme = true;
      for (let j = 0; j < colonIndex; j++) {
        const c = uriString.charAt(j);
        if (c === "/") {
          isScheme = false;
          break;
        }
      }
      if (isScheme) {
        scheme = uriString.substring(0, colonIndex);
        i = colonIndex + 1;
      }
    }
    if (uriString.startsWith("//", i)) {
      const authorityStart = i + 2;
      let authorityEnd = authorityStart;
      while (authorityEnd < uriString.length && uriString.charAt(authorityEnd) !== "/") {
        authorityEnd++;
      }
      authority = uriString.substring(authorityStart, authorityEnd);
      i = authorityEnd;
    }
    if (i < uriString.length) {
      path = uriString.substring(i);
    } else if (authority !== null) {
      path = "";
    }
    return new _URI(scheme, authority, path, query, fragment);
  }
  /**
   * Creates a file URI.
   */
  static createFileURI(path) {
    return new _URI("file", null, path, null, null);
  }
  /**
   * Creates a platform resource URI.
   */
  static createPlatformResourceURI(path, encode = true) {
    return new _URI("platform", null, "/resource" + path, null, null);
  }
  /**
   * Returns the scheme, or null.
   */
  scheme() {
    return this._scheme;
  }
  /**
   * Returns the authority, or null.
   */
  authority() {
    return this._authority;
  }
  /**
   * Returns the path, or null.
   */
  path() {
    return this._path;
  }
  /**
   * Returns the query, or null.
   */
  query() {
    return this._query;
  }
  /**
   * Returns the fragment, or null.
   */
  fragment() {
    return this._fragment;
  }
  /**
   * Returns the host part of the authority, or null.
   */
  host() {
    if (!this._authority)
      return null;
    let auth = this._authority;
    const atIndex = auth.indexOf("@");
    if (atIndex >= 0) {
      auth = auth.substring(atIndex + 1);
    }
    const colonIndex = auth.lastIndexOf(":");
    if (colonIndex >= 0) {
      auth = auth.substring(0, colonIndex);
    }
    return auth;
  }
  /**
   * Returns the port part of the authority, or null.
   */
  port() {
    if (!this._authority)
      return null;
    let auth = this._authority;
    const atIndex = auth.indexOf("@");
    if (atIndex >= 0) {
      auth = auth.substring(atIndex + 1);
    }
    const colonIndex = auth.lastIndexOf(":");
    if (colonIndex >= 0) {
      return auth.substring(colonIndex + 1);
    }
    return null;
  }
  /**
   * Returns the userinfo part of the authority, or null.
   */
  userInfo() {
    if (!this._authority)
      return null;
    const atIndex = this._authority.indexOf("@");
    if (atIndex >= 0) {
      return this._authority.substring(0, atIndex);
    }
    return null;
  }
  /**
   * Returns the file extension, or null.
   */
  fileExtension() {
    if (!this._path)
      return null;
    const lastDot = this._path.lastIndexOf(".");
    const lastSlash = this._path.lastIndexOf("/");
    if (lastDot > lastSlash && lastDot > 0) {
      return this._path.substring(lastDot + 1);
    }
    return null;
  }
  /**
   * Returns a new URI with the given fragment.
   */
  appendFragment(fragment) {
    return new _URI(this._scheme, this._authority, this._path, this._query, fragment);
  }
  /**
   * Returns a new URI with the given path segment appended.
   */
  appendSegment(segment) {
    let newPath = this._path || "";
    if (!newPath && this._authority) {
      newPath = "/";
    }
    if (newPath && !newPath.endsWith("/")) {
      newPath += "/";
    }
    newPath += segment;
    return new _URI(this._scheme, this._authority, newPath, this._query, this._fragment);
  }
  /**
   * Returns a new URI with the specified number of segments trimmed from the end.
   */
  trimSegments(count) {
    if (!this._path || count <= 0)
      return this;
    const segments = this._path.split("/").filter((s) => s.length > 0);
    const newSegments = segments.slice(0, Math.max(0, segments.length - count));
    let newPath = this._path.startsWith("/") ? "/" : "";
    newPath += newSegments.join("/");
    if (this._path.endsWith("/") && newPath.length > 0) {
      newPath += "/";
    }
    return new _URI(this._scheme, this._authority, newPath, this._query, this._fragment);
  }
  /**
   * Returns a new URI with the query removed.
   */
  trimQuery() {
    return new _URI(this._scheme, this._authority, this._path, null, this._fragment);
  }
  /**
   * Returns a new URI with the fragment removed.
   */
  trimFragment() {
    return new _URI(this._scheme, this._authority, this._path, this._query, null);
  }
  /**
   * Resolves this URI against a base URI (RFC 3986 with EMF modifications).
   */
  resolve(base) {
    if (this._scheme !== null) {
      return this;
    }
    let scheme = base._scheme;
    let authority = this._authority;
    let path = this._path;
    let query = this._query;
    if (authority !== null) {
      path = this.removeDotSegments(path || "");
    } else {
      authority = base._authority;
      if (!path || path === "") {
        if (this._query !== null) {
          path = base._path;
          if (path) {
            const lastSlash = path.lastIndexOf("/");
            if (lastSlash >= 0) {
              path = path.substring(0, lastSlash + 1);
            }
          }
        } else {
          path = base._path;
        }
        query = this._query !== null ? this._query : base._query;
      } else {
        if (path.startsWith("/")) {
        } else {
          path = this.mergePaths(base._path, path);
          path = this.removeDotSegments(path);
        }
      }
    }
    return new _URI(scheme, authority, path, query, this._fragment);
  }
  /**
   * Deresolves this URI against a base URI.
   */
  deresolve(base) {
    if (this._scheme !== base._scheme) {
      return this;
    }
    if (this._authority === null !== (base._authority === null)) {
      return this;
    }
    if (this._authority !== null && base._authority !== null && this._authority !== base._authority) {
      return new _URI(null, this._authority, this._path, this._query, this._fragment);
    }
    const thisPath = this._path || "";
    const basePath = base._path || "";
    if (thisPath === basePath) {
      if (this._query === base._query) {
        return new _URI(null, null, null, null, this._fragment);
      }
      return new _URI(null, null, "", this._query, this._fragment);
    }
    const thisSegments = thisPath.split("/");
    const baseSegments = basePath.split("/");
    let commonLength = 0;
    const minLength = Math.min(thisSegments.length, baseSegments.length);
    for (let i = 0; i < minLength - 1; i++) {
      if (thisSegments[i] === baseSegments[i]) {
        commonLength++;
      } else {
        break;
      }
    }
    const upCount = baseSegments.length - commonLength - 1;
    const containsDots = thisPath.includes("/./") || thisPath.includes("/../") || thisPath.endsWith("/.") || thisPath.endsWith("/..");
    if (thisPath.startsWith("/") && (upCount >= 3 || containsDots && upCount > 0)) {
      return new _URI(null, null, thisPath, this._query, this._fragment);
    }
    const relativeSegments = [];
    for (let i = 0; i < upCount; i++) {
      relativeSegments.push("..");
    }
    for (let i = commonLength; i < thisSegments.length; i++) {
      relativeSegments.push(thisSegments[i]);
    }
    let relativePath = relativeSegments.join("/");
    if (relativePath === "" && thisPath.endsWith("/")) {
      relativePath = "./";
    }
    return new _URI(null, null, relativePath, this._query, this._fragment);
  }
  /**
   * Merges a relative path with a base path.
   */
  mergePaths(basePath, relativePath) {
    if (!basePath) {
      return "/" + relativePath;
    }
    const lastSlash = basePath.lastIndexOf("/");
    if (lastSlash >= 0) {
      return basePath.substring(0, lastSlash + 1) + relativePath;
    }
    return relativePath;
  }
  /**
   * Removes dot segments from a path (RFC 3986).
   */
  removeDotSegments(path) {
    const output = [];
    const segments = path.split("/");
    const hasTrailingDot = segments.length > 0 && (segments[segments.length - 1] === "." || segments[segments.length - 1] === "..");
    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      if (segment === "..") {
        if (output.length > 0 && output[output.length - 1] !== "") {
          output.pop();
        }
      } else if (segment !== "." && !(segment === "" && i > 0 && i < segments.length - 1)) {
        output.push(segment);
      }
    }
    if (hasTrailingDot && output.length > 0) {
      output.push("");
    }
    return output.join("/");
  }
  /**
   * Returns the string representation.
   */
  toString() {
    let result = "";
    if (this._scheme)
      result += this._scheme + ":";
    if (this._authority)
      result += "//" + this._authority;
    if (this._path)
      result += this._path;
    if (this._query)
      result += "?" + this._query;
    if (this._fragment)
      result += "#" + this._fragment;
    return result;
  }
  /**
   * Returns whether this URI is hierarchical.
   */
  isHierarchical() {
    return this._authority !== null || this._path !== null && this._path.startsWith("/");
  }
  /**
   * Returns whether this URI is a file URI.
   */
  isFile() {
    return this._scheme === "file";
  }
  /**
   * Returns whether this URI is a platform resource URI.
   */
  isPlatformResource() {
    return this._scheme === "platform" && this._path !== null && this._path.startsWith("/resource");
  }
  /**
   * Returns whether this URI is a platform plugin URI.
   */
  isPlatformPlugin() {
    return this._scheme === "platform" && this._path !== null && this._path.startsWith("/plugin");
  }
  /**
   * Returns whether this URI is an archive URI.
   */
  isArchive() {
    return this._scheme === "archive" || this._scheme === "jar" || this._scheme === "zip";
  }
  /**
   * Returns whether this URI is relative (no scheme).
   */
  isRelative() {
    return this._scheme === null;
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/notify/Adapter.js
function isAdapterInternal(adapter) {
  return "unsetTarget" in adapter && typeof adapter.unsetTarget === "function";
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEObject.js
var BasicEObject = class {
  constructor() {
    this._eResource = null;
    this._eContainer = null;
    this._eContainerFeature = null;
    this._eProxyURI = null;
    this._eAdapters = [];
    this._eDeliver = true;
    this.eSettings = /* @__PURE__ */ new Map();
  }
  /**
   * Returns the containing resource
   */
  eResource() {
    return this._eContainer ? this._eContainer.eResource() : this._eResource;
  }
  /**
   * Sets the resource (internal use)
   */
  eSetResource(resource) {
    this._eResource = resource;
  }
  /**
   * Returns the containing object
   */
  eContainer() {
    return this._eContainer;
  }
  /**
   * Sets the container (internal use)
   */
  eSetContainer(container, feature) {
    this._eContainer = container;
    this._eContainerFeature = feature;
  }
  /**
   * Returns the containing feature
   */
  eContainingFeature() {
    return this._eContainerFeature;
  }
  /**
   * Returns the containment feature
   */
  eContainmentFeature() {
    return this._eContainerFeature;
  }
  /**
   * Returns all direct contents
   */
  eContents() {
    const contents = [];
    const eClass = this.eClass();
    const features = eClass.getEAllContainments();
    for (const feature of features) {
      const value = this.eGet(feature);
      if (value) {
        if (Array.isArray(value) || isEList(value)) {
          for (const item of value) {
            contents.push(item);
          }
        } else {
          contents.push(value);
        }
      }
    }
    return contents;
  }
  /**
   * Returns an iterator over all contents
   */
  eAllContents() {
    const contents = this.eContents();
    const allContents = [...contents];
    for (const content of contents) {
      const iterator = content.eAllContents();
      let result = iterator.next();
      while (!result.done) {
        allContents.push(result.value);
        result = iterator.next();
      }
    }
    return allContents[Symbol.iterator]();
  }
  /**
   * Returns whether this object is a proxy
   */
  eIsProxy() {
    return this._eProxyURI !== null;
  }
  /**
   * Returns the proxy URI if this object is a proxy
   */
  eProxyURI() {
    return this._eProxyURI;
  }
  /**
   * Sets the proxy URI
   */
  eSetProxyURI(uri) {
    this._eProxyURI = uri;
  }
  /**
   * Resolves a proxy to the actual object
   */
  eResolveProxy(proxy) {
    const proxyURI = proxy.eProxyURI();
    if (!proxyURI) {
      return proxy;
    }
    const resource = this.eResource();
    if (!resource) {
      return proxy;
    }
    const resourceSet = resource.getResourceSet();
    if (!resourceSet) {
      return proxy;
    }
    const uriStr = proxyURI.toString();
    const hashIndex = uriStr.indexOf("#");
    if (hashIndex > 0) {
      const resourceURIStr = uriStr.substring(0, hashIndex);
      const fragment = uriStr.substring(hashIndex + 1);
      let resourceURI;
      const currentURI = resource.getURI();
      if (currentURI && !resourceURIStr.includes("://")) {
        resourceURI = currentURI.resolve(URI.createURI(resourceURIStr));
      } else {
        resourceURI = URI.createURI(resourceURIStr);
      }
      const targetResource = resourceSet.getResource(resourceURI, true);
      if (targetResource) {
        const resolved2 = targetResource.getEObject(fragment);
        if (resolved2) {
          return resolved2;
        }
      }
      const packageRegistry = resourceSet.getPackageRegistry();
      const resolved = this.resolveFragmentViaPackageRegistry(packageRegistry, resourceURIStr, fragment, resourceSet);
      if (resolved) {
        return resolved;
      }
    } else if (hashIndex === 0) {
      const fragment = uriStr.substring(1);
      const resolved = resource.getEObject(fragment);
      if (resolved) {
        return resolved;
      }
    } else {
      const resolved = resource.getEObject(uriStr);
      if (resolved) {
        return resolved;
      }
    }
    return proxy;
  }
  /**
   * Resolve a fragment via the package registry.
   * When a proxy like foaf.ecore#//Agent can't be resolved through the resource
   * (e.g., because the resource is empty after package registration), try to
   * find the correct package in the registry.
   */
  resolveFragmentViaPackageRegistry(packageRegistry, resourceURIStr, fragment, resourceSet) {
    const directPkg = packageRegistry.getEPackage(resourceURIStr);
    if (directPkg) {
      const resolved = this.resolveFragmentInPackage(directPkg, fragment);
      if (resolved)
        return resolved;
    }
    let baseName = resourceURIStr;
    const lastSlash = baseName.lastIndexOf("/");
    if (lastSlash >= 0)
      baseName = baseName.substring(lastSlash + 1);
    const dotIndex = baseName.indexOf(".");
    if (dotIndex > 0)
      baseName = baseName.substring(0, dotIndex);
    if (baseName) {
      for (const nsKey of packageRegistry.keys()) {
        const pkg = packageRegistry.getEPackage(nsKey);
        if (pkg && pkg.getName() === baseName) {
          const resolved = this.resolveFragmentInPackage(pkg, fragment);
          if (resolved)
            return resolved;
        }
      }
    }
    return null;
  }
  /**
   * Resolve a fragment path (e.g., //Agent or //sub/Agent) within an EPackage.
   */
  resolveFragmentInPackage(pkg, fragment) {
    let path = fragment;
    while (path.startsWith("/"))
      path = path.substring(1);
    if (!path)
      return null;
    const segments = path.split("/");
    let currentPkg = pkg;
    for (let i = 0; i < segments.length - 1; i++) {
      const subPackages = currentPkg.getESubpackages();
      let found = null;
      for (let j = 0; j < subPackages.length; j++) {
        if (subPackages.get(j).getName() === segments[i]) {
          found = subPackages.get(j);
          break;
        }
      }
      if (!found)
        return null;
      currentPkg = found;
    }
    const classifierName = segments[segments.length - 1];
    const classifier = currentPkg.getEClassifier(classifierName);
    return classifier ?? null;
  }
  /**
   * Returns the internal resource (bypassing container navigation)
   */
  eInternalResource() {
    return this._eResource;
  }
  /**
   * Returns the internal container
   */
  eInternalContainer() {
    return this._eContainer;
  }
  /**
   * Sets the container without notification
   */
  eBasicSetContainer(container, containerFeatureID) {
    this._eContainer = container;
  }
  // ===== Notifier interface implementation =====
  /**
   * Returns list of the adapters associated with this notifier.
   */
  eAdapters() {
    return this._eAdapters;
  }
  /**
   * Returns whether this notifier will deliver notifications to the adapters.
   */
  eDeliver() {
    return this._eDeliver;
  }
  /**
   * Sets whether this notifier will deliver notifications to the adapters.
   */
  eSetDeliver(deliver) {
    this._eDeliver = deliver;
  }
  /**
   * Notifies a change to a feature of this notifier as described by the notification.
   */
  eNotify(notification) {
    if (this._eDeliver && this._eAdapters.length > 0) {
      for (const adapter of this._eAdapters) {
        adapter.notifyChanged(notification);
      }
    }
  }
  /**
   * Adds an adapter to this notifier.
   */
  eAdapterAdd(adapter) {
    this._eAdapters.push(adapter);
    adapter.setTarget(this);
  }
  /**
   * Removes an adapter from this notifier.
   */
  eAdapterRemove(adapter) {
    const index = this._eAdapters.indexOf(adapter);
    if (index !== -1) {
      if (this._eDeliver) {
        const notification = new NotificationImpl(this, NotificationType.REMOVING_ADAPTER, null, adapter, null);
        adapter.notifyChanged(notification);
      }
      this._eAdapters.splice(index, 1);
      if (isAdapterInternal(adapter)) {
        adapter.unsetTarget(this);
      } else {
        adapter.setTarget(null);
      }
      return true;
    }
    return false;
  }
  // ===== End Notifier interface =====
  /**
   * Returns all cross references
   */
  eCrossReferences() {
    const refs = [];
    const eClass = this.eClass();
    const references = eClass.getEAllReferences();
    for (const ref of references) {
      if (!ref.isContainment()) {
        const value = this.eGet(ref);
        if (value) {
          if (Array.isArray(value) || isEList(value)) {
            for (const item of value) {
              refs.push(item);
            }
          } else {
            refs.push(value);
          }
        }
      }
    }
    return refs;
  }
  /**
   * Reflective get (default implementation)
   */
  eGet(feature) {
    const featureName = feature.getName() || "";
    return this.eSettings.get(featureName);
  }
  /**
   * Reflective set (default implementation)
   */
  eSet(feature, newValue) {
    const featureName = feature.getName() || "";
    const oldValue = this.eSettings.get(featureName);
    this.eSettings.set(featureName, newValue);
    if (feature instanceof Object && "isContainment" in feature) {
      const ref = feature;
      if (ref.isContainment()) {
        if (oldValue && typeof oldValue === "object" && "eSetContainer" in oldValue) {
          oldValue.eSetContainer(null, null);
        }
        if (newValue && typeof newValue === "object" && "eSetContainer" in newValue) {
          if (Array.isArray(newValue)) {
            for (const obj of newValue) {
              if (obj && "eSetContainer" in obj) {
                obj.eSetContainer(this, ref);
              }
            }
          } else {
            newValue.eSetContainer(this, ref);
          }
        }
      }
    }
    if (this._eDeliver && this._eAdapters.length > 0) {
      const notification = new NotificationImpl(this, NotificationType.SET, feature, oldValue, newValue);
      this.eNotify(notification);
    }
  }
  /**
   * Reflective isSet
   */
  eIsSet(feature) {
    const featureName = feature.getName() || "";
    return this.eSettings.has(featureName);
  }
  /**
   * Reflective unset
   */
  eUnset(feature) {
    const featureName = feature.getName() || "";
    const oldValue = this.eSettings.get(featureName);
    this.eSettings.delete(featureName);
    if (feature instanceof Object && "isContainment" in feature) {
      const ref = feature;
      if (ref.isContainment() && oldValue) {
        if (Array.isArray(oldValue)) {
          for (const obj of oldValue) {
            if (obj && "eSetContainer" in obj) {
              obj.eSetContainer(null, null);
            }
          }
        } else if (typeof oldValue === "object" && "eSetContainer" in oldValue) {
          oldValue.eSetContainer(null, null);
        }
      }
    }
    if (this._eDeliver && this._eAdapters.length > 0) {
      const notification = new NotificationImpl(this, NotificationType.UNSET, feature, oldValue, feature.getDefaultValue());
      this.eNotify(notification);
    }
  }
  /**
   * Invoke operation
   */
  eInvoke(operation, arguments_) {
    throw new Error(`Operation ${operation.getName()} not implemented`);
  }
  /**
   * Get direct class (for generated code)
   */
  eStaticClass() {
    return this.eClass();
  }
  /**
   * Get feature by ID
   */
  eFeature(featureID) {
    const eClass = this.eClass();
    return eClass.getEStructuralFeature(featureID);
  }
  /**
   * String representation
   */
  toString() {
    const eClass = this.eClass();
    const className = eClass?.getName() || "UnknownClass";
    return `${className}@${this.hashCode()}`;
  }
  /**
   * Simple hash code
   */
  hashCode() {
    return Math.random().toString(36).substring(7);
  }
};
var DynamicEObject = class extends BasicEObject {
  constructor(_eClass) {
    super();
    this._eClass = _eClass;
  }
  eClass() {
    return this._eClass;
  }
  /**
   * Override eGet to handle dynamic features and proxy resolution.
   * Returns EList for multi-valued features.
   */
  eGet(feature) {
    const featureName = feature.getName() || "";
    if (this.eSettings.has(featureName)) {
      let value = this.eSettings.get(featureName);
      if (!feature.isMany() && value && isInternalEObject(value) && value.eIsProxy()) {
        const resolved = this.eResolveProxy(value);
        if (resolved !== value) {
          this.eSettings.set(featureName, resolved);
          return resolved;
        }
      }
      return value;
    }
    if (feature.isMany()) {
      let list2;
      if ("isContainment" in feature) {
        const ref = feature;
        if (ref.isContainment()) {
          list2 = createContainmentEList(this, ref);
        } else {
          list2 = createEObjectEList(this, ref);
        }
      } else {
        list2 = createBasicEList(this, feature);
      }
      this.eSettings.set(featureName, list2);
      return list2;
    }
    const defaultValue = feature.getDefaultValue();
    return defaultValue !== void 0 ? defaultValue : null;
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/EMap.js
var EMapContainmentEList = class extends EObjectContainmentEList {
  constructor(owner, feature, eMap) {
    super(owner, feature);
    this.eMap = eMap;
  }
  didAdd(index, element) {
    super.didAdd(index, element);
    this.eMap.entryAdded(element);
  }
  didAddMany(index, elements) {
    super.didAddMany(index, elements);
    for (const element of elements) {
      this.eMap.entryAdded(element);
    }
  }
  didRemove(index, element) {
    super.didRemove(index, element);
    this.eMap.entryRemoved(element);
  }
  didClear(oldData) {
    super.didClear(oldData);
    this.eMap.entriesCleared();
  }
  didSet(index, newElement, oldElement) {
    super.didSet(index, newElement, oldElement);
    this.eMap.entryRemoved(oldElement);
    this.eMap.entryAdded(newElement);
  }
};
var BasicEMap = class {
  constructor(owner, feature, entryEClass) {
    this.mapIndex = null;
    this._owner = owner;
    this.entryEClass = entryEClass;
    this.delegateList = new EMapContainmentEList(owner, feature, this);
    const keyF = entryEClass.getEStructuralFeature("key");
    const valueF = entryEClass.getEStructuralFeature("value");
    if (!keyF || !valueF) {
      throw new Error(`Entry EClass '${entryEClass.getName()}' must have 'key' and 'value' features`);
    }
    this.keyFeature = keyF;
    this.valueFeature = valueF;
    return createIndexedProxy(this);
  }
  /**
   * Rebuild map index from the delegate list contents.
   * Entries may have been added before their key/value were set (e.g. by XMI loader),
   * so we rebuild on every map-method access.
   */
  ensureIndex() {
    if (this.mapIndex === null) {
      this.mapIndex = /* @__PURE__ */ new Map();
    }
    this.mapIndex.clear();
    for (let i = 0; i < this.delegateList.size(); i++) {
      const entry = this.delegateList.get(i);
      const key = entry.eGet(this.keyFeature);
      if (key != null) {
        this.mapIndex.set(key, entry);
      }
    }
    return this.mapIndex;
  }
  // ===== Map methods =====
  getByKey(key) {
    const index = this.ensureIndex();
    const entry = index.get(key);
    if (!entry)
      return void 0;
    return entry.eGet(this.valueFeature);
  }
  putByKey(key, value) {
    const index = this.ensureIndex();
    const existing = index.get(key);
    if (existing) {
      const oldValue = existing.eGet(this.valueFeature);
      existing.eSet(this.valueFeature, value);
      return oldValue;
    }
    const pkg = this.entryEClass.getEPackage();
    let entry;
    if (pkg && pkg.getEFactoryInstance()) {
      entry = pkg.getEFactoryInstance().create(this.entryEClass);
    } else {
      entry = new DynamicEObject(this.entryEClass);
    }
    entry.eSet(this.keyFeature, key);
    entry.eSet(this.valueFeature, value);
    this.delegateList.add(entry);
    return void 0;
  }
  removeByKey(key) {
    const index = this.ensureIndex();
    const entry = index.get(key);
    if (!entry)
      return void 0;
    const oldValue = entry.eGet(this.valueFeature);
    this.delegateList.remove(entry);
    return oldValue;
  }
  containsKey(key) {
    return this.ensureIndex().has(key);
  }
  containsValue(value) {
    for (const entry of this.ensureIndex().values()) {
      if (entry.eGet(this.valueFeature) === value) {
        return true;
      }
    }
    return false;
  }
  keys() {
    return Array.from(this.ensureIndex().keys());
  }
  mapValues() {
    const result = [];
    for (const entry of this.ensureIndex().values()) {
      result.push(entry.eGet(this.valueFeature));
    }
    return result;
  }
  toMap() {
    const result = /* @__PURE__ */ new Map();
    for (const [key, entry] of this.ensureIndex()) {
      result.set(key, entry.eGet(this.valueFeature));
    }
    return result;
  }
  // ===== Index management callbacks (called by EMapContainmentEList) =====
  entryAdded(entry) {
    this.mapIndex = null;
  }
  entryRemoved(entry) {
    this.mapIndex = null;
  }
  entriesCleared() {
    this.mapIndex = null;
  }
  // ===== EList delegation =====
  size() {
    return this.delegateList.size();
  }
  get length() {
    return this.delegateList.length;
  }
  isEmpty() {
    return this.delegateList.isEmpty();
  }
  contains(element) {
    return this.delegateList.contains(element);
  }
  indexOf(element) {
    return this.delegateList.indexOf(element);
  }
  get(index) {
    return this.delegateList.get(index);
  }
  set(index, element) {
    return this.delegateList.set(index, element);
  }
  add(element) {
    return this.delegateList.add(element);
  }
  addAt(index, element) {
    this.delegateList.addAt(index, element);
  }
  addAll(elements) {
    return this.delegateList.addAll(elements);
  }
  addAllAt(index, elements) {
    return this.delegateList.addAllAt(index, elements);
  }
  remove(element) {
    return this.delegateList.remove(element);
  }
  removeAt(index) {
    return this.delegateList.removeAt(index);
  }
  clear() {
    this.delegateList.clear();
  }
  move(toIndex, fromIndex) {
    return this.delegateList.move(toIndex, fromIndex);
  }
  toArray() {
    return this.delegateList.toArray();
  }
  [Symbol.iterator]() {
    return this.delegateList[Symbol.iterator]();
  }
  push(...items) {
    return this.delegateList.push(...items);
  }
  filter(callback, thisArg) {
    return this.delegateList.filter(callback, thisArg);
  }
  map(callback, thisArg) {
    return this.delegateList.map(callback, thisArg);
  }
  forEach(callback, thisArg) {
    this.delegateList.forEach(callback, thisArg);
  }
  find(callback, thisArg) {
    return this.delegateList.find(callback, thisArg);
  }
  findIndex(callback, thisArg) {
    return this.delegateList.findIndex(callback, thisArg);
  }
  some(callback, thisArg) {
    return this.delegateList.some(callback, thisArg);
  }
  every(callback, thisArg) {
    return this.delegateList.every(callback, thisArg);
  }
  includes(element) {
    return this.delegateList.includes(element);
  }
  slice(start, end) {
    return this.delegateList.slice(start, end);
  }
  concat(...items) {
    return this.delegateList.concat(...items);
  }
  sort(compareFn) {
    this.delegateList.sort(compareFn);
    return this;
  }
  reverse() {
    this.delegateList.reverse();
    return this;
  }
  join(separator) {
    return this.delegateList.join(separator);
  }
  at(index) {
    return this.delegateList.at(index);
  }
  lastIndexOf(element) {
    return this.delegateList.lastIndexOf(element);
  }
  flatMap(callback, thisArg) {
    return this.delegateList.flatMap(callback, thisArg);
  }
  toJSON() {
    return this.delegateList.toJSON();
  }
};
function createEMap(owner, feature, entryEClass) {
  return new BasicEMap(owner, feature, entryEClass);
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/Resource.js
var Resource;
(function(Resource2) {
  Resource2.DEFAULT_EXTENSION = "*";
  Resource2.INSTANCE_FACTORY_REGISTRY = createGlobalFactoryRegistry();
})(Resource || (Resource = {}));
var DEFAULT_EXTENSION = "*";
function createGlobalFactoryRegistry() {
  const extensionMap3 = /* @__PURE__ */ new Map();
  const protocolMap = /* @__PURE__ */ new Map();
  const contentTypeMap = /* @__PURE__ */ new Map();
  return {
    getFactory(uri) {
      const protocol = uri.scheme();
      if (protocol && protocolMap.has(protocol)) {
        return protocolMap.get(protocol);
      }
      const extension = uri.fileExtension();
      if (extension && extensionMap3.has(extension)) {
        return extensionMap3.get(extension);
      }
      return extensionMap3.get(DEFAULT_EXTENSION) ?? null;
    },
    getExtensionToFactoryMap() {
      return extensionMap3;
    },
    getProtocolToFactoryMap() {
      return protocolMap;
    },
    getContentTypeToFactoryMap() {
      return contentTypeMap;
    }
  };
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicResource.js
function isEModelElement(obj) {
  return typeof obj?.getEAnnotations === "function";
}
function namedSegmentKey(obj) {
  const candidate = obj;
  if (typeof candidate?.getName === "function") {
    return candidate.getName() ?? "";
  }
  if (typeof candidate?.getSource === "function") {
    return candidate.getSource() ?? "";
  }
  return null;
}
var FRAGMENT_ESCAPES = /* @__PURE__ */ new Set([" ", '"', "#", "%", "&", "'", ",", "/", ":", "<", ">"]);
function encodeFragmentSegment(value) {
  let result = "";
  for (const character of value) {
    const code = character.codePointAt(0);
    result += code < 32 || FRAGMENT_ESCAPES.has(character) ? `%${code.toString(16).toUpperCase().padStart(2, "0")}` : character;
  }
  return result;
}
var BasicResource = class {
  constructor(uri) {
    this.resourceSet = null;
    this.idRelativeURIFragmentPaths = false;
    this.loaded = false;
    this.modified = false;
    this.errors = [];
    this.warnings = [];
    this._eAdapters = [];
    this._eDeliver = true;
    this.uri = uri || null;
    this.contents = createResourceContentsEList(this);
  }
  // ===== Notifier interface implementation =====
  /**
   * Returns the list of adapters associated with this resource.
   */
  eAdapters() {
    return this._eAdapters;
  }
  /**
   * Returns whether this resource will deliver notifications to adapters.
   */
  eDeliver() {
    return this._eDeliver;
  }
  /**
   * Sets whether this resource will deliver notifications to adapters.
   */
  eSetDeliver(deliver) {
    this._eDeliver = deliver;
  }
  /**
   * Notifies all adapters of a change.
   */
  eNotify(notification) {
    if (this._eDeliver && this._eAdapters.length > 0) {
      for (const adapter of this._eAdapters) {
        adapter.notifyChanged(notification);
      }
    }
  }
  getResourceSet() {
    return this.resourceSet;
  }
  setResourceSet(resourceSet) {
    this.resourceSet = resourceSet;
  }
  getURI() {
    return this.uri;
  }
  setURI(uri) {
    this.uri = uri;
  }
  getContents() {
    return this.contents;
  }
  getAllContents() {
    const allContents = [...this.contents];
    for (const root of this.contents) {
      const iterator = root.eAllContents();
      let result = iterator.next();
      while (!result.done) {
        allContents.push(result.value);
        result = iterator.next();
      }
    }
    return allContents[Symbol.iterator]();
  }
  getEObject(uriFragment) {
    if (uriFragment.startsWith("/")) {
      const allParts = uriFragment.split("/");
      const isDoubleSlash = allParts.length >= 2 && allParts[0] === "" && allParts[1] === "";
      const parts = allParts.filter((p) => p.length > 0);
      if (parts.length === 0) {
        return this.contents.size() > 0 ? this.contents.get(0) : null;
      }
      let current = null;
      let startIndex = 0;
      if (parts[0].startsWith("?")) {
        current = this.getEObjectByID(parts[0].substring(1));
        if (!current) {
          return null;
        }
        startIndex = 1;
      } else if (isDoubleSlash) {
        current = this.contents.size() > 0 ? this.contents.get(0) : null;
        if (!current) {
          return null;
        }
        if (parts[0].startsWith("@")) {
          current = this.eObjectForURIFragmentSegment(current, parts[0]);
        } else {
          current = this.findByNameInContents(current, parts[0]);
        }
        startIndex = 1;
        if (!current) {
          return null;
        }
      }
      for (let i = startIndex; i < parts.length; i++) {
        const part = parts[i];
        const index = parseInt(part, 10);
        if (current === null) {
          if (!isNaN(index)) {
            current = index < this.contents.size() ? this.contents.get(index) : null;
          } else {
            current = this.findByName(this.contents.toArray(), part);
            if (!current && this.contents.size() > 0) {
              current = this.findByNameInContents(this.contents.get(0), part);
            }
          }
        } else {
          if (!isNaN(index)) {
            const children = current.eContents();
            current = children[index] || null;
          } else {
            current = this.navigateByNameOrFeature(current, part);
          }
        }
        if (!current) {
          return null;
        }
      }
      return current;
    }
    return this.getEObjectByID(uriFragment);
  }
  /**
   * Find a named element in an object's eContents().
   * This is used for EMF-style fragment navigation like //SortOrder
   * which searches for named elements within a container (e.g., EPackage's eClassifiers).
   */
  findByNameInContents(container, name) {
    const contents = container.eContents();
    return this.findByName(contents, name);
  }
  /**
   * Find an object by name in a list of objects.
   * Looks for 'name' via:
   * 1. getName() method (for static typed objects)
   * 2. eGet(nameFeature) (for dynamic objects loaded from XMI)
   * 3. Direct name property
   */
  findByName(objects, name) {
    for (const obj of objects) {
      if ("getName" in obj && typeof obj.getName === "function") {
        if (obj.getName() === name) {
          return obj;
        }
      }
      try {
        const eClass = obj.eClass();
        if (eClass) {
          const nameFeature = eClass.getEStructuralFeature("name");
          if (nameFeature) {
            const nameValue = obj.eGet(nameFeature);
            if (nameValue === name) {
              return obj;
            }
          }
        }
      } catch {
      }
      if ("name" in obj && obj.name === name) {
        return obj;
      }
    }
    return null;
  }
  /**
   * Navigate from an object to a child by name or feature.
   */
  navigateByNameOrFeature(obj, nameOrFeature) {
    if (nameOrFeature.startsWith("@")) {
      return this.eObjectForURIFragmentSegment(obj, nameOrFeature);
    }
    const contents = obj.eContents();
    const byName = this.findByName(contents, nameOrFeature);
    if (byName) {
      return byName;
    }
    const eClass = obj.eClass();
    const feature = eClass.getEStructuralFeature(nameOrFeature);
    if (feature) {
      const value = obj.eGet(feature);
      if (value && typeof value === "object" && "eClass" in value) {
        return value;
      }
      if (Array.isArray(value) && value.length > 0) {
        return value[0];
      }
    }
    return null;
  }
  /**
   * Resolve a @feature.index URI fragment segment (Java EMF format).
   * Formats:
   * - @featureName.index → eGet(feature)[index] (multi-valued)
   * - @featureName → eGet(feature) (single-valued)
   */
  eObjectForURIFragmentSegment(obj, segment) {
    const body = segment.substring(1);
    const eClass = obj.eClass();
    const lastChar = body.charAt(body.length - 1);
    let featureName;
    let index = -1;
    if (lastChar >= "0" && lastChar <= "9") {
      const dotIndex = body.lastIndexOf(".");
      if (dotIndex > 0) {
        const possibleIndex = parseInt(body.substring(dotIndex + 1), 10);
        if (!isNaN(possibleIndex)) {
          featureName = body.substring(0, dotIndex);
          index = possibleIndex;
        } else {
          featureName = body;
        }
      } else {
        featureName = body;
      }
    } else {
      featureName = body;
    }
    const feature = eClass.getEStructuralFeature(featureName);
    if (!feature)
      return null;
    const value = obj.eGet(feature);
    if (value === null || value === void 0)
      return null;
    if (index >= 0) {
      if (Array.isArray(value)) {
        return value[index] ?? null;
      }
      if (typeof value === "object" && "get" in value && typeof value.get === "function") {
        return value.get(index) ?? null;
      }
      return null;
    }
    if (typeof value === "object" && "eClass" in value) {
      return value;
    }
    return null;
  }
  /**
   * Returns the path fragment identifying the object inside this resource.
   *
   * The format is the one EMF defines: the root index, then one segment per
   * containment step naming the feature - `@<feature>.<index>` for a
   * multi-valued containment and `@<feature>` for a single-valued one:
   *
   *     /1/@operations.0/@parameters.0
   *
   * A bare index path such as `/1/0` cannot be resolved by Java EMF, whose
   * eObjectForURIFragmentSegment() requires the `@` form, and it is ambiguous
   * anyway: the index would have to count across all containment children
   * rather than within one feature, so two features on the same class would
   * collide (#89).
   */
  getURIFragment(eObject) {
    const id = this.getIDForEObject(eObject);
    if (id !== null) {
      return id;
    }
    const segments = [];
    const idRelative = this.supportIDRelativeURIFragmentPaths();
    let anchor = null;
    let current = eObject;
    while (current) {
      const container = current.eContainer();
      if (!container) {
        segments.unshift(this.uriFragmentRootSegment(current));
        break;
      }
      segments.unshift(this.uriFragmentSegment(container, current));
      if (idRelative) {
        const containerID = this.getIDForEObject(container);
        if (containerID !== null) {
          anchor = containerID;
          break;
        }
      }
      current = container;
    }
    if (anchor !== null) {
      segments.unshift(`?${anchor}`);
    }
    return "/" + segments.join("/");
  }
  /**
   * The value of the object's ID attribute, or null where it has none or it is
   * unset. Mirrors EcoreUtil.getID(), which ResourceImpl consults through
   * getIDForEObject().
   */
  getIDForEObject(eObject) {
    const idAttribute = eObject.eClass?.()?.getEIDAttribute?.();
    if (!idAttribute) {
      return null;
    }
    if (typeof eObject.eIsSet === "function" && !eObject.eIsSet(idAttribute)) {
      return null;
    }
    const value = eObject.eGet(idAttribute);
    if (value === null || value === void 0 || value === "") {
      return null;
    }
    if (typeof value !== "string") {
      const eType = idAttribute.getEType();
      const factory3 = eType?.getEPackage?.()?.getEFactoryInstance?.();
      if (factory3 && eType) {
        try {
          const converted = factory3.convertToString(eType, value);
          return converted === "" ? null : converted;
        } catch {
        }
      }
    }
    return String(value);
  }
  /**
   * Whether a fragment path may be built relative to the nearest container
   * with an ID, giving `/?<id>/@feature.0` instead of a path from the root.
   *
   * Off by default, as in ResourceImpl. Such a path survives changes above
   * the anchor, where a root-relative one does not.
   */
  supportIDRelativeURIFragmentPaths() {
    return this.idRelativeURIFragmentPaths;
  }
  /**
   * Turns ID-relative fragment paths on or off for this resource.
   */
  setSupportIDRelativeURIFragmentPaths(value) {
    this.idRelativeURIFragmentPaths = value;
  }
  /**
   * The segment addressing a root object.
   *
   * Empty where the resource holds a single root, which is why EMF writes
   * `//@exceptions.0` rather than `/0/@exceptions.0` - the form its own files
   * carry. ResourceImpl.getURIFragmentRootSegment() does the same.
   */
  uriFragmentRootSegment(eObject) {
    if (this.contents.size() === 1) {
      return "";
    }
    const index = this.contents.indexOf(eObject);
    return index >= 0 ? String(index) : "";
  }
  /**
   * Builds one `@feature`/`@feature.index` segment for a child of the container.
   *
   * Falls back to the position among all containment children when the feature
   * cannot be determined, which keeps a fragment for objects whose container
   * was set without one - unresolvable by EMF, but no worse than before.
   */
  uriFragmentSegment(container, child) {
    const named = this.namedSegment(container, child);
    if (named !== null) {
      return named;
    }
    const feature = this.containmentFeatureOf(container, child);
    if (!feature) {
      return String(container.eContents().indexOf(child));
    }
    const name = feature.getName();
    if (!feature.isMany()) {
      return `@${name}`;
    }
    const value = container.eGet(feature);
    const index = isEList(value) ? value.indexOf(child) : value.indexOf(child);
    return `@${name}.${index}`;
  }
  /**
   * The segment for a child of a metamodel element, which Ecore addresses by
   * name rather than by feature and index: `#//ServiceRegistration/reference`,
   * not `#//@eClassifiers.3/@eStructuralFeatures.1`.
   *
   * EModelElementImpl.eURIFragmentSegment() does this for every ENamedElement
   * and, by its source, for every EAnnotation, appending `.n` where an earlier
   * sibling carries the same name. Returns null where the rule does not apply,
   * leaving the `@feature.index` form to the caller.
   */
  namedSegment(container, child) {
    if (!isEModelElement(container)) {
      return null;
    }
    const key = namedSegmentKey(child);
    if (key === null) {
      return null;
    }
    let count = 0;
    for (const sibling of container.eContents()) {
      if (sibling === child) {
        break;
      }
      if (namedSegmentKey(sibling) === key) {
        count++;
      }
    }
    const encoded = key === "" ? "%" : encodeFragmentSegment(key);
    return count > 0 ? `${encoded}.${count}` : encoded;
  }
  /**
   * The containment reference holding the child.
   *
   * Normally recorded on the child when the containment list set its container;
   * otherwise the container's containment references are searched.
   */
  containmentFeatureOf(container, child) {
    const recorded = child.eContainmentFeature?.();
    if (recorded) {
      return recorded;
    }
    for (const reference of container.eClass().getEAllContainments()) {
      const value = container.eGet(reference);
      if (value === null || value === void 0) {
        continue;
      }
      if (reference.isMany()) {
        const contains = isEList(value) ? value.contains(child) : value.includes(child);
        if (contains) {
          return reference;
        }
      } else if (value === child) {
        return reference;
      }
    }
    return null;
  }
  async save(options) {
    this.errors = [];
    this.warnings = [];
    try {
      const data = this.serialize();
      this.modified = false;
    } catch (err) {
      this.errors.push({
        message: err instanceof Error ? err.message : String(err)
      });
      throw err;
    }
  }
  async load(options) {
    this.errors = [];
    this.warnings = [];
    try {
      this.loaded = true;
    } catch (err) {
      this.errors.push({
        message: err instanceof Error ? err.message : String(err)
      });
      throw err;
    }
  }
  isLoaded() {
    return this.loaded;
  }
  unload() {
    this.contents.clear();
    this.loaded = false;
    this.modified = false;
    this.errors = [];
    this.warnings = [];
  }
  isModified() {
    return this.modified;
  }
  setModified(isModified) {
    this.modified = isModified;
  }
  getErrors() {
    return this.errors;
  }
  getWarnings() {
    return this.warnings;
  }
  /**
   * Helper to find object by ID attribute
   */
  getEObjectByID(id) {
    const iterator = this.getAllContents();
    let result = iterator.next();
    while (!result.done) {
      const obj = result.value;
      const eClass = obj.eClass();
      const idAttr = eClass.getEIDAttribute();
      if (idAttr) {
        const value = obj.eGet(idAttr);
        if (value === id) {
          return obj;
        }
      }
      result = iterator.next();
    }
    return null;
  }
  /**
   * Simple JSON serialization
   */
  serialize() {
    return {
      uri: this.uri?.toString(),
      contents: this.contents.toArray().map((obj) => this.serializeObject(obj))
    };
  }
  serializeObject(obj) {
    const eClass = obj.eClass();
    const data = {
      eClass: eClass.getName()
    };
    for (const feature of eClass.getEAllStructuralFeatures()) {
      if (feature.isTransient())
        continue;
      const value = obj.eGet(feature);
      if (value !== null && value !== void 0) {
        if (feature.isMany() && Array.isArray(value)) {
          data[feature.getName()] = value.map((v) => typeof v === "object" && "eClass" in v ? this.serializeObject(v) : v);
        } else {
          data[feature.getName()] = typeof value === "object" && "eClass" in value ? this.serializeObject(value) : value;
        }
      }
    }
    return data;
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/xmi/XMLLoad.js
var import_sax = __toESM(require_sax(), 1);

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/xmi/ExtendedMetaData.js
var ANNOTATION_URI = "http:///org/eclipse/emf/ecore/util/ExtendedMetaData";
var UNSPECIFIED_CONTENT = 0;
var EMPTY_CONTENT = 1;
var SIMPLE_CONTENT = 2;
var MIXED_CONTENT = 3;
var ELEMENT_ONLY_CONTENT = 4;
var UNSPECIFIED_FEATURE = 0;
var SIMPLE_FEATURE = 1;
var ELEMENT_FEATURE = 2;
var ATTRIBUTE_FEATURE = 3;
var ELEMENT_WILDCARD_FEATURE = 4;
var ATTRIBUTE_WILDCARD_FEATURE = 5;
var GROUP_FEATURE = 6;
var ExtendedMetaData = class {
  constructor() {
    this.contentKindCache = /* @__PURE__ */ new Map();
    this.featureKindCache = /* @__PURE__ */ new Map();
    this.nameCache = /* @__PURE__ */ new Map();
    this.namespaceCache = /* @__PURE__ */ new Map();
    this.simpleContentFeatureCache = /* @__PURE__ */ new Map();
  }
  /**
   * Get the content kind for a class (class-level annotation).
   */
  getContentKind(eClass) {
    let kind = this.contentKindCache.get(eClass);
    if (kind !== void 0)
      return kind;
    kind = UNSPECIFIED_CONTENT;
    const kindStr = this.getAnnotationDetail(eClass, "kind");
    if (kindStr) {
      switch (kindStr) {
        case "simple":
          kind = SIMPLE_CONTENT;
          break;
        case "mixed":
          kind = MIXED_CONTENT;
          break;
        case "empty":
          kind = EMPTY_CONTENT;
          break;
        case "elementOnly":
          kind = ELEMENT_ONLY_CONTENT;
          break;
      }
    }
    this.contentKindCache.set(eClass, kind);
    return kind;
  }
  /**
   * Get the feature kind (element, attribute, simple, etc.)
   */
  getFeatureKind(feature) {
    let kind = this.featureKindCache.get(feature);
    if (kind !== void 0)
      return kind;
    kind = UNSPECIFIED_FEATURE;
    const kindStr = this.getAnnotationDetail(feature, "kind");
    if (kindStr) {
      switch (kindStr) {
        case "simple":
          kind = SIMPLE_FEATURE;
          break;
        case "element":
          kind = ELEMENT_FEATURE;
          break;
        case "attribute":
          kind = ATTRIBUTE_FEATURE;
          break;
        case "elementWildcard":
          kind = ELEMENT_WILDCARD_FEATURE;
          break;
        case "attributeWildcard":
          kind = ATTRIBUTE_WILDCARD_FEATURE;
          break;
        case "group":
          kind = GROUP_FEATURE;
          break;
      }
    }
    this.featureKindCache.set(feature, kind);
    return kind;
  }
  /**
   * Get the XML name for a feature from its EMD annotation.
   * Returns null if no annotation is present.
   */
  getName(feature) {
    if (this.nameCache.has(feature))
      return this.nameCache.get(feature);
    const name = this.getAnnotationDetail(feature, "name") ?? null;
    this.nameCache.set(feature, name);
    return name;
  }
  /**
   * Get the namespace URI for a feature from its EMD annotation.
   * Resolves special values:
   * - `##targetNamespace` → owning EPackage's nsURI
   * - `##local` → null (no namespace)
   */
  getNamespace(feature) {
    if (this.namespaceCache.has(feature))
      return this.namespaceCache.get(feature);
    const rawNs = this.getAnnotationDetail(feature, "namespace") ?? null;
    let ns = rawNs;
    if (ns === "##targetNamespace") {
      const eClass = feature.getEContainingClass?.();
      const pkg = eClass?.getEPackage?.();
      ns = pkg?.getNsURI?.() ?? null;
      if (ns === null)
        return null;
    } else if (ns === "##local") {
      ns = null;
    }
    this.namespaceCache.set(feature, ns);
    return ns;
  }
  /**
   * Find the feature that represents simple text content (name=":0", kind="simple").
   */
  getSimpleContentFeature(eClass) {
    if (this.simpleContentFeatureCache.has(eClass)) {
      return this.simpleContentFeatureCache.get(eClass);
    }
    let result = null;
    for (const feature of eClass.getEAllStructuralFeatures()) {
      const name = this.getName(feature);
      if (name === ":0") {
        result = feature;
        break;
      }
    }
    this.simpleContentFeatureCache.set(eClass, result);
    return result;
  }
  /**
   * Find a feature by its EMD namespace and name, where the feature kind is "element".
   */
  getElementFeature(eClass, namespace, name) {
    for (const feature of eClass.getEAllStructuralFeatures()) {
      const fKind = this.getFeatureKind(feature);
      if (fKind !== ELEMENT_FEATURE)
        continue;
      const fName = this.getName(feature) ?? feature.getName();
      if (fName !== name)
        continue;
      const fNs = this.getNamespace(feature);
      if (namespace && fNs && fNs === namespace)
        return feature;
      if (!namespace && !fNs)
        return feature;
      if (!fNs && fName === name)
        return feature;
    }
    return null;
  }
  /**
   * Find a feature by its EMD namespace and name, where the feature kind is "attribute".
   */
  getAttributeFeature(eClass, namespace, name) {
    for (const feature of eClass.getEAllStructuralFeatures()) {
      const fKind = this.getFeatureKind(feature);
      if (fKind !== ATTRIBUTE_FEATURE)
        continue;
      const fName = this.getName(feature) ?? feature.getName();
      if (fName !== name)
        continue;
      const fNs = this.getNamespace(feature);
      if (namespace && fNs && fNs === namespace)
        return feature;
      if (!namespace && !fNs)
        return feature;
      if (!fNs && fName === name)
        return feature;
    }
    return null;
  }
  /**
   * Find any feature by EMD namespace and name (element or attribute).
   */
  getFeature(eClass, namespace, name, isElement) {
    if (isElement) {
      return this.getElementFeature(eClass, namespace, name);
    }
    return this.getAttributeFeature(eClass, namespace, name);
  }
  /**
   * Read a detail value from the ExtendedMetaData annotation on a model element.
   */
  getAnnotationDetail(element, key) {
    if (!element || typeof element.getEAnnotation !== "function")
      return void 0;
    const annotation = element.getEAnnotation(ANNOTATION_URI);
    if (!annotation)
      return void 0;
    const details = annotation.getDetails();
    if (!details || typeof details.getByKey !== "function")
      return void 0;
    return details.getByKey(key);
  }
  /**
   * Read the ExtendedMetaData annotation details as a Map.
   */
  getAnnotation(element) {
    if (!element || typeof element.getEAnnotation !== "function")
      return null;
    const annotation = element.getEAnnotation(ANNOTATION_URI);
    if (!annotation)
      return null;
    const details = annotation.getDetails();
    if (!details)
      return null;
    if (typeof details.getByKey === "function") {
      return details.toMap();
    }
    return null;
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/xmi/XMLHelper.js
var OPTION_FEATURE_NAME_MAP = "FEATURE_NAME_MAP";
var OPTION_EXTENDED_META_DATA = "EXTENDED_META_DATA";
var DATATYPE_SINGLE = 1;
var DATATYPE_IS_MANY = 2;
var IS_MANY_ADD = 3;
var IS_MANY_MOVE = 4;
var OTHER = 5;
var NamespaceSupport = class {
  constructor() {
    this.contexts = [];
    this.currentContext = /* @__PURE__ */ new Map();
  }
  pushContext() {
    this.contexts.push(new Map(this.currentContext));
  }
  popContext() {
    const previous = this.contexts.pop();
    const popped = /* @__PURE__ */ new Map();
    if (previous) {
      for (const [prefix, uri] of this.currentContext) {
        if (!previous.has(prefix) || previous.get(prefix) !== uri) {
          popped.set(prefix, uri);
        }
      }
      this.currentContext = previous;
    }
    return popped;
  }
  declarePrefix(prefix, uri) {
    this.currentContext.set(prefix, uri);
  }
  getURI(prefix) {
    return this.currentContext.get(prefix) ?? null;
  }
  getPrefix(uri) {
    for (const [prefix, nsUri] of this.currentContext) {
      if (nsUri === uri) {
        return prefix;
      }
    }
    return null;
  }
};
var XMLHelperImpl = class {
  constructor(resource) {
    this.noNamespacePackage = null;
    this.resource = null;
    this.xmlResource = null;
    this.resourceURI = null;
    this.packageRegistry = EPackageRegistry.INSTANCE;
    this.packages = /* @__PURE__ */ new Map();
    this.featuresToKinds = /* @__PURE__ */ new Map();
    this.prefixesToURIs = /* @__PURE__ */ new Map();
    this.urisToPrefixes = /* @__PURE__ */ new Map();
    this.namespaceSupport = new NamespaceSupport();
    this.allPrefixToURI = [];
    this.featureNameMap = /* @__PURE__ */ new Map();
    this.reverseFeatureNameMap = /* @__PURE__ */ new Map();
    this.extendedMetaData = null;
    if (resource) {
      this.setResource(resource);
    }
  }
  setResource(resource) {
    this.resource = resource;
    this.xmlResource = resource && "getID" in resource ? resource : null;
    if (resource) {
      this.resourceURI = resource.getURI();
      const resourceSet = resource.getResourceSet();
      if (resourceSet) {
        this.packageRegistry = resourceSet.getPackageRegistry();
      } else {
        this.packageRegistry = EPackageRegistry.INSTANCE;
      }
    }
  }
  setOptions(options) {
    const nameMap = options.get(OPTION_FEATURE_NAME_MAP);
    if (nameMap) {
      this.featureNameMap = new Map(nameMap);
      this.reverseFeatureNameMap = /* @__PURE__ */ new Map();
      for (const [featureName, xmlName] of nameMap) {
        this.reverseFeatureNameMap.set(xmlName, featureName);
      }
    }
    const emd = options.get(OPTION_EXTENDED_META_DATA);
    if (emd instanceof ExtendedMetaData) {
      this.extendedMetaData = emd;
    } else if (emd === true) {
      this.extendedMetaData = new ExtendedMetaData();
    }
  }
  getExtendedMetaData() {
    return this.extendedMetaData;
  }
  setNoNamespacePackage(pkg) {
    this.noNamespacePackage = pkg;
  }
  getNoNamespacePackage() {
    return this.noNamespacePackage;
  }
  getResource() {
    return this.resource;
  }
  getName(element) {
    return element.getName() || "";
  }
  getQName(classifier) {
    const ePackage = classifier.getEPackage();
    if (ePackage) {
      const prefix = this.getPrefixForPackage(ePackage);
      if (prefix && prefix.length > 0) {
        return prefix + ":" + classifier.getName();
      }
    }
    return classifier.getName() || "";
  }
  getPrefix(namespaceURI) {
    if (namespaceURI === null) {
      return null;
    }
    const prefixes = this.urisToPrefixes.get(namespaceURI);
    return prefixes && prefixes.length > 0 ? prefixes[0] : null;
  }
  getPrefixForPackage(ePackage) {
    let prefix = this.packages.get(ePackage);
    if (prefix === void 0) {
      const nsURI = ePackage.getNsURI();
      if (nsURI) {
        const foundPrefix = this.getPrefix(nsURI);
        prefix = foundPrefix !== null ? foundPrefix : ePackage.getNsPrefix() || "";
      } else {
        prefix = ePackage.getNsPrefix() || "";
      }
      this.packages.set(ePackage, prefix || "");
    }
    return prefix || null;
  }
  getNamespaceURI(prefix) {
    return this.prefixesToURIs.get(prefix) ?? null;
  }
  getURI(prefix) {
    return this.namespaceSupport.getURI(prefix);
  }
  addPrefix(prefix, uri) {
    this.namespaceSupport.declarePrefix(prefix, uri);
    this.prefixesToURIs.set(prefix, uri);
    let prefixes = this.urisToPrefixes.get(uri);
    if (!prefixes) {
      prefixes = [];
      this.urisToPrefixes.set(uri, prefixes);
    }
    if (!prefixes.includes(prefix)) {
      prefixes.push(prefix);
    }
    this.allPrefixToURI.push(prefix, uri);
  }
  pushContext() {
    this.namespaceSupport.pushContext();
  }
  popContext() {
    this.namespaceSupport.popContext();
  }
  popContextWithFactories(prefixesToFactories) {
    const popped = this.namespaceSupport.popContext();
    for (const [prefix] of popped) {
      prefixesToFactories.delete(prefix);
    }
  }
  recordPrefixToURIMapping() {
  }
  getPrefixToNamespaceMap() {
    return new Map(this.prefixesToURIs);
  }
  createObject(eFactory, type) {
    if (type && "getESuperTypes" in type) {
      return eFactory.create(type);
    }
    return null;
  }
  getType(eFactory, typeName) {
    const ePackage = eFactory.getEPackage();
    if (ePackage) {
      return ePackage.getEClassifier(typeName);
    }
    return null;
  }
  getFeature(eClass, namespaceURI, name) {
    if (this.extendedMetaData) {
      const emdFeature = this.extendedMetaData.getAttributeFeature(eClass, namespaceURI, name);
      if (emdFeature) {
        this.computeFeatureKind(emdFeature);
        return emdFeature;
      }
    }
    let feature = eClass.getEStructuralFeature(name);
    if (!feature && this.reverseFeatureNameMap.size > 0) {
      const featureName = this.reverseFeatureNameMap.get(name);
      if (featureName) {
        feature = eClass.getEStructuralFeature(featureName);
      }
    }
    if (feature) {
      this.computeFeatureKind(feature);
    }
    return feature;
  }
  getFeatureWithElement(eClass, namespaceURI, name, isElement) {
    if (this.extendedMetaData) {
      const emdFeature = this.extendedMetaData.getFeature(eClass, namespaceURI, name, isElement);
      if (emdFeature) {
        this.computeFeatureKind(emdFeature);
        return emdFeature;
      }
    }
    return this.getFeature(eClass, namespaceURI, name);
  }
  getSerializedFeatureName(feature) {
    if (this.extendedMetaData) {
      const emdName = this.extendedMetaData.getName(feature);
      if (emdName && !emdName.startsWith(":")) {
        return emdName;
      }
    }
    const name = feature.getName() || "";
    if (this.featureNameMap.size > 0) {
      const mapped = this.featureNameMap.get(name);
      if (mapped !== void 0) {
        return mapped;
      }
    }
    return name;
  }
  getFeatureKind(feature) {
    let kind = this.featuresToKinds.get(feature);
    if (kind === void 0) {
      this.computeFeatureKind(feature);
      kind = this.featuresToKinds.get(feature);
    }
    return kind ?? OTHER;
  }
  computeFeatureKind(feature) {
    const eClassifier = feature.getEType();
    const isReference = "isContainment" in feature && typeof feature.isContainment === "function";
    if (!isReference && (!eClassifier || !("getESuperTypes" in eClassifier))) {
      if (feature.isMany()) {
        this.featuresToKinds.set(feature, DATATYPE_IS_MANY);
      } else {
        this.featuresToKinds.set(feature, DATATYPE_SINGLE);
      }
    } else {
      if (feature.isMany()) {
        if ("getEOpposite" in feature && typeof feature.getEOpposite === "function") {
          const reference = feature;
          const opposite = reference.getEOpposite();
          if (!opposite || typeof opposite.isTransient !== "function" || opposite.isTransient() || !opposite.isMany()) {
            this.featuresToKinds.set(feature, IS_MANY_ADD);
          } else {
            this.featuresToKinds.set(feature, IS_MANY_MOVE);
          }
        } else {
          this.featuresToKinds.set(feature, IS_MANY_ADD);
        }
      } else {
        this.featuresToKinds.set(feature, OTHER);
      }
    }
  }
  setValue(eObject, feature, value, position) {
    if (feature.isMany()) {
      let list2 = eObject.eGet(feature);
      if (!list2) {
        list2 = [];
        eObject.eSet(feature, list2);
      }
      if (position === -1) {
        list2.push(value);
      } else if (position === -2) {
        list2.unshift(value);
      } else {
        list2.splice(position, 0, value);
      }
    } else {
      eObject.eSet(feature, value);
    }
    if (value && typeof value === "object") {
      const featureName = feature.getName();
      if (featureName === "eClassifiers" && "setEPackage" in value) {
        value.setEPackage(eObject);
      }
      if (featureName === "eStructuralFeatures" && "setEContainingClass" in value) {
        value.setEContainingClass(eObject);
      }
      if (featureName === "eOperations" && "setEContainingClass" in value) {
        value.setEContainingClass(eObject);
      }
    }
  }
  setManyReference(reference, location) {
    const errors = [];
    const eObject = reference.getObject();
    const feature = reference.getFeature();
    const values = reference.getValues();
    const positions = reference.getPositions();
    for (let i = 0; i < values.length; i++) {
      const value = values[i];
      const position = positions[i];
      try {
        this.setValue(eObject, feature, value, position);
      } catch (e) {
        errors.push(e instanceof Error ? e : new Error(String(e)));
      }
    }
    return errors;
  }
  deresolve(uri) {
    if (this.resourceURI && !uri.isRelative()) {
      return uri.deresolve(this.resourceURI);
    }
    return uri;
  }
  resolve(relative, base) {
    return relative.resolve(base);
  }
  getID(obj) {
    return this.xmlResource ? this.xmlResource.getID(obj) : null;
  }
  convertToString(factory3, dataType, data) {
    return factory3.convertToString(dataType, data);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/EProxyImpl.js
var EProxyImpl = class {
  constructor(proxyURI, eClass) {
    this._proxyURI = null;
    this._eClass = null;
    this._resource = null;
    this._proxyURI = proxyURI;
    this._eClass = eClass || null;
  }
  // --- Proxy-specific methods ---
  eProxyURI() {
    return this._proxyURI;
  }
  eSetProxyURI(uri) {
    this._proxyURI = uri;
  }
  eIsProxy() {
    return this._proxyURI !== null;
  }
  eResolveProxy(proxy) {
    const resource = this._resource || this.eResource();
    if (resource) {
      const resourceSet = resource.getResourceSet();
      if (resourceSet && proxy.eProxyURI()) {
        const proxyURI = proxy.eProxyURI();
        const uriStr = proxyURI.toString();
        const hashIndex = uriStr.indexOf("#");
        if (hashIndex > 0) {
          const resourceURI = URI.createURI(uriStr.substring(0, hashIndex));
          const fragment = uriStr.substring(hashIndex + 1);
          const targetResource = resourceSet.getResource(resourceURI, true);
          if (targetResource) {
            const resolved = targetResource.getEObject(fragment);
            if (resolved) {
              return resolved;
            }
          }
        } else if (hashIndex === 0) {
          const fragment = uriStr.substring(1);
          const resolved = resource.getEObject(fragment);
          if (resolved) {
            return resolved;
          }
        }
      }
    }
    return proxy;
  }
  // --- InternalEObject methods ---
  eInternalResource() {
    return this._resource;
  }
  eSetResource(resource) {
    this._resource = resource;
  }
  eInternalContainer() {
    return null;
  }
  eBasicSetContainer(container, containerFeatureID) {
  }
  // --- EObject interface (minimal implementation) ---
  eClass() {
    if (this._eClass) {
      return this._eClass;
    }
    throw new Error("Proxy has no EClass - must be resolved first");
  }
  eResource() {
    return this._resource;
  }
  eContainer() {
    return null;
  }
  eContainingFeature() {
    return null;
  }
  eContainmentFeature() {
    return null;
  }
  eContents() {
    return [];
  }
  eAllContents() {
    return [][Symbol.iterator]();
  }
  eCrossReferences() {
    return [];
  }
  eGet(feature) {
    throw new Error(`Cannot get feature '${feature.getName()}' on unresolved proxy: ${this._proxyURI?.toString()}`);
  }
  eSet(feature, newValue) {
    throw new Error(`Cannot set feature '${feature.getName()}' on unresolved proxy: ${this._proxyURI?.toString()}`);
  }
  eIsSet(feature) {
    return false;
  }
  eUnset(feature) {
    throw new Error(`Cannot unset feature '${feature.getName()}' on unresolved proxy: ${this._proxyURI?.toString()}`);
  }
  eInvoke(operation, arguments_) {
    throw new Error(`Cannot invoke operation '${operation.getName()}' on unresolved proxy: ${this._proxyURI?.toString()}`);
  }
  toString() {
    return `EProxy(${this._proxyURI?.toString() || "null"})`;
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/resolveClassifierInPackage.js
function resolveClassifierInPackage(pkg, fragment) {
  let path = fragment;
  while (path.startsWith("/")) {
    path = path.substring(1);
  }
  if (!path)
    return null;
  const segments = path.split("/");
  if (segments.length === 1) {
    return pkg.getEClassifier(segments[0]);
  }
  const classifierName = segments[segments.length - 1];
  let currentPkg = pkg;
  for (let i = 0; i < segments.length - 1; i++) {
    const subPkgName = segments[i];
    const subPackages = currentPkg.getESubpackages();
    currentPkg = null;
    for (let j = 0; j < subPackages.length; j++) {
      const sp = subPackages.get(j);
      if (sp.getName() === subPkgName) {
        currentPkg = sp;
        break;
      }
    }
    if (!currentPkg)
      return null;
  }
  return currentPkg.getEClassifier(classifierName);
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/util/TypeGuards.js
function isEEnum(classifier) {
  return classifier !== null && classifier !== void 0 && typeof classifier.getELiterals === "function" && typeof classifier.getEEnumLiteral === "function";
}
function isEPackage(obj) {
  return obj !== null && typeof obj === "object" && typeof obj.getNsURI === "function" && typeof obj.getNsPrefix === "function" && typeof obj.getEClassifiers === "function";
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/xmi/XMLHandler.js
var ERROR_TYPE = "error";
var OBJECT_TYPE = "object";
var REFERENCE_TYPE = "reference";
var XMI_WRAPPER_TYPE = "xmiWrapper";
var DEFERRED_TYPE = "deferredType";
var AttributesImpl = class {
  constructor() {
    this.attrs = [];
  }
  add(qName, localName, uri, value) {
    this.attrs.push({ qName, localName, uri, value });
  }
  clear() {
    this.attrs = [];
  }
  getLength() {
    return this.attrs.length;
  }
  getQName(index) {
    return this.attrs[index]?.qName || "";
  }
  getValue(index) {
    return this.attrs[index]?.value || "";
  }
  getLocalName(index) {
    return this.attrs[index]?.localName || "";
  }
  getURI(index) {
    return this.attrs[index]?.uri || "";
  }
  getValueByQName(qName) {
    const attr = this.attrs.find((a) => a.qName === qName);
    return attr?.value ?? null;
  }
  getValueByName(uri, localName) {
    const attr = this.attrs.find((a) => a.uri === uri && a.localName === localName);
    return attr?.value ?? null;
  }
};
var XSI_URI = "http://www.w3.org/2001/XMLSchema-instance";
var XMI_URI = "http://www.omg.org/XMI";
var XML_NS = "xmlns";
var TYPE_ATTRIB = "type";
var NIL_ATTRIB = "nil";
var SCHEMA_LOCATION_ATTRIB = "schemaLocation";
var HREF_ATTRIB = "href";
var ID_ATTRIB = "id";
function firstPackageOf(contents) {
  for (const content of contents) {
    if (isEPackage(content)) {
      return content;
    }
  }
  return null;
}
var XMLHandler = class {
  constructor(resource, helper, options) {
    this.elements = [];
    this.objects = [];
    this.types = [];
    this.prefixesToFactories = /* @__PURE__ */ new Map();
    this.urisToLocations = /* @__PURE__ */ new Map();
    this.missingPackages = /* @__PURE__ */ new Map();
    this.forwardSingleReferences = [];
    this.sameDocumentProxies = [];
    this.attribs = null;
    this.text = null;
    this.isRoot = true;
    this.isNamespaceAware = false;
    this.needsPushContext = false;
    this.deferredFeature = null;
    this.deferredParent = null;
    this.deferredExtent = null;
    this.resolve = true;
    this.useNewMethods = true;
    this.errors = [];
    this.lineNumber = 0;
    this.columnNumber = 0;
    this.resource = resource;
    this.helper = helper;
    this.packageRegistry = resource.getResourceSet()?.getPackageRegistry() || EPackageRegistry.INSTANCE;
    this.extent = resource.getContents();
    if (options) {
      this.processOptions(options);
    }
  }
  processOptions(options) {
    this.helper.setOptions(options);
  }
  /**
   * Set attributes for current element
   */
  setAttributes(attribs) {
    this.attribs = attribs;
  }
  /**
   * Handle start of element
   */
  startElement(uri, localName, qName, attributes) {
    this.setAttributes(attributes);
    this.startElementInternal(uri, localName, qName);
  }
  startElementInternal(uri, localName, qName) {
    if (this.needsPushContext) {
      this.helper.pushContext();
    }
    this.needsPushContext = true;
    this.elements.push(qName);
    let prefix = "";
    if (this.useNewMethods) {
      if (this.isRoot) {
        this.handleSchemaLocation();
      }
      prefix = this.helper.getPrefix(uri.length === 0 ? null : uri) || "";
    } else {
      this.handleNamespaceAttribs();
      const index = qName.indexOf(":");
      if (index !== -1) {
        prefix = qName.substring(0, index);
        localName = qName.substring(index + 1);
      }
    }
    this.processElement(qName, prefix, localName);
  }
  processElement(name, prefix, localName) {
    if (this.isRoot) {
      this.isRoot = false;
      this.recordHeaderInformation();
    }
    if (prefix === "xmi" && localName === "XMI") {
      this.objects.push(null);
      this.types.push(XMI_WRAPPER_TYPE);
      return;
    }
    const isTopLevel = this.objects.length === 0 || this.objects.length === 1 && this.types[0] === XMI_WRAPPER_TYPE;
    if (isTopLevel) {
      this.createTopObject(prefix, localName);
    } else {
      this.handleFeature(prefix, localName);
    }
  }
  /**
   * Handle end of element
   */
  endElement(uri, localName, qName) {
    this.elements.pop();
    const type = this.types.pop();
    if (type === OBJECT_TYPE) {
      const object = this.objects.pop();
      if (this.text !== null && this.text.length > 0 && object) {
        const trimmed = this.text.trim();
        if (trimmed.length > 0) {
          const emd = this.helper.getExtendedMetaData();
          if (emd) {
            const eClass = object.eClass();
            if (emd.getContentKind(eClass) === SIMPLE_CONTENT) {
              const simpleFeature = emd.getSimpleContentFeature(eClass);
              if (simpleFeature) {
                this.setFeatureValue(object, simpleFeature, trimmed);
              }
            }
          }
          this.handleProxy(object, trimmed);
        }
      }
      this.text = null;
    } else if (type === ERROR_TYPE) {
      this.objects.pop();
      this.text = null;
    } else if (type === REFERENCE_TYPE) {
      this.objects.pop();
      this.text = null;
    } else if (type === DEFERRED_TYPE) {
      this.objects.pop();
      this.deferredParent = null;
      this.deferredFeature = null;
      this.text = null;
    } else if (type === XMI_WRAPPER_TYPE) {
      this.objects.pop();
    } else if (type !== void 0) {
      const eObject = this.objects.pop() || this.objects[this.objects.length - 1];
      if (eObject && type) {
        this.setFeatureValue(eObject, type, this.text);
      }
      this.text = null;
    }
    this.helper.popContextWithFactories(this.prefixesToFactories);
  }
  /**
   * Handle character data
   */
  characters(ch) {
    if (this.text === null) {
      this.text = ch;
    } else {
      this.text += ch;
    }
  }
  /**
   * Handle start of prefix mapping
   */
  startPrefixMapping(prefix, uri) {
    this.isNamespaceAware = true;
    if (this.needsPushContext) {
      this.helper.pushContext();
      this.needsPushContext = false;
    }
    this.helper.addPrefix(prefix, uri);
    this.prefixesToFactories.delete(prefix);
  }
  /**
   * Handle end of document
   */
  endDocument() {
    if (this.deferredExtent !== null) {
      this.extent.push(...this.deferredExtent);
    }
    this.helper.recordPrefixToURIMapping();
    this.helper.popContext();
    this.handleForwardReferences();
  }
  /**
   * Handle namespace attributes
   */
  handleNamespaceAttribs() {
    if (this.attribs) {
      for (let i = 0; i < this.attribs.getLength(); i++) {
        const qName = this.attribs.getQName(i);
        if (qName.startsWith(XML_NS)) {
          const prefix = qName.length > 5 ? qName.substring(6) : "";
          const value = this.attribs.getValue(i);
          this.startPrefixMapping(prefix, value);
        }
      }
    }
  }
  /**
   * Handle schema location
   */
  handleSchemaLocation() {
    if (!this.attribs)
      return;
    const schemaLocation = this.attribs.getValueByName(XSI_URI, SCHEMA_LOCATION_ATTRIB);
    if (schemaLocation) {
      this.handleXSISchemaLocation(schemaLocation);
    }
  }
  handleXSISchemaLocation(schemaLocation) {
    const tokens = schemaLocation.trim().split(/\s+/);
    for (let i = 0; i + 1 < tokens.length; i += 2) {
      const nsURI = tokens[i];
      const location = tokens[i + 1];
      this.urisToLocations.set(nsURI, URI.createURI(location));
    }
  }
  /**
   * Record header information
   */
  recordHeaderInformation() {
  }
  /**
   * Create top-level object
   */
  createTopObject(prefix, localName) {
    const eFactory = this.getFactoryForPrefix(prefix);
    if (!eFactory) {
      this.error(`Package not found for prefix '${prefix}'${this.nsURIHint(prefix)}`);
      this.processObject(null);
      return;
    }
    const eType = this.getXSIType();
    let eObject = null;
    if (eType) {
      eObject = this.createObjectByType(prefix, eType, true);
    } else {
      const type = this.helper.getType(eFactory, localName);
      if (type) {
        eObject = this.helper.createObject(eFactory, type);
      }
    }
    if (eObject) {
      this.processTopObject(eObject);
      this.handleObjectAttribs(eObject);
    } else {
      this.error(`Cannot create object for '${localName}'`);
      this.processObject(null);
    }
  }
  /**
   * Get xsi:type attribute value
   */
  getXSIType() {
    if (!this.attribs)
      return null;
    return this.attribs.getValueByName(XSI_URI, TYPE_ATTRIB);
  }
  /**
   * Create object based on xsi:type
   */
  /**
   * Resolves a `prefix:LocalName` type name to its EClass, without creating an
   * instance. Returns null when the prefix or the type is unknown, in which case
   * the caller falls back to whatever it declared.
   */
  resolveTypeName(typeName) {
    const colonIndex = typeName.indexOf(":");
    const typePrefix = colonIndex === -1 ? "" : typeName.substring(0, colonIndex);
    const localType = colonIndex === -1 ? typeName : typeName.substring(colonIndex + 1);
    const eFactory = this.getFactoryForPrefix(typePrefix);
    if (!eFactory) {
      return null;
    }
    const type = this.helper.getType(eFactory, localType);
    return type && "getESuperTypes" in type ? type : null;
  }
  createObjectByType(prefix, typeName, isTopObject) {
    let typePrefix = prefix;
    let localType = typeName;
    const colonIndex = typeName.indexOf(":");
    if (colonIndex !== -1) {
      typePrefix = typeName.substring(0, colonIndex);
      localType = typeName.substring(colonIndex + 1);
    }
    const eFactory = this.getFactoryForPrefix(typePrefix);
    if (!eFactory) {
      this.error(`Factory not found for type '${typeName}'${this.nsURIHint(typePrefix)}`);
      return null;
    }
    const type = this.helper.getType(eFactory, localType);
    if (!type) {
      this.error(`Type '${localType}' not found`);
      return null;
    }
    return this.helper.createObject(eFactory, type);
  }
  /**
   * Process top-level object
   */
  processTopObject(object) {
    if (object) {
      if (this.deferredExtent !== null) {
        this.deferredExtent.push(object);
      } else {
        this.extent.push(object);
      }
    }
    this.processObject(object);
  }
  /**
   * Push object onto stack
   */
  processObject(object) {
    this.objects.push(object);
    this.types.push(object ? OBJECT_TYPE : ERROR_TYPE);
  }
  /**
   * Handle object attributes
   */
  handleObjectAttribs(obj) {
    if (!this.attribs)
      return;
    for (let i = 0; i < this.attribs.getLength(); i++) {
      const qName = this.attribs.getQName(i);
      const value = this.attribs.getValue(i);
      const uri = this.attribs.getURI(i);
      const localName = this.attribs.getLocalName(i);
      if (qName.startsWith(XML_NS))
        continue;
      if (uri === XSI_URI)
        continue;
      if (uri === XMI_URI) {
        if (localName === ID_ATTRIB) {
          this.handleId(obj, value);
        }
        continue;
      }
      this.setAttribValue(obj, localName || qName, value, uri || null);
    }
  }
  /**
   * Handle ID attribute
   */
  handleId(obj, id) {
  }
  /**
   * Set attribute value on object
   */
  setAttribValue(obj, name, value, namespaceURI) {
    const eClass = obj.eClass();
    const feature = this.helper.getFeature(eClass, namespaceURI ?? null, name);
    if (!feature) {
      return;
    }
    if (this.helper.getFeatureKind(feature) === DATATYPE_IS_MANY) {
      const tokens = value.trim().split(/\s+/);
      for (const token of tokens) {
        if (token.length > 0) {
          this.setFeatureValue(obj, feature, token, -1);
        }
      }
      return;
    }
    this.setFeatureValue(obj, feature, value, -2);
  }
  /**
   * Handle feature (nested element)
   */
  handleFeature(prefix, localName) {
    const peekObject = this.objects[this.objects.length - 1];
    if (!peekObject) {
      if (this.deferredParent && this.deferredFeature) {
        this.handleDeferredType(prefix, localName);
        return;
      }
      this.objects.push(null);
      this.types.push(ERROR_TYPE);
      this.error(`Feature '${localName}' has no parent object`);
      return;
    }
    const eClass = peekObject.eClass();
    const namespaceURI = prefix ? this.helper.getURI(prefix) || null : null;
    const feature = this.helper.getFeatureWithElement(eClass, namespaceURI, localName, true);
    if (feature) {
      const kind = this.helper.getFeatureKind(feature);
      if (kind === DATATYPE_SINGLE || kind === DATATYPE_IS_MANY) {
        this.objects.push(null);
        this.types.push(feature);
        if (!this.isNull()) {
          this.text = "";
        }
      } else {
        this.createObject(peekObject, feature);
      }
    } else {
      this.handleUnknownFeature(prefix, localName, peekObject);
    }
  }
  /**
   * Check if xsi:nil="true"
   */
  isNull() {
    if (!this.attribs)
      return false;
    const nil = this.attribs.getValueByName(XSI_URI, NIL_ATTRIB);
    return nil === "true";
  }
  /**
   * Create child object for reference
   */
  createObject(parent, feature) {
    const href = this.attribs?.getValueByQName(HREF_ATTRIB) || this.attribs?.getValueByName("", HREF_ATTRIB);
    if (href) {
      this.setValueFromId(parent, feature, href, -1, this.getXSIType() ?? void 0);
      this.objects.push(null);
      this.types.push(REFERENCE_TYPE);
      return;
    }
    const xsiType = this.getXSIType();
    let eObject = null;
    if (xsiType) {
      eObject = this.createObjectByType("", xsiType, false);
    } else {
      let eType = feature.getEType();
      if (eType && !("getESuperTypes" in eType) && typeof eType.eIsProxy === "function" && eType.eIsProxy()) {
        const proxyURI = eType.eProxyURI();
        if (proxyURI) {
          const uriStr = proxyURI.toString();
          const hashIndex = uriStr.indexOf("#");
          if (hashIndex > 0) {
            const nsURI = uriStr.substring(0, hashIndex);
            const fragment = uriStr.substring(hashIndex + 1);
            const pkg = this.packageRegistry.getEPackage(nsURI);
            if (pkg) {
              const resolved = resolveClassifierInPackage(pkg, fragment);
              if (resolved) {
                eType = resolved;
                if (typeof feature.setEType === "function") {
                  feature.setEType(resolved);
                }
              }
            }
          }
        }
      }
      if (eType && "getESuperTypes" in eType) {
        const eClass = eType;
        if (!eClass.isAbstract()) {
          const eFactory = eClass.getEPackage()?.getEFactoryInstance();
          if (eFactory) {
            eObject = eFactory.create(eClass);
          }
        } else {
          this.deferredParent = parent;
          this.deferredFeature = feature;
          this.objects.push(null);
          this.types.push(DEFERRED_TYPE);
          return;
        }
      }
    }
    if (eObject) {
      this.helper.setValue(parent, feature, eObject, -1);
      this.handleObjectAttribs(eObject);
    }
    this.processObject(eObject);
  }
  /**
   * Handle unknown feature.
   * Priority:
   * 1. EMD feature lookup with owner package namespace (wrapper pattern)
   * 2. EClassifier match for type replacement (#53)
   * 3. Error
   */
  handleUnknownFeature(prefix, name, parent) {
    const nsURI = prefix ? this.helper.getURI(prefix) || null : null;
    const emd = this.helper.getExtendedMetaData();
    if (emd && nsURI) {
      const eClass = parent.eClass();
      const feature = emd.getElementFeature(eClass, nsURI, name);
      if (feature) {
        const kind = this.helper.getFeatureKind(feature);
        if (kind === DATATYPE_SINGLE || kind === DATATYPE_IS_MANY) {
          this.objects.push(null);
          this.types.push(feature);
          if (!this.isNull()) {
            this.text = "";
          }
        } else {
          this.createObject(parent, feature);
        }
        return;
      }
    }
    if (nsURI) {
      const pkg = this.packageRegistry.getEPackage(nsURI);
      if (pkg) {
        const classifier = pkg.getEClassifier(name);
        if (classifier && "getESuperTypes" in classifier) {
          const eClass = classifier;
          const parentClass = parent.eClass();
          if (eClass === parentClass) {
            this.handleObjectAttribs(parent);
            this.objects.push(parent);
            this.types.push(OBJECT_TYPE);
            return;
          }
          if (parentClass.isSuperTypeOf(eClass) && !eClass.isAbstract()) {
            const eFactory = eClass.getEPackage()?.getEFactoryInstance();
            if (eFactory) {
              const concreteObject = eFactory.create(eClass);
              for (const f of parentClass.getEAllStructuralFeatures()) {
                if (f.isTransient() || f.isDerived())
                  continue;
                const v = parent.eGet(f);
                if (v !== null && v !== void 0) {
                  try {
                    concreteObject.eSet(f, v);
                  } catch {
                  }
                }
              }
              this.replaceInParentContainment(parent, concreteObject);
              const parentIndex = this.objects.length - 1;
              this.objects[parentIndex] = concreteObject;
              this.handleObjectAttribs(concreteObject);
              this.objects.push(concreteObject);
              this.types.push(OBJECT_TYPE);
              return;
            }
          }
        }
      }
    }
    this.objects.push(null);
    this.types.push(ERROR_TYPE);
    this.error(`Unknown feature '${name}' for type '${parent.eClass().getName()}'`);
  }
  /**
   * Replace an object in the grandparent's containment reference.
   */
  replaceInParentContainment(oldObj, newObj) {
    const parentIndex = this.objects.length - 1;
    if (parentIndex < 1)
      return;
    const grandParent = this.objects[parentIndex - 1];
    if (!grandParent)
      return;
    const gpClass = grandParent.eClass();
    for (const feature of gpClass.getEAllStructuralFeatures()) {
      if (!("isContainment" in feature))
        continue;
      const ref = feature;
      if (!ref.isContainment())
        continue;
      if (ref.isMany()) {
        const list2 = grandParent.eGet(ref);
        if (list2) {
          for (let i = list2.length - 1; i >= 0; i--) {
            if (list2[i] === oldObj) {
              list2[i] = newObj;
              return;
            }
          }
        }
      } else {
        if (grandParent.eGet(ref) === oldObj) {
          grandParent.eSet(ref, newObj);
          return;
        }
      }
    }
  }
  /**
   * Handle deferred type resolution (RDF/XML wrapping pattern).
   * When a containment feature has an abstract type, the inner element
   * specifies the concrete type to instantiate.
   */
  handleDeferredType(prefix, localName) {
    const parent = this.deferredParent;
    const feature = this.deferredFeature;
    this.deferredParent = null;
    this.deferredFeature = null;
    const nsURI = prefix ? this.helper.getURI(prefix) || null : null;
    let eObject = null;
    if (nsURI) {
      const pkg = this.packageRegistry.getEPackage(nsURI);
      if (pkg) {
        const classifier = pkg.getEClassifier(localName);
        if (classifier && "getESuperTypes" in classifier) {
          const eClass = classifier;
          if (!eClass.isAbstract()) {
            const eFactory = eClass.getEPackage()?.getEFactoryInstance();
            if (eFactory) {
              eObject = eFactory.create(eClass);
            }
          }
        }
      }
    }
    if (eObject) {
      this.helper.setValue(parent, feature, eObject, -1);
      this.handleObjectAttribs(eObject);
      this.objects[this.objects.length - 1] = eObject;
      this.types[this.types.length - 1] = OBJECT_TYPE;
      this.objects.push(eObject);
      this.types.push(OBJECT_TYPE);
    } else {
      this.objects.push(null);
      this.types.push(ERROR_TYPE);
      this.error(`Cannot resolve type '${localName}' for deferred containment`);
    }
  }
  /**
   * Set feature value
   */
  setFeatureValue(eObject, feature, value, position = -1) {
    if (value === null || value === void 0)
      return;
    const isReference = "isContainment" in feature;
    if (!isReference) {
      const eType = feature.getEType();
      const dataType = eType;
      let eFactory = null;
      if (dataType && typeof dataType.getEPackage === "function") {
        eFactory = dataType.getEPackage()?.getEFactoryInstance() ?? null;
      } else if (dataType && typeof dataType.eGet === "function" && typeof dataType.eClass === "function") {
        const dtClass = dataType.eClass();
        if (dtClass) {
          const pkgFeature = dtClass.getEStructuralFeature?.("ePackage");
          if (pkgFeature) {
            const pkg = dataType.eGet(pkgFeature);
            if (pkg?.getEFactoryInstance) {
              eFactory = pkg.getEFactoryInstance();
            }
          }
        }
      }
      try {
        if (eFactory && dataType) {
          const convertedValue = eFactory.createFromString(dataType, value);
          this.helper.setValue(eObject, feature, convertedValue, position);
        } else {
          this.helper.setValue(eObject, feature, value, position);
        }
      } catch (e) {
        const reason = e instanceof Error ? e.message : String(e);
        this.error(`Invalid value for feature '${feature.getName()}': ${reason}`);
      }
    } else {
      if (feature.isMany()) {
        this.setValuesFromIds(eObject, feature, value);
      } else {
        this.setValueFromId(eObject, feature, value, position);
      }
    }
  }
  /**
   * Read a multi-valued reference attribute, which EMF writes as
   * `Type URI Type URI ...` where the target needs a type.
   *
   * Splitting on whitespace alone turns every type token into a reference of
   * its own, and since it carries no `#` it ends up as a proxy into this very
   * resource - a plausible-looking entry pointing nowhere, which saving then
   * writes back into the file (#101).
   *
   * XMLHandler.setValueFromId() in Java EMF reads the tokens pairwise: a token
   * with a `:` and no `#` names the type of the token after it and is not a
   * reference itself.
   */
  setValuesFromIds(eObject, feature, value) {
    let typeName;
    for (const token of value.trim().split(/\s+/)) {
      if (!token) {
        continue;
      }
      if (!token.includes("#") && token.includes(":")) {
        typeName = token;
        continue;
      }
      this.setValueFromId(eObject, feature, token, -1, typeName);
      typeName = void 0;
    }
  }
  /**
   * Set reference value from ID
   */
  setValueFromId(eObject, feature, idValue, position = -1, typeName) {
    this.forwardSingleReferences.push({
      object: eObject,
      feature,
      value: idValue,
      position,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      typeName
    });
  }
  /**
   * Handle forward references
   */
  handleForwardReferences() {
    for (const ref of this.forwardSingleReferences) {
      const resolved = this.resolveReference(ref.value);
      if (resolved) {
        this.helper.setValue(ref.object, ref.feature, resolved, ref.position);
      } else {
        console.warn(`[XMLHandler] Forward ref UNRESOLVED: '${ref.value}' on feature '${ref.feature?.getName?.()}'`);
        const proxy = this.createProxy(ref.feature, ref.value, ref.typeName);
        if (proxy) {
          this.helper.setValue(ref.object, ref.feature, proxy, ref.position);
        } else {
          this.error(`Unresolved reference '${ref.value}'`);
        }
      }
    }
    this.forwardSingleReferences = [];
  }
  /**
   * Creates a proxy for an unresolved reference.
   * The proxy will be resolved when accessed.
   */
  createProxy(feature, uriValue, typeName) {
    let proxyURI;
    const resourceURI = this.resource.getURI();
    const spaceIndex = uriValue.indexOf(" ");
    if (spaceIndex > 0) {
      uriValue = uriValue.substring(spaceIndex + 1);
    }
    const hashIndex = uriValue.indexOf("#");
    if (hashIndex > 0) {
      const baseUriStr = uriValue.substring(0, hashIndex);
      const fragment = uriValue.substring(hashIndex + 1);
      if (resourceURI && !baseUriStr.includes("://")) {
        const currentStr = resourceURI.toString();
        if (baseUriStr === currentStr || currentStr.endsWith(baseUriStr) || currentStr.endsWith("/" + baseUriStr)) {
          proxyURI = URI.createURI(currentStr + "#" + fragment);
        } else {
          const resolved = URI.createURI(baseUriStr).resolve(resourceURI);
          proxyURI = URI.createURI(resolved.toString() + "#" + fragment);
        }
      } else {
        proxyURI = URI.createURI(uriValue);
      }
    } else if (hashIndex === 0) {
      if (resourceURI) {
        proxyURI = URI.createURI(resourceURI.toString() + uriValue);
      } else {
        proxyURI = URI.createURI(uriValue);
      }
    } else if (uriValue.startsWith("/")) {
      if (resourceURI) {
        proxyURI = URI.createURI(resourceURI.toString() + "#" + uriValue);
      } else {
        proxyURI = URI.createURI("#" + uriValue);
      }
    } else {
      if (resourceURI) {
        proxyURI = URI.createURI(resourceURI.toString() + "#" + uriValue);
      } else {
        proxyURI = URI.createURI("#" + uriValue);
      }
    }
    let eClass = typeName ? this.resolveTypeName(typeName) : null;
    if (!eClass) {
      const eType = feature.getEType();
      eClass = eType && "getESuperTypes" in eType ? eType : null;
    }
    const proxy = this.createProxyInstance(eClass, proxyURI);
    proxy.eSetResource(this.resource);
    return proxy;
  }
  /**
   * Builds the object that stands in for an unresolved reference.
   *
   * Java EMF creates it through the factory of the expected type
   * (createObjectFromFeatureType / createObjectFromTypeName) and only then sets
   * the proxy URI, so the stand-in is a real instance of that type: an
   * unresolvable EClass still answers getESuperTypes() with an empty list, and
   * everything deriving over it keeps working instead of failing with a
   * TypeError (#104).
   *
   * Where the type is unknown, or its factory cannot build one, the untyped
   * EProxyImpl remains as the fallback.
   */
  createProxyInstance(eClass, proxyURI) {
    if (eClass) {
      try {
        const factory3 = eClass.getEPackage()?.getEFactoryInstance();
        const instance = factory3?.create(eClass);
        if (instance && isInternalEObject(instance)) {
          instance.eSetProxyURI(proxyURI);
          return instance;
        }
      } catch {
      }
    }
    return new EProxyImpl(proxyURI, eClass || void 0);
  }
  /**
   * Resolve a reference string.
   * Supports:
   * - Fragment references: #//EString or //EString
   * - External URIs: http://www.eclipse.org/emf/2002/Ecore#//EString
   * - Typed references: ecore:EClass audiogram.ecore#//HIMSAAudiometricStandardType
   * - Local IDs: someId
   */
  /**
   * Turns the base part of a reference into an absolute URI.
   *
   * A reference may name its target relative to the document it appears in
   * (`payment.xmi#/`), which only means something together with that document's
   * own URI.
   */
  resolveAgainstResource(baseURI) {
    const uri = URI.createURI(baseURI);
    const resourceURI = this.resource.getURI();
    if (!resourceURI || baseURI.includes("://")) {
      return uri;
    }
    return uri.resolve(resourceURI);
  }
  resolveReference(ref) {
    const spaceIndex = ref.indexOf(" ");
    if (spaceIndex > 0) {
      ref = ref.substring(spaceIndex + 1);
    }
    const hashIndex = ref.indexOf("#");
    if (hashIndex > 0) {
      const baseURI = ref.substring(0, hashIndex);
      const fragment = ref.substring(hashIndex + 1);
      const currentURI = this.resource.getURI();
      const currentStr = currentURI?.toString();
      if (currentStr && (currentStr === baseURI || currentStr.endsWith(baseURI) || currentStr.endsWith("/" + baseURI) || baseURI.endsWith(currentStr))) {
        return this.resource.getEObject(fragment);
      }
      const ePackage = this.packageRegistry.getEPackage(baseURI);
      if (ePackage) {
        return this.resolveFragmentInPackage(ePackage, fragment);
      }
      const contents = this.resource.getContents();
      for (let i = 0; i < contents.length; i++) {
        const root = contents.get(i);
        if (root && typeof root.getNsURI === "function") {
          const rootPkg = root;
          if (rootPkg.getNsURI() === baseURI) {
            return this.resolveFragmentInPackage(rootPkg, fragment);
          }
        }
      }
      const resourceSet = this.resource.getResourceSet();
      if (resourceSet) {
        const uri = this.resolveAgainstResource(baseURI);
        const externalResource = resourceSet.getResource(uri, true);
        if (externalResource) {
          return externalResource.getEObject(fragment);
        }
      }
      return null;
    }
    if (ref.startsWith("#")) {
      return this.resource.getEObject(ref.substring(1));
    }
    if (ref.startsWith("/")) {
      return this.resource.getEObject(ref);
    }
    return this.resource.getEObject(ref);
  }
  /**
   * Resolve a fragment path within an EPackage.
   * Handles paths like //EString, //EClass, etc.
   */
  resolveFragmentInPackage(ePackage, fragment) {
    let path = fragment;
    while (path.startsWith("/")) {
      path = path.substring(1);
    }
    if (!path) {
      return ePackage;
    }
    const segments = path.split("/");
    const classifier = resolveClassifierInPackage(ePackage, path);
    if (classifier) {
      return classifier;
    }
    if (segments.length >= 2) {
      let currentPkg = ePackage;
      for (let i = 0; i < segments.length - 2; i++) {
        const subPackages = currentPkg.getESubpackages();
        let found = null;
        for (let j = 0; j < subPackages.length; j++) {
          if (subPackages.get(j).getName() === segments[i]) {
            found = subPackages.get(j);
            break;
          }
        }
        if (!found)
          return null;
        currentPkg = found;
      }
      const classifierName = segments[segments.length - 2];
      const eClassifier = currentPkg.getEClassifier(classifierName);
      if (eClassifier && "getEStructuralFeature" in eClassifier) {
        const feature = eClassifier.getEStructuralFeature(segments[segments.length - 1]);
        if (feature) {
          return feature;
        }
      }
    }
    return null;
  }
  /**
   * Handle proxy reference
   */
  handleProxy(object, text) {
  }
  /**
   * Get factory for prefix
   */
  getFactoryForPrefix(prefix) {
    let factory3 = this.prefixesToFactories.get(prefix);
    if (factory3) {
      return factory3;
    }
    const ePackage = this.getPackageForURI(this.helper.getURI(prefix));
    if (ePackage) {
      factory3 = ePackage.getEFactoryInstance();
      if (factory3) {
        this.prefixesToFactories.set(prefix, factory3);
        return factory3;
      }
    }
    return null;
  }
  /**
   * Resolve a namespace URI to its package (#88).
   *
   * Follows XMLHandler.getPackageForURI() in Java EMF: registry, then the
   * xsi:schemaLocation redirect, then the URI as a resource URI of the
   * resource set, and the package found that way goes into the registry. The
   * steps Java takes with blocking IO - createInputStream() on a URI nothing
   * has loaded yet - cannot happen inside this parse, so an unresolved URI is
   * recorded in missingPackages() for a caller that can load it and parse
   * again.
   */
  getPackageForURI(uriString) {
    if (!uriString) {
      return null;
    }
    let ePackage = this.packageRegistry.getEPackage(uriString) ?? null;
    if (ePackage && isInternalEObject(ePackage) && ePackage.eIsProxy()) {
      ePackage = null;
    }
    if (!ePackage) {
      ePackage = this.loadPackageForURI(uriString);
    }
    if (!ePackage) {
      ePackage = this.handleMissingPackage(uriString);
    }
    if (ePackage) {
      this.missingPackages.delete(uriString);
      return ePackage;
    }
    if (!this.missingPackages.has(uriString)) {
      const location = this.urisToLocations.get(uriString);
      this.missingPackages.set(uriString, {
        nsURI: uriString,
        location: location ? location.toString() : uriString
      });
    }
    return null;
  }
  /**
   * Look for the package among the resources of the resource set, under the
   * location xsi:schemaLocation gives for it or under the namespace URI
   * itself. Only resources that are already there are consulted, since
   * loading one is asynchronous here.
   */
  loadPackageForURI(uriString) {
    const resourceSet = this.resource?.getResourceSet();
    if (!resourceSet) {
      return null;
    }
    const location = this.urisToLocations.get(uriString);
    const uri = location ?? URI.createURI(uriString);
    const fragment = uri.fragment();
    const trimmed = fragment ? uri.trimFragment() : uri;
    let resource = resourceSet.getResource(trimmed, false);
    if (!resource) {
      const normalized = resourceSet.getURIConverter()?.normalize(trimmed);
      if (normalized && normalized.toString() !== trimmed.toString()) {
        resource = resourceSet.getResource(normalized, false);
      }
    }
    if (!resource) {
      return null;
    }
    const content = fragment ? resource.getEObject(fragment) : firstPackageOf(resource.getContents());
    if (!isEPackage(content)) {
      return null;
    }
    this.packageRegistry.set(content.getNsURI() || uriString, content);
    return content;
  }
  /**
   * Last chance to supply a package for a namespace URI, for subclasses.
   * Mirrors XMLHandler.handleMissingPackage().
   */
  handleMissingPackage(_uriString) {
    return null;
  }
  /**
   * The namespace URIs this parse could not resolve.
   */
  getMissingPackages() {
    return [...this.missingPackages.values()];
  }
  /**
   * The namespace URI behind a prefix, for the error message. Naming only the
   * prefix leaves nothing to act on (#88).
   */
  nsURIHint(prefix) {
    const nsURI = this.helper.getURI(prefix);
    return nsURI ? ` (nsURI '${nsURI}')` : "";
  }
  /**
   * Report error
   */
  error(message) {
    const error2 = new Error(`[Line ${this.lineNumber}, Col ${this.columnNumber}] ${message}`);
    this.errors.push(error2);
    console.error(error2.message);
  }
  /**
   * Get errors
   */
  getErrors() {
    return this.errors;
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/xmi/XMLLoad.js
var XMLLoad = class {
  constructor(helper) {
    this.helper = helper || new XMLHelperImpl();
  }
  /**
   * Load resource from string.
   *
   * Returns the namespace URIs the parse could not resolve, so a caller with
   * an asynchronous loading path can fetch them and try again (#88).
   */
  load(resource, xmlString, options) {
    const opts = options || /* @__PURE__ */ new Map();
    const handler = this.makeDefaultHandler(resource, opts);
    const parser = import_sax.default.parser(true, {
      xmlns: true,
      position: true,
      trim: false
    });
    const attribs = new AttributesImpl();
    parser.onprocessinginstruction = (node) => {
      if (node.name === "xml") {
      }
    };
    parser.onopentag = (tag) => {
      attribs.clear();
      const qualifiedTag = tag;
      for (const [key, attr] of Object.entries(qualifiedTag.attributes)) {
        const qualifiedAttr = attr;
        const qName = qualifiedAttr.prefix ? `${qualifiedAttr.prefix}:${qualifiedAttr.local}` : qualifiedAttr.local;
        if (qualifiedAttr.prefix === "xmlns" || qualifiedAttr.name === "xmlns") {
          const prefix = qualifiedAttr.prefix === "xmlns" ? qualifiedAttr.local : "";
          handler.startPrefixMapping(prefix, qualifiedAttr.value);
        }
        attribs.add(qName, qualifiedAttr.local, qualifiedAttr.uri, qualifiedAttr.value);
      }
      handler.lineNumber = parser.line;
      handler.columnNumber = parser.column;
      handler.startElement(qualifiedTag.uri, qualifiedTag.local, qualifiedTag.name, attribs);
    };
    parser.onclosetag = (tagName) => {
      const colonIndex = tagName.indexOf(":");
      const localName = colonIndex >= 0 ? tagName.substring(colonIndex + 1) : tagName;
      handler.endElement("", localName, tagName);
    };
    parser.ontext = (text) => {
      if (text.trim()) {
        handler.characters(text);
      }
    };
    parser.oncdata = (cdata) => {
      handler.characters(cdata);
    };
    parser.onerror = (err) => {
      console.error("XML Parse Error:", err.message);
      handler.error(err.message);
    };
    parser.write(xmlString).close();
    handler.endDocument();
    const handlerErrors = handler.getErrors();
    if (handlerErrors.length > 0 && resource.getErrors) {
      const resourceErrors = resource.getErrors();
      for (const err of handlerErrors) {
        const match = err.message.match(/\[Line\s*(\d+),?\s*Col\s*(\d+)\]\s*(.*)/i);
        if (match) {
          resourceErrors.push({
            message: match[3] || err.message,
            line: parseInt(match[1], 10),
            column: parseInt(match[2], 10)
          });
        } else {
          resourceErrors.push({ message: err.message });
        }
      }
    }
    return handler.getMissingPackages();
  }
  /**
   * Create the default handler for loading
   */
  makeDefaultHandler(resource, options) {
    return new XMLHandler(resource, this.helper, options);
  }
};
var XMILoad = class extends XMLLoad {
  constructor(helper) {
    super(helper || new XMIHelperImpl());
  }
  makeDefaultHandler(resource, options) {
    return new XMIHandler(resource, this.helper, options);
  }
};
var XMIHelperImpl = class extends XMLHelperImpl {
};
var XMIHandler = class extends XMLHandler {
  constructor(resource, helper, options) {
    super(resource, helper, options);
    this.xmiVersion = "2.0";
  }
  recordHeaderInformation() {
    if (this.attribs) {
      const version = this.attribs.getValueByQName("xmi:version");
      if (version) {
        this.xmiVersion = version;
      }
    }
  }
  getXSIType() {
    let type = super.getXSIType();
    if (!type && this.attribs) {
      type = this.attribs.getValueByQName("xmi:type");
    }
    return type;
  }
  handleId(obj, id) {
    if (this.resource && "setID" in this.resource) {
      this.resource.setID(obj, id);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/xmi/XMLSave.js
var OPTION_KEEP_DEFAULT_CONTENT = "KEEP_DEFAULT_CONTENT";
var XMLSave = class {
  constructor(helper) {
    this.declaredNamespaces = /* @__PURE__ */ new Map();
    this.output = [];
    this.indent = 0;
    this.indentString = "  ";
    this.idAttributeName = "id";
    this.keepDefaults = false;
    this.helper = helper || new XMLHelperImpl();
    this.resource = null;
  }
  /**
   * Save resource to string
   */
  save(resource, options) {
    return this.saveObjects(resource, resource.getContents(), options);
  }
  /**
   * Save a specific set of objects using the given resource for reference resolution.
   */
  saveObjects(resource, objects, options) {
    this.resource = resource;
    this.output = [];
    this.declaredNamespaces.clear();
    this.indent = 0;
    this.keepDefaults = options?.get(OPTION_KEEP_DEFAULT_CONTENT) === true;
    if (options) {
      this.helper.setOptions(options);
    }
    this.output.push('<?xml version="1.0" encoding="UTF-8"?>\n');
    const objectArray = Array.isArray(objects) ? objects : [...objects];
    if (objectArray.length > 1) {
      this.saveMultipleRoots(objectArray);
    } else {
      for (const root of objectArray) {
        this.saveObject(root, true);
      }
    }
    return this.output.join("");
  }
  /**
   * Save multiple root objects wrapped in an <xmi:XMI> container element
   */
  saveMultipleRoots(contents) {
    const allPackages = /* @__PURE__ */ new Set();
    for (const root of contents) {
      for (const pkg of this.collectPackages(root)) {
        allPackages.add(pkg);
      }
    }
    this.output.push(`<xmi:XMI`);
    this.output.push(` xmlns:xmi="${XMI_URI}"`);
    this.output.push(` xmi:version="2.0"`);
    this.output.push(` xmlns:xsi="${XSI_URI}"`);
    const writtenPrefixes = /* @__PURE__ */ new Set();
    for (const pkg of allPackages) {
      const nsURI = pkg.getNsURI();
      const prefix = this.getPrefix(pkg);
      if (nsURI && prefix && !writtenPrefixes.has(prefix)) {
        this.output.push(` xmlns:${prefix}="${nsURI}"`);
        this.declaredNamespaces.set(nsURI, prefix);
        writtenPrefixes.add(prefix);
      }
    }
    this.output.push(">\n");
    this.indent++;
    for (const root of contents) {
      this.saveObject(root, false);
    }
    this.indent--;
    this.output.push("</xmi:XMI>\n");
  }
  /**
   * Save a single object
   */
  saveObject(obj, isRoot) {
    const eClass = obj.eClass();
    const ePackage = eClass.getEPackage();
    const prefix = ePackage ? this.getPrefix(ePackage) : "";
    const localName = eClass.getName() || "Object";
    const qName = prefix ? `${prefix}:${localName}` : localName;
    this.writeIndent();
    this.output.push(`<${qName}`);
    if (isRoot) {
      this.writeNamespaces(obj);
    }
    if (!isRoot) {
      this.writeTypeAttribute(obj);
    }
    this.saveID(obj);
    this.writeAttributes(obj);
    const emd = this.helper.getExtendedMetaData();
    const simpleText = this.getSimpleContentText(obj, emd);
    const hasContent = this.hasElementContent(obj);
    if (simpleText !== null) {
      this.output.push(`>${this.escapeXml(simpleText)}`);
      if (hasContent) {
        this.output.push("\n");
        this.indent++;
        this.writeElements(obj);
        this.indent--;
        this.writeIndent();
      }
      this.output.push(`</${qName}>
`);
    } else if (hasContent) {
      this.output.push(">\n");
      this.indent++;
      this.writeElements(obj);
      this.indent--;
      this.writeIndent();
      this.output.push(`</${qName}>
`);
    } else {
      this.output.push("/>\n");
    }
  }
  /**
   * Write xmi:id attribute if the resource tracks an ID for this object
   */
  saveID(obj) {
    const id = this.helper.getID(obj);
    if (id) {
      this.output.push(` ${this.idAttributeName}="${this.escapeXml(id)}"`);
    }
  }
  /**
   * Write namespace declarations
   */
  writeNamespaces(obj) {
    const packages = this.collectPackages(obj);
    this.output.push(` xmlns:xmi="${XMI_URI}"`);
    this.output.push(` xmi:version="2.0"`);
    this.output.push(` xmlns:xsi="${XSI_URI}"`);
    const writtenPrefixes = /* @__PURE__ */ new Set();
    for (const pkg of packages) {
      const nsURI = pkg.getNsURI();
      const prefix = this.getPrefix(pkg);
      if (nsURI && prefix && !writtenPrefixes.has(prefix)) {
        this.output.push(` xmlns:${prefix}="${nsURI}"`);
        this.declaredNamespaces.set(nsURI, prefix);
        writtenPrefixes.add(prefix);
      }
    }
    const emd = this.helper.getExtendedMetaData();
    if (emd) {
      this.collectEMDNamespaces(obj, emd, writtenPrefixes);
    }
  }
  /**
   * Collect and declare additional namespaces from EMD annotations.
   */
  collectEMDNamespaces(obj, emd, writtenPrefixes) {
    const collectFromObject = (o) => {
      const eClass = o.eClass();
      for (const feature of eClass.getEAllStructuralFeatures()) {
        const ns = emd.getNamespace(feature);
        if (ns && !this.declaredNamespaces.has(ns) && ns !== "http://www.w3.org/XML/1998/namespace") {
          const prefix = this.generatePrefix(ns, writtenPrefixes);
          if (prefix) {
            this.output.push(` xmlns:${prefix}="${ns}"`);
            this.declaredNamespaces.set(ns, prefix);
            writtenPrefixes.add(prefix);
          }
        }
      }
      for (const content of o.eContents()) {
        collectFromObject(content);
      }
    };
    collectFromObject(obj);
  }
  /**
   * Generate a namespace prefix for a URI.
   */
  generatePrefix(nsURI, usedPrefixes) {
    const lastSlash = nsURI.lastIndexOf("/");
    let candidate = lastSlash >= 0 ? nsURI.substring(lastSlash + 1) : nsURI;
    candidate = candidate.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    if (!candidate)
      candidate = "ns";
    if (candidate.length > 10)
      candidate = candidate.substring(0, 10);
    if (!usedPrefixes.has(candidate))
      return candidate;
    for (let i = 1; i < 100; i++) {
      const prefixed = `${candidate}${i}`;
      if (!usedPrefixes.has(prefixed))
        return prefixed;
    }
    return null;
  }
  /**
   * Collect all packages used by object tree
   */
  collectPackages(obj) {
    const packages = /* @__PURE__ */ new Set();
    const collectFromObject = (o) => {
      const eClass = o.eClass();
      const pkg = eClass.getEPackage();
      if (pkg) {
        packages.add(pkg);
      }
      this.collectReferencedTypePackages(o, packages);
      for (const content of o.eContents()) {
        collectFromObject(content);
      }
    };
    collectFromObject(obj);
    return packages;
  }
  /**
   * Adds the packages of non-containment reference targets whose actual type
   * differs from the declared one, since those appear as xsi:type in the output.
   */
  collectReferencedTypePackages(obj, packages) {
    const eClass = obj.eClass();
    for (const feature of eClass.getEAllReferences()) {
      if (feature.isContainment() || feature.isTransient()) {
        continue;
      }
      const value = obj.eGet(feature);
      if (value === null || value === void 0) {
        continue;
      }
      const targets = Array.isArray(value) || isEList(value) ? value : [value];
      for (const target of targets) {
        if (target === null || typeof target !== "object" || !("eClass" in target)) {
          continue;
        }
        let actualType = null;
        try {
          actualType = target.eClass() ?? null;
        } catch {
          continue;
        }
        if (!actualType || actualType === feature.getEType()) {
          continue;
        }
        const typePackage = actualType.getEPackage();
        if (typePackage) {
          packages.add(typePackage);
        }
      }
    }
  }
  /**
   * Get prefix for package
   */
  getPrefix(pkg) {
    return pkg.getNsPrefix() || pkg.getName() || "ns";
  }
  /**
   * Write xsi:type attribute if needed
   */
  writeTypeAttribute(obj) {
  }
  /**
   * Write attribute values and non-containment references
   */
  writeAttributes(obj) {
    const eClass = obj.eClass();
    const emd = this.helper.getExtendedMetaData();
    for (const feature of eClass.getEAllStructuralFeatures()) {
      if (feature.isTransient() || feature.isDerived())
        continue;
      if (emd) {
        const emdName = emd.getName(feature);
        if (emdName === ":0")
          continue;
      }
      if (this.isAttribute(feature)) {
        if (emd && emd.getFeatureKind(feature) === ELEMENT_FEATURE)
          continue;
        const attr = feature;
        let value = obj.eGet(attr);
        if (value !== null && value !== void 0) {
          value = this.resolveValue(value, obj);
          if (value !== null && value !== void 0) {
            if (this.mustWriteAsElements(attr, value)) {
              continue;
            }
            if (this.shouldSaveAttribute(obj, attr, value)) {
              const stringValue = this.convertToString(attr, value);
              const attrName = this.getSerializedAttributeName(attr, emd);
              this.output.push(` ${attrName}="${this.escapeXml(stringValue)}"`);
            }
          }
        }
      } else if ("isContainment" in feature) {
        const ref = feature;
        if (!ref.isContainment()) {
          let value = obj.eGet(ref);
          if (value !== null && value !== void 0) {
            const serializedRefName = this.helper.getSerializedFeatureName(ref);
            if (!feature.isMany()) {
              value = this.resolveValue(value, obj);
              if (this.isCrossDocument(value)) {
                continue;
              }
              if (value !== null && value !== void 0) {
                if (typeof value === "string") {
                  this.output.push(` ${serializedRefName}="${this.escapeXml(value)}"`);
                } else if (typeof value === "boolean") {
                  this.output.push(` ${serializedRefName}="${value ? "true" : "false"}"`);
                } else if (typeof value === "number") {
                  this.output.push(` ${serializedRefName}="${String(value)}"`);
                } else {
                  const href = this.getTypePrefixedHref(ref, value);
                  if (href) {
                    this.output.push(` ${serializedRefName}="${this.escapeXml(href)}"`);
                  }
                }
              }
            } else if (Array.isArray(value) || isEList(value)) {
              const sameDocHrefs = [];
              for (const refObj of value) {
                const resolved = this.resolveValue(refObj, obj);
                if (resolved === null || resolved === void 0)
                  continue;
                if (this.isCrossDocument(resolved))
                  continue;
                const href = this.getHref(resolved);
                if (href)
                  sameDocHrefs.push(href);
              }
              if (sameDocHrefs.length > 0) {
                this.output.push(` ${serializedRefName}="${this.escapeXml(sameDocHrefs.join(" "))}"`);
              }
            }
          }
        }
      }
    }
  }
  /**
   * Get href for cross-reference
   */
  getHref(obj) {
    if (isInternalEObject(obj) && obj.eIsProxy()) {
      const proxyURI = obj.eProxyURI();
      if (!proxyURI)
        return null;
      return this.helper.deresolve(proxyURI).toString();
    }
    const intraFragment = this.getIntraResourceFragment(obj);
    if (intraFragment) {
      return intraFragment;
    }
    const resource = obj.eResource?.();
    if (resource) {
      const fragment = resource.getURIFragment(obj);
      if (fragment) {
        if (resource === this.resource) {
          return fragment;
        }
        const uri = resource.getURI();
        if (uri) {
          const full = URI.createURI(`${uri.toString()}#${fragment}`);
          const base = this.resource?.getURI();
          return base ? full.deresolve(base).toString() : full.toString();
        }
        return `#${fragment}`;
      }
    }
    if ("getEContainingClass" in obj && typeof obj.getEContainingClass === "function") {
      const containingClass = obj.getEContainingClass();
      if (containingClass) {
        const pkg = containingClass.getEPackage?.();
        const className = containingClass.getName?.();
        const featureName = obj.getName?.();
        if (pkg && className && featureName) {
          const nsURI = pkg.getNsURI?.();
          if (nsURI) {
            return `${nsURI}#//${className}/${featureName}`;
          }
        }
      }
    }
    if ("getEPackage" in obj && typeof obj.getEPackage === "function") {
      const pkg = obj.getEPackage();
      if (pkg) {
        const nsURI = pkg.getNsURI?.();
        const name = obj.getName?.();
        if (nsURI && name) {
          return `${nsURI}#//${name}`;
        }
      }
    }
    if ("getName" in obj) {
      const name = obj.getName?.();
      if (name) {
        return `//${name}`;
      }
    }
    return null;
  }
  /**
   * For Ecore objects (EClassifier, EStructuralFeature) that lack eResource()
   * because the eContainer chain is not set, walk up the Ecore-specific
   * hierarchy (ePackage/eSuperPackage) to find the root package. If that root
   * is in this.resource, build a hierarchical fragment path like
   * "//service/base/Service" or "//service/base/Service/id".
   */
  getIntraResourceFragment(obj) {
    if (!this.resource)
      return null;
    const pathSegments = [];
    let pkg = null;
    if ("getEContainingClass" in obj && typeof obj.getEContainingClass === "function") {
      const containingClass = obj.getEContainingClass();
      if (!containingClass)
        return null;
      const featureName = obj.getName?.();
      const className = containingClass.getName?.();
      if (!featureName || !className)
        return null;
      pathSegments.push(className, featureName);
      pkg = containingClass.getEPackage?.() ?? null;
    } else if ("getEPackage" in obj && typeof obj.getEPackage === "function") {
      const name = obj.getName?.();
      if (!name)
        return null;
      pathSegments.push(name);
      pkg = obj.getEPackage();
    }
    if (!pkg)
      return null;
    while (pkg) {
      const superPkg = typeof pkg.getESuperPackage === "function" ? pkg.getESuperPackage() : null;
      if (!superPkg)
        break;
      const pkgName = pkg.getName?.();
      if (pkgName)
        pathSegments.unshift(pkgName);
      pkg = superPkg;
    }
    const contents = this.resource.getContents();
    for (const root of contents) {
      if (root === pkg) {
        return "#//" + pathSegments.join("/");
      }
    }
    return null;
  }
  /**
   * Get href with type prefix for cross-document references when the declared
   * type is abstract and differs from the actual type.
   * Java EMF format: "prefix:TypeName URI#fragment"
   */
  getTypePrefixedHref(ref, value) {
    const href = this.getHref(value);
    if (!href)
      return null;
    const valueResource = value.eResource?.();
    if (valueResource && valueResource === this.resource)
      return href;
    if (href.startsWith("/") || href.startsWith("#"))
      return href;
    const declaredType = ref.getEType();
    const actualType = value.eClass();
    if (declaredType && actualType && actualType !== declaredType && "isAbstract" in declaredType && declaredType.isAbstract()) {
      const actualPkg = actualType.getEPackage();
      if (actualPkg) {
        const prefix = this.getPrefix(actualPkg);
        const typeName = actualType.getName();
        if (prefix && typeName) {
          return `${prefix}:${typeName} ${href}`;
        }
      }
    }
    return href;
  }
  /**
   * Check if feature is an attribute (not a reference)
   */
  /**
   * Whether an attribute is written at all.
   *
   * Java EMF asks XMLSaveImpl.shouldSaveFeature():
   *
   *   return o.eIsSet(f) || keepDefaults && f.getDefaultValueLiteral() != null;
   *
   * The first clause is what matters here. "Equal to the default" and "never
   * set" are two different states, and only the second one may be dropped -
   * an attribute that a document explicitly carried has to survive a round
   * trip even where its value happens to match the default (#95).
   *
   * The value comparison stays in front of eIsSet() as the general case, and
   * because the Ecore metamodel classes keep their state in typed fields
   * rather than in the reflective settings map, so eIsSet() reports false for
   * a name that was assigned through setName().
   */
  shouldSaveAttribute(obj, attr, value) {
    let defaultValue = null;
    try {
      defaultValue = attr.getDefaultValue();
    } catch {
    }
    if (value !== defaultValue) {
      return true;
    }
    if (this.keepDefaults && attr.getDefaultValueLiteral() != null) {
      return true;
    }
    return obj.eIsSet(attr);
  }
  /**
   * Whether a multi-valued data type feature has to be written as child
   * elements instead of one whitespace-separated attribute.
   *
   * The attribute form joins the values with a space, so it is only reversible
   * while no value contains whitespace itself and none is empty - otherwise
   * reading it back would split one value into several, or drop it (#75).
   * Java EMF makes the same distinction in XMLSaveImpl.saveDataTypeMany().
   */
  mustWriteAsElements(attr, value) {
    if (!attr.isMany() || !(Array.isArray(value) || isEList(value))) {
      return false;
    }
    for (const item of value) {
      if (item === null || item === void 0) {
        continue;
      }
      const asString = this.convertSingleValueToString(attr, item);
      if (asString.length === 0 || /\s/.test(asString)) {
        return true;
      }
    }
    return false;
  }
  /**
   * Whether the reference target lives outside this resource.
   *
   * EMF decides the serialized form by where the target is, not by the
   * cardinality of the feature: a target in another resource becomes an href
   * child element, one in this document an attribute (#85).
   */
  isCrossDocument(value) {
    if (typeof value === "string") {
      return true;
    }
    if (value === null || typeof value !== "object" || !("eClass" in value)) {
      return false;
    }
    const target = value;
    if (isInternalEObject(target) && target.eIsProxy()) {
      return true;
    }
    const href = this.getHref(target);
    if (!href) {
      return false;
    }
    return href.includes("://") || href.indexOf("#") > 0;
  }
  /**
   * Writes `<feature href="..."/>` for a target in another resource.
   *
   * Carries xsi:type when the actual type differs from the declared one, which
   * is where EMF puts that information - the reader would otherwise instantiate
   * the declared type.
   */
  writeHrefElement(ref, target, original) {
    const href = typeof target === "string" ? target : this.getHref(target);
    if (!href) {
      return;
    }
    const name = this.helper.getSerializedFeatureName(ref);
    const actualType = this.actualTypeOf(target, original);
    let typeAttribute = "";
    if (actualType && actualType !== ref.getEType()) {
      const prefix = this.getPrefix(actualType.getEPackage());
      const typeName = actualType.getName();
      if (prefix && typeName) {
        typeAttribute = ` xsi:type="${prefix}:${typeName}"`;
      }
    }
    this.writeIndent();
    this.output.push(`<${name}${typeAttribute} href="${this.escapeXml(href)}"/>
`);
  }
  /**
   * The type to write as xsi:type, or null when there is nothing to record.
   *
   * An unresolvable proxy comes out of resolveValue() as a plain URI string, so
   * the type has to be read from the original value - the proxy carries the
   * type it was loaded with, which would otherwise be lost on every round trip.
   */
  actualTypeOf(target, original) {
    const candidate = typeof target === "string" ? original : target;
    if (!candidate || typeof candidate !== "object" || !("eClass" in candidate)) {
      return null;
    }
    try {
      return candidate.eClass() ?? null;
    } catch {
      return null;
    }
  }
  isAttribute(feature) {
    return !("isContainment" in feature);
  }
  /**
   * Check if object has element content (containments, multi-valued non-containment refs, or EMD element features)
   */
  hasElementContent(obj) {
    const eClass = obj.eClass();
    const features = eClass.getEAllStructuralFeatures();
    const emd = this.helper.getExtendedMetaData();
    if (emd) {
      for (const feature of features) {
        if (feature.isTransient() || feature.isDerived())
          continue;
        if (!this.isAttribute(feature))
          continue;
        if (emd.getFeatureKind(feature) !== ELEMENT_FEATURE)
          continue;
        const value = obj.eGet(feature);
        if (value !== null && value !== void 0)
          return true;
      }
    }
    for (const feature of features) {
      if (feature.isTransient() || feature.isDerived())
        continue;
      if (!this.isAttribute(feature))
        continue;
      const value = obj.eGet(feature);
      if (value === null || value === void 0)
        continue;
      if (this.mustWriteAsElements(feature, value))
        return true;
    }
    for (const feature of features) {
      if ("isContainment" in feature) {
        const ref = feature;
        if (feature.isTransient())
          continue;
        const value = obj.eGet(ref);
        if (value === null || value === void 0)
          continue;
        if (ref.isContainment()) {
          if ((Array.isArray(value) || isEList(value)) && value.length > 0)
            return true;
          if (!Array.isArray(value) && !isEList(value))
            return true;
        } else if (feature.isMany() && (Array.isArray(value) || isEList(value)) && value.length > 0) {
          for (const refObj of value) {
            const refResource = refObj.eResource?.();
            if (!refResource || refResource !== this.resource) {
              return true;
            }
          }
        } else if (!feature.isMany() && this.isCrossDocument(this.resolveValue(value, obj))) {
          return true;
        }
      }
    }
    return false;
  }
  /**
   * Write element content (containments and multi-valued non-containment references)
   */
  writeElements(obj) {
    const eClass = obj.eClass();
    const emd = this.helper.getExtendedMetaData();
    if (emd) {
      for (const feature of eClass.getEAllStructuralFeatures()) {
        if (feature.isTransient() || feature.isDerived())
          continue;
        if (!this.isAttribute(feature))
          continue;
        const fKind = emd.getFeatureKind(feature);
        if (fKind !== ELEMENT_FEATURE)
          continue;
        const value = obj.eGet(feature);
        if (value === null || value === void 0)
          continue;
        const elemName = this.getSerializedElementName(feature, emd);
        const attr = feature;
        if (feature.isMany() && (Array.isArray(value) || isEList(value))) {
          for (const item of value) {
            if (item !== null && item !== void 0) {
              this.writeIndent();
              const strVal = this.convertSingleValueToString(attr, item);
              this.output.push(`<${elemName}>${this.escapeXml(strVal)}</${elemName}>
`);
            }
          }
        } else {
          this.writeIndent();
          const strVal = this.convertToString(attr, value);
          this.output.push(`<${elemName}>${this.escapeXml(strVal)}</${elemName}>
`);
        }
      }
    }
    for (const feature of eClass.getEAllStructuralFeatures()) {
      if (feature.isTransient() || feature.isDerived())
        continue;
      if (!this.isAttribute(feature))
        continue;
      if (emd && emd.getFeatureKind(feature) === ELEMENT_FEATURE)
        continue;
      const value = obj.eGet(feature);
      if (value === null || value === void 0)
        continue;
      const attr = feature;
      if (!this.mustWriteAsElements(attr, value))
        continue;
      const elemName = this.helper.getSerializedFeatureName(feature);
      for (const item of value) {
        if (item === null || item === void 0)
          continue;
        this.writeIndent();
        const strVal = this.convertSingleValueToString(attr, item);
        this.output.push(`<${elemName}>${this.escapeXml(strVal)}</${elemName}>
`);
      }
    }
    for (const feature of eClass.getEAllStructuralFeatures()) {
      if ("isContainment" in feature) {
        const ref = feature;
        if (feature.isTransient())
          continue;
        const value = obj.eGet(ref);
        if (value === null || value === void 0)
          continue;
        if (ref.isContainment()) {
          if (Array.isArray(value) || isEList(value)) {
            for (const child of value) {
              this.writeElement(ref, child);
            }
          } else {
            this.writeElement(ref, value);
          }
        } else if (feature.isMany() && (Array.isArray(value) || isEList(value)) && value.length > 0) {
          for (const refObj of value) {
            const resolved = this.resolveValue(refObj, obj);
            if (resolved === null || resolved === void 0)
              continue;
            if (!this.isCrossDocument(resolved))
              continue;
            this.writeHrefElement(ref, resolved, refObj);
          }
        } else if (!feature.isMany()) {
          const resolved = this.resolveValue(value, obj);
          if (resolved !== null && resolved !== void 0 && this.isCrossDocument(resolved)) {
            this.writeHrefElement(ref, resolved, value);
          }
        }
      }
    }
  }
  /**
   * Write a single element
   */
  writeElement(feature, value) {
    const emd = this.helper.getExtendedMetaData();
    const featureName = this.getSerializedElementName(feature, emd) || "element";
    this.writeIndent();
    this.output.push(`<${featureName}`);
    const declaredType = feature.getEType();
    const actualType = value.eClass();
    if (declaredType && actualType && actualType !== declaredType) {
      const pkg = actualType.getEPackage();
      const prefix = pkg ? this.getPrefix(pkg) : "";
      const typeName = prefix ? `${prefix}:${actualType.getName()}` : actualType.getName();
      this.output.push(` xsi:type="${typeName}"`);
    }
    this.saveID(value);
    this.writeAttributes(value);
    const simpleText = this.getSimpleContentText(value, emd);
    const hasContent = this.hasElementContent(value);
    if (simpleText !== null) {
      this.output.push(`>${this.escapeXml(simpleText)}`);
      if (hasContent) {
        this.output.push("\n");
        this.indent++;
        this.writeElements(value);
        this.indent--;
        this.writeIndent();
      }
      this.output.push(`</${featureName}>
`);
    } else if (hasContent) {
      this.output.push(">\n");
      this.indent++;
      this.writeElements(value);
      this.indent--;
      this.writeIndent();
      this.output.push(`</${featureName}>
`);
    } else {
      this.output.push("/>\n");
    }
  }
  /**
   * Resolve a value if it's a proxy.
   * Returns the resolved value or the original value if not a proxy or cannot be resolved.
   */
  resolveValue(value, owner) {
    if (value === null || value === void 0) {
      return value;
    }
    if (isInternalEObject(value) && value.eIsProxy()) {
      if ("eResolveProxy" in owner && typeof owner.eResolveProxy === "function") {
        const resolved = owner.eResolveProxy(value);
        if (resolved !== value && !(isInternalEObject(resolved) && resolved.eIsProxy())) {
          return resolved;
        }
      }
      const proxyURI = value.eProxyURI();
      if (proxyURI && this.resource) {
        const resourceSet = this.resource.getResourceSet();
        if (resourceSet) {
          const uriStr = proxyURI.toString();
          const hashIndex = uriStr.indexOf("#");
          if (hashIndex >= 0) {
            const fragment = uriStr.substring(hashIndex + 1);
            let targetResource = this.resource;
            if (hashIndex > 0) {
              const resourceURI = URI.createURI(uriStr.substring(0, hashIndex));
              targetResource = resourceSet.getResource(resourceURI, true) || this.resource;
            }
            if (targetResource) {
              const resolved = targetResource.getEObject(fragment);
              if (resolved) {
                return resolved;
              }
            }
          }
        }
      }
      return proxyURI?.toString() || null;
    }
    return value;
  }
  /**
   * Convert value to string
   */
  convertToString(attr, value) {
    if (value === null || value === void 0)
      return "";
    if (Array.isArray(value) || isEList(value)) {
      const items = [];
      for (const item of value) {
        if (item !== null && item !== void 0) {
          items.push(this.convertSingleValueToString(attr, item));
        }
      }
      return items.join(" ");
    }
    if (isEEnum(attr.getEType())) {
      return this.convertSingleValueToString(attr, value);
    }
    if (typeof value === "string") {
      return value;
    }
    if (typeof value === "boolean") {
      return value ? "true" : "false";
    }
    if (typeof value === "number") {
      return String(value);
    }
    if (value && typeof value === "object" && "eClass" in value) {
      if ("getName" in value && typeof value.getName === "function") {
        return value.getName() || "";
      }
      return "";
    }
    const eType = attr.getEType();
    if (eType && "getEPackage" in eType) {
      const pkg = eType.getEPackage();
      if (pkg) {
        const factory3 = pkg.getEFactoryInstance();
        if (factory3) {
          return factory3.convertToString(eType, value);
        }
      }
    }
    return String(value);
  }
  /**
   * Convert a single value to string (helper for arrays)
   */
  convertSingleValueToString(attr, value) {
    if (value === null || value === void 0)
      return "";
    const isEnum = isEEnum(attr.getEType());
    if (!isEnum) {
      if (typeof value === "string")
        return value;
      if (typeof value === "boolean")
        return value ? "true" : "false";
      if (typeof value === "number")
        return String(value);
    }
    const eType = attr.getEType();
    if (eType && "getEPackage" in eType) {
      const pkg = eType.getEPackage();
      if (pkg) {
        const factory3 = pkg.getEFactoryInstance();
        if (factory3) {
          return factory3.convertToString(eType, value);
        }
      }
    }
    return String(value);
  }
  /**
   * Get the text content for a simple-content class, or null if not applicable.
   */
  getSimpleContentText(obj, emd) {
    if (!emd)
      return null;
    const eClass = obj.eClass();
    if (emd.getContentKind(eClass) !== SIMPLE_CONTENT)
      return null;
    const simpleFeature = emd.getSimpleContentFeature(eClass);
    if (!simpleFeature)
      return null;
    const value = obj.eGet(simpleFeature);
    if (value === null || value === void 0)
      return null;
    if (typeof value === "string")
      return value;
    if (typeof value === "boolean")
      return value ? "true" : "false";
    if (typeof value === "number")
      return String(value);
    return String(value);
  }
  /**
   * Get the serialized attribute name, including namespace prefix if EMD specifies one.
   */
  getSerializedAttributeName(feature, emd) {
    if (emd) {
      const ns = emd.getNamespace(feature);
      const name = emd.getName(feature) ?? feature.getName() ?? "";
      if (ns) {
        const prefix = this.getNamespacePrefix(ns);
        if (prefix) {
          return `${prefix}:${name}`;
        }
      }
      if (name && !name.startsWith(":")) {
        return name;
      }
    }
    return this.helper.getSerializedFeatureName(feature);
  }
  /**
   * Get the serialized element name, including namespace prefix if EMD specifies one.
   */
  getSerializedElementName(feature, emd) {
    if (emd) {
      const ns = emd.getNamespace(feature);
      const name = emd.getName(feature) ?? feature.getName() ?? "";
      if (ns) {
        const prefix = this.getNamespacePrefix(ns);
        if (prefix) {
          return `${prefix}:${name}`;
        }
      }
      if (name && !name.startsWith(":")) {
        return name;
      }
    }
    return this.helper.getSerializedFeatureName(feature);
  }
  /**
   * Get or create a namespace prefix for the given URI.
   */
  getNamespacePrefix(nsURI) {
    const existing = this.declaredNamespaces.get(nsURI);
    if (existing)
      return existing;
    if (nsURI === "http://www.w3.org/XML/1998/namespace")
      return "xml";
    return null;
  }
  /**
   * Escape XML special characters
   */
  escapeXml(str2) {
    return str2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }
  /**
   * Write indentation
   */
  writeIndent() {
    for (let i = 0; i < this.indent; i++) {
      this.output.push(this.indentString);
    }
  }
};
var XMISave = class extends XMLSave {
  constructor(helper) {
    super(helper);
    this.idAttributeName = "xmi:id";
  }
  writeNamespaces(obj) {
    super.writeNamespaces(obj);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/xmi/XMLResource.js
var XMLResource = class extends BasicResource {
  constructor(uri) {
    super(uri);
    this.idToEObjectMap = /* @__PURE__ */ new Map();
    this.eObjectToIDMap = /* @__PURE__ */ new Map();
    this.missingPackages = [];
    this.xmlHelper = this.createXMLHelper();
  }
  createXMLHelper() {
    return new XMLHelperImpl(this);
  }
  /**
   * Get EObject by ID
   */
  getEObject(uriFragment) {
    const byId = this.idToEObjectMap.get(uriFragment);
    if (byId) {
      return byId;
    }
    return super.getEObject(uriFragment);
  }
  /**
   * Get URI fragment for an object
   */
  getURIFragment(eObject) {
    const id = this.eObjectToIDMap.get(eObject);
    if (id) {
      return id;
    }
    return super.getURIFragment(eObject);
  }
  /**
   * Set ID for an object
   */
  setID(eObject, id) {
    if (id) {
      this.idToEObjectMap.set(id, eObject);
      this.eObjectToIDMap.set(eObject, id);
    }
  }
  /**
   * Get ID for an object
   */
  getID(eObject) {
    return this.eObjectToIDMap.get(eObject) ?? null;
  }
  /**
   * Clear ID maps
   */
  clearIdMaps() {
    this.idToEObjectMap.clear();
    this.eObjectToIDMap.clear();
  }
  /**
   * Load resource using URIConverter if available, otherwise no-op.
   * For direct string loading, use loadFromString().
   */
  async load(options) {
    const rs = this.getResourceSet();
    const converter = rs?.getURIConverter();
    const uri = this.getURI();
    if (converter && uri) {
      try {
        const stream = await converter.createInputStream(uri);
        const content = await streamToString(stream);
        await this.loadFromStringAsync(content, options);
      } catch (err) {
        this.loaded = true;
      }
    } else {
      this.loaded = true;
    }
  }
  /**
   * Load from XML string
   */
  loadFromString(xmlString, options) {
    this.clearIdMaps();
    const opts = options || /* @__PURE__ */ new Map();
    const loader = this.createXMLLoad();
    this.missingPackages = loader.load(this, xmlString, opts);
    this.loaded = true;
  }
  /**
   * Load from XML string, fetching packages the document needs and the
   * registry does not have (#88).
   *
   * Java EMF loads them while parsing, inside getPackageForURI(), which
   * blocking IO allows. Here the URI converter is asynchronous, so the parse
   * records what it could not resolve, those packages are loaded through the
   * resource set, and the document is parsed once more. Without a resource
   * set, or where nothing could be loaded, this behaves like loadFromString().
   */
  async loadFromStringAsync(xmlString, options) {
    this.loadFromString(xmlString, options);
    if (this.missingPackages.length === 0) {
      return;
    }
    if (await this.resolveMissingPackages()) {
      this.unload();
      this.loadFromString(xmlString, options);
    }
  }
  /**
   * The namespace URIs the last parse could not resolve.
   */
  getMissingPackages() {
    return [...this.missingPackages];
  }
  /**
   * Load the packages the last parse was missing and register them.
   * Returns whether anything was gained, i.e. whether parsing again is worth it.
   */
  async resolveMissingPackages() {
    const resourceSet = this.getResourceSet();
    if (!resourceSet) {
      return false;
    }
    const registry = resourceSet.getPackageRegistry();
    let resolvedAny = false;
    for (const missing of this.missingPackages) {
      if (registry.getEPackage(missing.nsURI)) {
        resolvedAny = true;
        continue;
      }
      const ePackage = await this.loadPackage(resourceSet, missing);
      if (ePackage) {
        registry.set(ePackage.getNsURI() || missing.nsURI, ePackage);
        resolvedAny = true;
      }
    }
    return resolvedAny;
  }
  /**
   * Fetch one package through the resource set, from where xsi:schemaLocation
   * says it is or from the namespace URI itself - which is what Java EMF
   * treats a nsURI as: an ordinary resource URI the URI converter can answer.
   */
  async loadPackage(resourceSet, missing) {
    const uri = URI.createURI(missing.location);
    const fragment = uri.fragment();
    const trimmed = fragment ? uri.trimFragment() : uri;
    const wasKnown = resourceSet.getResource(trimmed, false) !== null;
    let resource;
    try {
      resource = typeof resourceSet.getResourceAsync === "function" ? await resourceSet.getResourceAsync(trimmed, true) : resourceSet.getResource(trimmed, true);
    } catch {
      return null;
    }
    if (!resource) {
      return null;
    }
    const content = fragment ? resource.getEObject(fragment) : firstPackageOf2(resource.getContents());
    if (isEPackage(content)) {
      return content;
    }
    if (!wasKnown) {
      resourceSet.getResources().remove(resource);
    }
    return null;
  }
  /**
   * Create the XML loader
   */
  createXMLLoad() {
    return new XMLLoad(this.xmlHelper);
  }
  /**
   * Create the XML saver
   */
  createXMLSave() {
    return new XMLSave(this.xmlHelper);
  }
  /**
   * Save to XML string
   */
  saveToString(options) {
    const opts = options || /* @__PURE__ */ new Map();
    const saver = this.createXMLSave();
    return saver.save(this, opts);
  }
  /**
   * Save a subset of objects to XML string.
   * Uses this resource's context (IDs, reference resolution) but only
   * serializes the given objects as root elements.
   */
  saveContents(objects, options) {
    const opts = options || /* @__PURE__ */ new Map();
    const saver = this.createXMLSave();
    return saver.saveObjects(this, objects, opts);
  }
  /**
   * Unload resource
   */
  unload() {
    super.unload();
    this.clearIdMaps();
  }
};
var XMIResource = class extends XMLResource {
  createXMLLoad() {
    return new XMILoad(this.xmlHelper);
  }
  createXMLSave() {
    return new XMISave(this.xmlHelper);
  }
};
function firstPackageOf2(contents) {
  for (const content of contents) {
    if (isEPackage(content)) {
      return content;
    }
  }
  return null;
}
async function streamToString(stream) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let result = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done)
      break;
    result += decoder.decode(value, { stream: true });
  }
  result += decoder.decode();
  return result;
}
var XMLResourceFactory = class {
  createResource(uri) {
    return new XMLResource(uri);
  }
};
var XMIResourceFactory = class {
  createResource(uri) {
    return new XMIResource(uri);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/xmi/index.js
var extensionMap = Resource.INSTANCE_FACTORY_REGISTRY.getExtensionToFactoryMap();
if (!extensionMap.has("xml")) {
  extensionMap.set("xml", new XMLResourceFactory());
}
if (!extensionMap.has("xmi")) {
  extensionMap.set("xmi", new XMIResourceFactory());
}
if (!extensionMap.has("ecore")) {
  extensionMap.set("ecore", new XMIResourceFactory());
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/json/JSONLoad.js
var JSONLoad = class {
  constructor() {
    this.forwardReferences = [];
    this.errors = [];
  }
  /**
   * Load a JSON string into the resource.
   */
  load(resource, jsonString, options) {
    this.resource = resource;
    this.packageRegistry = resource.getResourceSet()?.getPackageRegistry() || EPackageRegistry.INSTANCE;
    this.forwardReferences = [];
    this.errors = [];
    let json;
    try {
      json = JSON.parse(jsonString);
    } catch (e) {
      this.error(`Invalid JSON: ${e instanceof Error ? e.message : String(e)}`);
      return;
    }
    if (Array.isArray(json)) {
      for (const item of json) {
        const obj = this.loadObject(item);
        if (obj) {
          resource.getContents().push(obj);
        }
      }
    } else if (json && typeof json === "object") {
      const obj = this.loadObject(json);
      if (obj) {
        resource.getContents().push(obj);
      }
    }
    this.handleForwardReferences();
  }
  /**
   * Load a single JSON object into an EObject.
   */
  loadObject(json, expectedType) {
    const eClass = this.resolveEClass(json, expectedType);
    if (!eClass) {
      this.error(`Cannot determine type for object: ${JSON.stringify(json).substring(0, 100)}`);
      return null;
    }
    const pkg = eClass.getEPackage();
    if (!pkg) {
      this.error(`No package for class '${eClass.getName()}'`);
      return null;
    }
    const factory3 = pkg.getEFactoryInstance();
    const obj = factory3.create(eClass);
    for (const [key, value] of Object.entries(json)) {
      if (key === "eClass")
        continue;
      if (value === null || value === void 0)
        continue;
      const feature = eClass.getEStructuralFeature(key);
      if (!feature) {
        this.error(`Unknown feature '${key}' for type '${eClass.getName()}'`);
        continue;
      }
      if (this.isAttribute(feature)) {
        this.loadAttribute(obj, feature, value);
      } else {
        const ref = feature;
        if (ref.isContainment()) {
          this.loadContainment(obj, ref, value);
        } else {
          this.loadCrossReference(obj, ref, value);
        }
      }
    }
    return obj;
  }
  /**
   * Resolve the EClass for a JSON object.
   * Uses `eClass` property if present, otherwise falls back to expectedType.
   */
  resolveEClass(json, expectedType) {
    const eClassURI = json["eClass"];
    if (eClassURI) {
      return this.resolveType(eClassURI);
    }
    return expectedType || null;
  }
  /**
   * Resolve an eClass type URI (`nsURI#//ClassName`) to an EClass.
   */
  resolveType(eClassURI) {
    const hashIndex = eClassURI.indexOf("#");
    if (hashIndex < 0) {
      this.error(`Invalid eClass URI (no '#'): ${eClassURI}`);
      return null;
    }
    const nsURI = eClassURI.substring(0, hashIndex);
    let fragment = eClassURI.substring(hashIndex + 1);
    while (fragment.startsWith("/")) {
      fragment = fragment.substring(1);
    }
    const pkg = this.packageRegistry.getEPackage(nsURI);
    if (!pkg) {
      this.error(`Package not found for nsURI: ${nsURI}`);
      return null;
    }
    const classifier = pkg.getEClassifier(fragment);
    if (!classifier) {
      this.error(`Classifier '${fragment}' not found in package '${nsURI}'`);
      return null;
    }
    if (!("getESuperTypes" in classifier)) {
      this.error(`'${fragment}' is not an EClass`);
      return null;
    }
    return classifier;
  }
  /**
   * Load an attribute value.
   */
  loadAttribute(obj, attr, value) {
    if (attr.isMany()) {
      const items = Array.isArray(value) ? value : [value];
      const list2 = obj.eGet(attr);
      if (list2 && (Array.isArray(list2) || isEList(list2))) {
        for (const item of items) {
          list2.push(this.convertAttributeValue(attr, item));
        }
      } else {
        obj.eSet(attr, items.map((v) => this.convertAttributeValue(attr, v)));
      }
    } else {
      obj.eSet(attr, this.convertAttributeValue(attr, value));
    }
  }
  /**
   * Convert a JSON value to the appropriate attribute type using EFactory.createFromString.
   */
  convertAttributeValue(attr, value) {
    if (value === null || value === void 0)
      return null;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      if (typeof value === "string") {
        const eType = attr.getEType();
        if (eType && "getEPackage" in eType) {
          const pkg = eType.getEPackage();
          if (pkg) {
            const factory3 = pkg.getEFactoryInstance();
            if (factory3) {
              try {
                return factory3.createFromString(eType, value);
              } catch {
              }
            }
          }
        }
      }
      return value;
    }
    return value;
  }
  /**
   * Load a containment reference value (nested objects).
   */
  loadContainment(obj, ref, value) {
    const expectedType = ref.getEType() && "getESuperTypes" in ref.getEType() ? ref.getEType() : void 0;
    if (ref.isMany()) {
      const items = Array.isArray(value) ? value : [value];
      const list2 = obj.eGet(ref);
      for (const item of items) {
        if (item && typeof item === "object") {
          const child = this.loadObject(item, expectedType);
          if (child) {
            if (list2 && (Array.isArray(list2) || isEList(list2))) {
              list2.push(child);
            }
          }
        }
      }
    } else {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        const child = this.loadObject(value, expectedType);
        if (child) {
          obj.eSet(ref, child);
        }
      }
    }
  }
  /**
   * Load a cross-reference value (`{ "$ref": "uri#fragment" }`).
   */
  loadCrossReference(obj, ref, value) {
    if (ref.isMany()) {
      const items = Array.isArray(value) ? value : [value];
      for (const item of items) {
        if (item && typeof item === "object" && "$ref" in item) {
          this.forwardReferences.push({
            object: obj,
            feature: ref,
            value: item["$ref"]
          });
        }
      }
    } else {
      if (value && typeof value === "object" && "$ref" in value) {
        this.forwardReferences.push({
          object: obj,
          feature: ref,
          value: value["$ref"]
        });
      }
    }
  }
  /**
   * Resolve all forward references collected during loading.
   */
  handleForwardReferences() {
    for (const fwdRef of this.forwardReferences) {
      const resolved = this.resolveReference(fwdRef.value);
      if (resolved) {
        this.setReferenceValue(fwdRef.object, fwdRef.feature, resolved);
      } else {
        const proxy = this.createProxy(fwdRef.feature, fwdRef.value);
        if (proxy) {
          this.setReferenceValue(fwdRef.object, fwdRef.feature, proxy);
        } else {
          this.error(`Unresolved reference: ${fwdRef.value}`);
        }
      }
    }
    this.forwardReferences = [];
  }
  /**
   * Set a reference value on an object (handles single and multi-valued).
   */
  setReferenceValue(obj, feature, value) {
    if (feature.isMany()) {
      const list2 = obj.eGet(feature);
      if (list2 && (Array.isArray(list2) || isEList(list2))) {
        list2.push(value);
      }
    } else {
      obj.eSet(feature, value);
    }
  }
  /**
   * Resolve a $ref URI to an EObject.
   */
  resolveReference(ref) {
    const hashIndex = ref.indexOf("#");
    if (hashIndex > 0) {
      const baseURI = ref.substring(0, hashIndex);
      const fragment = ref.substring(hashIndex + 1);
      const currentURI = this.resource.getURI();
      if (currentURI && currentURI.toString() === baseURI) {
        return this.resource.getEObject(fragment);
      }
      const ePackage = this.packageRegistry.getEPackage(baseURI);
      if (ePackage) {
        return this.resolveFragmentInPackage(ePackage, fragment);
      }
      const resourceSet = this.resource.getResourceSet();
      if (resourceSet) {
        const uri = URI.createURI(baseURI);
        const externalResource = resourceSet.getResource(uri, true);
        if (externalResource) {
          return externalResource.getEObject(fragment);
        }
      }
      return null;
    }
    if (ref.startsWith("#")) {
      return this.resource.getEObject(ref.substring(1));
    }
    if (ref.startsWith("/")) {
      return this.resource.getEObject(ref);
    }
    return this.resource.getEObject(ref);
  }
  /**
   * Resolve a fragment path within an EPackage.
   */
  resolveFragmentInPackage(ePackage, fragment) {
    let path = fragment;
    while (path.startsWith("/")) {
      path = path.substring(1);
    }
    if (!path) {
      return ePackage;
    }
    const segments = path.split("/");
    const classifier = resolveClassifierInPackage(ePackage, path);
    if (classifier) {
      return classifier;
    }
    if (segments.length >= 2) {
      let currentPkg = ePackage;
      for (let i = 0; i < segments.length - 2; i++) {
        const subPackages = currentPkg.getESubpackages();
        let found = null;
        for (let j = 0; j < subPackages.length; j++) {
          if (subPackages.get(j).getName() === segments[i]) {
            found = subPackages.get(j);
            break;
          }
        }
        if (!found)
          return null;
        currentPkg = found;
      }
      const classifierName = segments[segments.length - 2];
      const eClassifier = currentPkg.getEClassifier(classifierName);
      if (eClassifier && "getEStructuralFeature" in eClassifier) {
        const feature = eClassifier.getEStructuralFeature(segments[segments.length - 1]);
        if (feature) {
          return feature;
        }
      }
    }
    return null;
  }
  /**
   * Create a proxy for an unresolved reference.
   */
  createProxy(feature, uriValue) {
    let proxyURI;
    const hashIndex = uriValue.indexOf("#");
    if (hashIndex > 0) {
      proxyURI = URI.createURI(uriValue);
    } else if (hashIndex === 0) {
      const resourceURI = this.resource.getURI();
      if (resourceURI) {
        proxyURI = URI.createURI(resourceURI.toString() + uriValue);
      } else {
        proxyURI = URI.createURI(uriValue);
      }
    } else {
      const resourceURI = this.resource.getURI();
      if (resourceURI) {
        proxyURI = URI.createURI(resourceURI.toString() + "#" + uriValue);
      } else {
        proxyURI = URI.createURI("#" + uriValue);
      }
    }
    const eType = feature.getEType();
    const eClass = eType && "getESuperTypes" in eType ? eType : null;
    const proxy = this.createProxyInstance(eClass, proxyURI);
    proxy.eSetResource(this.resource);
    return proxy;
  }
  /**
   * Builds the object that stands in for an unresolved reference, through the
   * factory of the expected type - as Java EMF does, and as the XMI loader
   * does since #104. A stand-in that is a real instance of its type keeps
   * answering the methods of that type instead of failing with a TypeError.
   */
  createProxyInstance(eClass, proxyURI) {
    if (eClass) {
      try {
        const factory3 = eClass.getEPackage()?.getEFactoryInstance();
        const instance = factory3?.create(eClass);
        if (instance && isInternalEObject(instance)) {
          instance.eSetProxyURI(proxyURI);
          return instance;
        }
      } catch {
      }
    }
    return new EProxyImpl(proxyURI, eClass || void 0);
  }
  /**
   * Check if a feature is an EAttribute (not an EReference).
   */
  isAttribute(feature) {
    return !("isContainment" in feature);
  }
  /**
   * Report an error.
   */
  error(message) {
    this.errors.push(new Error(message));
  }
  /**
   * Get accumulated errors.
   */
  getErrors() {
    return this.errors;
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/json/JSONSave.js
var OPTION_SERIALIZE_TYPE = "SERIALIZE_TYPE";
var OPTION_INDENT = "INDENT";
var SERIALIZE_TYPE_ALWAYS = "always";
var SERIALIZE_TYPE_POLYMORPHIC = "polymorphic";
var JSONSave = class {
  constructor() {
    this.serializeType = SERIALIZE_TYPE_POLYMORPHIC;
    this.indent = 2;
  }
  /**
   * Serialize resource contents to JSON string.
   */
  save(resource, options) {
    this.resource = resource;
    if (options) {
      if (options.has(OPTION_SERIALIZE_TYPE)) {
        this.serializeType = options.get(OPTION_SERIALIZE_TYPE);
      }
      if (options.has(OPTION_INDENT)) {
        this.indent = options.get(OPTION_INDENT);
      }
    }
    const contents = resource.getContents();
    if (contents.size() === 0) {
      return "{}";
    }
    if (contents.size() === 1) {
      const obj = this.saveObject(contents.get(0), void 0, true);
      return JSON.stringify(obj, null, this.indent);
    }
    const arr = [];
    for (const root of contents) {
      arr.push(this.saveObject(root, void 0, true));
    }
    return JSON.stringify(arr, null, this.indent);
  }
  /**
   * Convert an EObject to a plain JS object for JSON serialization.
   */
  saveObject(obj, feature, isRoot = false) {
    const result = {};
    const eClass = obj.eClass();
    if (this.shouldSaveType(obj, feature, isRoot)) {
      result["eClass"] = this.getEClassURI(eClass);
    }
    for (const feat of eClass.getEAllStructuralFeatures()) {
      if (feat.isTransient() || feat.isDerived())
        continue;
      const value = obj.eGet(feat);
      if (value === null || value === void 0)
        continue;
      if (this.isAttribute(feat)) {
        this.saveAttribute(result, obj, feat, value);
      } else {
        const ref = feat;
        if (ref.isContainment()) {
          this.saveContainment(result, obj, ref, value);
        } else {
          this.saveCrossReference(result, obj, ref, value);
        }
      }
    }
    return result;
  }
  /**
   * Serialize an attribute value.
   */
  saveAttribute(result, obj, attr, value) {
    try {
      const defaultValue = attr.getDefaultValue();
      if (value === defaultValue)
        return;
    } catch {
    }
    const name = attr.getName();
    if (attr.isMany()) {
      const items = Array.isArray(value) || isEList(value) ? [...value] : [value];
      if (items.length === 0)
        return;
      result[name] = items.map((v) => this.convertAttributeValue(attr, v));
    } else {
      result[name] = this.convertAttributeValue(attr, value);
    }
  }
  /**
   * Convert a single attribute value to a JSON-compatible value.
   */
  convertAttributeValue(attr, value) {
    if (value === null || value === void 0)
      return null;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      return value;
    }
    const eType = attr.getEType();
    if (eType && "getEPackage" in eType) {
      const pkg = eType.getEPackage();
      if (pkg) {
        const factory3 = pkg.getEFactoryInstance();
        if (factory3) {
          return factory3.convertToString(eType, value);
        }
      }
    }
    return String(value);
  }
  /**
   * Serialize a containment reference.
   * Proxies inside containment are serialized as `{ "$ref": "uri" }` (emfjson-jackson convention).
   */
  saveContainment(result, obj, ref, value) {
    const name = ref.getName();
    if (ref.isMany()) {
      const items = Array.isArray(value) || isEList(value) ? [...value] : [value];
      if (items.length === 0)
        return;
      result[name] = items.map((child) => this.saveContainedChild(child, ref));
    } else {
      result[name] = this.saveContainedChild(value, ref);
    }
  }
  /**
   * Serialize a single contained child. Proxies become `{ "$ref": "..." }`.
   */
  saveContainedChild(child, ref) {
    if (isInternalEObject(child) && child.eIsProxy()) {
      const href = child.eProxyURI()?.toString();
      if (href) {
        return { "$ref": href };
      }
    }
    return this.saveObject(child, ref);
  }
  /**
   * Serialize a cross-reference (non-containment) as `{ "$ref": "uri#fragment" }`.
   */
  saveCrossReference(result, obj, ref, value) {
    const name = ref.getName();
    if (ref.isMany()) {
      const items = Array.isArray(value) || isEList(value) ? [...value] : [value];
      if (items.length === 0)
        return;
      const refs = [];
      for (const item of items) {
        const href = this.getHref(item);
        if (href) {
          refs.push({ "$ref": href });
        }
      }
      if (refs.length > 0) {
        result[name] = refs;
      }
    } else {
      const href = this.getHref(value);
      if (href) {
        result[name] = { "$ref": href };
      }
    }
  }
  /**
   * Determine whether the eClass type URI should be written.
   */
  shouldSaveType(obj, feature, isRoot = false) {
    if (this.serializeType === SERIALIZE_TYPE_ALWAYS) {
      return true;
    }
    if (isRoot) {
      return true;
    }
    if (feature && "isContainment" in feature) {
      const ref = feature;
      const declaredType = ref.getEType();
      const actualType = obj.eClass();
      if (declaredType && actualType && declaredType !== actualType) {
        return true;
      }
      return false;
    }
    return false;
  }
  /**
   * Get the emfjson-style type URI for an EClass: `nsURI#//ClassName`
   */
  getEClassURI(eClass) {
    const pkg = eClass.getEPackage();
    const nsURI = pkg?.getNsURI();
    const name = eClass.getName();
    if (nsURI && name) {
      return `${nsURI}#//${name}`;
    }
    return name || "Unknown";
  }
  /**
   * Get href for a cross-referenced object.
   * Reuses the pattern from XMLSave.getHref().
   */
  getHref(obj) {
    if (isInternalEObject(obj) && obj.eIsProxy()) {
      const proxyURI = obj.eProxyURI();
      return proxyURI?.toString() || null;
    }
    const resource = obj.eResource?.();
    if (resource) {
      const fragment = resource.getURIFragment(obj);
      const uri = resource.getURI();
      if (uri && fragment) {
        return `${uri.toString()}#${fragment}`;
      }
      if (fragment) {
        return `#${fragment}`;
      }
    }
    if ("getEContainingClass" in obj && typeof obj.getEContainingClass === "function") {
      const containingClass = obj.getEContainingClass();
      if (containingClass) {
        const pkg = containingClass.getEPackage?.();
        const className = containingClass.getName?.();
        const featureName = obj.getName?.();
        if (pkg && className && featureName) {
          const nsURI = pkg.getNsURI?.();
          if (nsURI) {
            return `${nsURI}#//${className}/${featureName}`;
          }
        }
      }
    }
    if ("getEPackage" in obj && typeof obj.getEPackage === "function") {
      const pkg = obj.getEPackage();
      if (pkg) {
        const nsURI = pkg.getNsURI?.();
        const name = obj.getName?.();
        if (nsURI && name) {
          return `${nsURI}#//${name}`;
        }
      }
    }
    if ("getName" in obj) {
      const name = obj.getName?.();
      if (name) {
        return `//${name}`;
      }
    }
    return null;
  }
  /**
   * Check if a feature is an EAttribute (not an EReference).
   */
  isAttribute(feature) {
    return !("isContainment" in feature);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/json/JSONResource.js
var JSONResource = class extends BasicResource {
  constructor(uri) {
    super(uri);
    this.idToEObjectMap = /* @__PURE__ */ new Map();
    this.eObjectToIDMap = /* @__PURE__ */ new Map();
  }
  /**
   * Get EObject by ID or path fragment.
   */
  getEObject(uriFragment) {
    const byId = this.idToEObjectMap.get(uriFragment);
    if (byId) {
      return byId;
    }
    return super.getEObject(uriFragment);
  }
  /**
   * Get URI fragment for an object.
   */
  getURIFragment(eObject) {
    const id = this.eObjectToIDMap.get(eObject);
    if (id) {
      return id;
    }
    return super.getURIFragment(eObject);
  }
  /**
   * Set ID for an object.
   */
  setID(eObject, id) {
    if (id) {
      this.idToEObjectMap.set(id, eObject);
      this.eObjectToIDMap.set(eObject, id);
    }
  }
  /**
   * Get ID for an object.
   */
  getID(eObject) {
    return this.eObjectToIDMap.get(eObject) ?? null;
  }
  clearIdMaps() {
    this.idToEObjectMap.clear();
    this.eObjectToIDMap.clear();
  }
  /**
   * Load from a JSON string.
   */
  loadFromString(jsonString, options) {
    this.clearIdMaps();
    const opts = options || /* @__PURE__ */ new Map();
    const loader = this.createJSONLoad();
    loader.load(this, jsonString, opts);
    const loaderErrors = loader.getErrors();
    if (loaderErrors.length > 0) {
      const resourceErrors = this.getErrors();
      for (const err of loaderErrors) {
        resourceErrors.push({ message: err.message });
      }
    }
    this.loaded = true;
  }
  /**
   * Save to a JSON string.
   */
  saveToString(options) {
    const opts = options || /* @__PURE__ */ new Map();
    const saver = this.createJSONSave();
    return saver.save(this, opts);
  }
  /**
   * Create the JSON loader.
   */
  createJSONLoad() {
    return new JSONLoad();
  }
  /**
   * Create the JSON saver.
   */
  createJSONSave() {
    return new JSONSave();
  }
  /**
   * Unload resource.
   */
  unload() {
    super.unload();
    this.clearIdMaps();
  }
};
var JSONResourceFactory = class {
  createResource(uri) {
    return new JSONResource(uri);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/json/index.js
var extensionMap2 = Resource.INSTANCE_FACTORY_REGISTRY.getExtensionToFactoryMap();
if (!extensionMap2.has("json")) {
  extensionMap2.set("json", new JSONResourceFactory());
}

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/util/Diagnostic.js
var BasicDiagnostic = class {
  constructor(severity, source, message, data = []) {
    this.children = [];
    this.severity = severity;
    this.source = source;
    this.message = message;
    this.data = data;
  }
  getSeverity() {
    return this.severity;
  }
  getMessage() {
    return this.message;
  }
  getSource() {
    return this.source;
  }
  getChildren() {
    return this.children;
  }
  getData() {
    return this.data;
  }
  add(child) {
    this.children.push(child);
    if (child.getSeverity() > this.severity) {
      this.severity = child.getSeverity();
    }
  }
};
BasicDiagnostic.OK_INSTANCE = new BasicDiagnostic(0, "", "OK");

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/util/EValidator.js
var EValidatorRegistry = class {
  constructor() {
    this.validators = /* @__PURE__ */ new Map();
  }
  getValidator(nsURI) {
    return this.validators.get(nsURI) ?? null;
  }
  setValidator(nsURI, validator) {
    this.validators.set(nsURI, validator);
  }
};
EValidatorRegistry.INSTANCE = new EValidatorRegistry();
var Diagnostician = class {
  constructor(registry) {
    this.registry = registry ?? EValidatorRegistry.INSTANCE;
  }
  validate(eObject) {
    const diagnostic = new BasicDiagnostic(0, "org.eclipse.emf.ecore", `Diagnosis of ${this.getObjectLabel(eObject)}`, [eObject]);
    this.doValidate(eObject, diagnostic);
    this.validateContents(eObject, diagnostic);
    return diagnostic;
  }
  doValidate(eObject, diagnostic) {
    const eClass = eObject.eClass();
    const pkg = eClass?.getEPackage();
    if (!pkg)
      return;
    const nsURI = pkg.getNsURI();
    if (!nsURI)
      return;
    const validator = this.registry.getValidator(nsURI);
    if (validator) {
      validator.validate(eObject, diagnostic);
    }
  }
  validateContents(eObject, diagnostic) {
    for (const child of eObject.eContents()) {
      const childDiagnostic = this.validate(child);
      if (childDiagnostic.getSeverity() !== 0) {
        diagnostic.add(childDiagnostic);
      }
    }
  }
  getObjectLabel(eObject) {
    const eClass = eObject.eClass?.();
    const name = eClass?.getName() ?? "EObject";
    if ("getName" in eObject && typeof eObject.getName === "function") {
      const objName = eObject.getName();
      if (objName)
        return `${name} '${objName}'`;
    }
    return name;
  }
};
Diagnostician.INSTANCE = new Diagnostician();

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/ecore/EcoreRegistry.js
var EcoreClassRegistry = class {
  constructor() {
    this._getEcorePackage = null;
  }
  /**
   * Register the getEcorePackage function
   */
  register(getEcorePackage2) {
    this._getEcorePackage = getEcorePackage2;
  }
  /**
   * Get the EClass for EObject
   */
  getEObjectClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEObjectClass();
  }
  /**
   * Get the EClass for EClass
   */
  getEClassClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEClassClass();
  }
  /**
   * Get the EClass for EPackage
   */
  getEPackageClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEPackageClass();
  }
  /**
   * Get the EClass for EFactory
   */
  getEFactoryClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEFactoryClass();
  }
  /**
   * Get the EClass for EAttribute
   */
  getEAttributeClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEAttributeClass();
  }
  /**
   * Get the EClass for EReference
   */
  getEReferenceClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEReferenceClass();
  }
  /**
   * Get the EClass for EStructuralFeature
   */
  getEStructuralFeatureClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEStructuralFeatureClass();
  }
  /**
   * Get the EClass for EDataType
   */
  getEDataTypeClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEDataTypeClass();
  }
  /**
   * Get the EClass for EOperation
   */
  getEOperationClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEOperationClass();
  }
  /**
   * Get the EClass for EParameter
   */
  getEParameterClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEParameterClass();
  }
  /**
   * Get the EClass for EGenericType
   */
  getEGenericTypeClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEGenericTypeClass();
  }
  /**
   * Get the EClass for ETypeParameter
   */
  getETypeParameterClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getETypeParameterClass();
  }
  /**
   * Get the EClass for EAnnotation
   */
  getEAnnotationClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEAnnotationClass();
  }
  /**
   * Get the EClass for EStringToStringMapEntry
   */
  getEStringToStringMapEntryClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEStringToStringMapEntryClass();
  }
  /**
   * Get the EClass for EEnum
   */
  getEEnumClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEEnumClass();
  }
  /**
   * Get the EClass for EEnumLiteral
   */
  getEEnumLiteralClass() {
    if (!this._getEcorePackage) {
      throw new Error("EcorePackage not registered. Import EcorePackage first.");
    }
    return this._getEcorePackage().getEEnumLiteralClass();
  }
  /**
   * Check if registry is initialized
   */
  isRegistered() {
    return this._getEcorePackage !== null;
  }
};
var ecoreRegistry = new EcoreClassRegistry();

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEClass.js
var BasicEClass = class _BasicEClass extends BasicEObject {
  constructor() {
    super(...arguments);
    this._name = null;
    this.abstract_ = false;
    this.interface_ = false;
    this._eSuperTypes = null;
    this._eStructuralFeatures = null;
    this._eOperations = null;
    this.ePackage = null;
    this.instanceClassName = null;
    this.instanceClass = null;
    this.featureID = 0;
    this.eTypeParameters = createMetamodelContainmentEList(this);
    this.eGenericSuperTypes = createMetamodelContainmentEList(this);
    this.eAnnotations = createMetamodelContainmentEList(this, void 0, (annotation, owner) => annotation.setEModelElement(owner));
    this.xmlNameToFeature = /* @__PURE__ */ new Map();
    this.allSuperTypesCache = { value: null };
    this.allFeaturesCache = { value: null };
    this.attributesCache = { value: null };
    this.allAttributesCache = { value: null };
    this.referencesCache = { value: null };
    this.allReferencesCache = { value: null };
    this.allContainmentsCache = { value: null };
    this.allOperationsCache = { value: null };
  }
  // Public getter for PrimeVue compatibility (optionLabel="name")
  get name() {
    return this._name;
  }
  getName() {
    return this._name;
  }
  setName(value) {
    this._name = value;
  }
  isAbstract() {
    return this.abstract_;
  }
  setAbstract(value) {
    this.abstract_ = value;
  }
  isInterface() {
    return this.interface_;
  }
  setInterface(value) {
    this.interface_ = value;
  }
  getESuperTypes() {
    if (this._eSuperTypes === null) {
      this._eSuperTypes = createMetamodelResolvingEList(this, () => this.resolveOwnFeature("eSuperTypes"));
    }
    return this._eSuperTypes;
  }
  getEAllSuperTypes() {
    return cachedDerivedList(this.allSuperTypesCache, "getEAllSuperTypes", () => {
      const all = [];
      const visited = /* @__PURE__ */ new Set();
      const collect = (eClass) => {
        for (const superType of eClass.getESuperTypes()) {
          if (!visited.has(superType)) {
            visited.add(superType);
            collect(superType);
            all.push(superType);
          }
        }
      };
      collect(this);
      return all;
    });
  }
  getEIDAttribute() {
    for (const attr of this.getEAllAttributes()) {
      if (attr.isID()) {
        return attr;
      }
    }
    return null;
  }
  getEStructuralFeatures() {
    if (this._eStructuralFeatures === null) {
      const self = this;
      const list2 = new EObjectContainmentWithInverseEListLazy(this, () => {
        if (ecoreRegistry.isRegistered()) {
          try {
            const eClassClass = ecoreRegistry.getEClassClass();
            if (eClassClass !== self && eClassClass instanceof _BasicEClass && eClassClass._eStructuralFeatures !== null) {
              return eClassClass.getEStructuralFeature("eStructuralFeatures");
            }
          } catch {
          }
        }
        return null;
      }, (element, owner) => {
        if ("setEContainingClass" in element) {
          element.setEContainingClass(owner);
        }
        if (owner && "setFeatureID" in element) {
          element.setFeatureID(this.featureID++);
        }
      });
      this._eStructuralFeatures = createIndexedProxy(list2);
    }
    return this._eStructuralFeatures;
  }
  getEAllStructuralFeatures() {
    return cachedDerivedList(this.allFeaturesCache, "getEAllStructuralFeatures", () => {
      const all = [];
      for (const superType of this.getEAllSuperTypes()) {
        all.push(...superType.getEStructuralFeatures());
      }
      all.push(...this.getEStructuralFeatures());
      return all;
    });
  }
  getEAttributes() {
    return cachedDerivedList(this.attributesCache, "getEAttributes", () => this.getEStructuralFeatures().filter((f) => this.isAttribute(f)));
  }
  getEAllAttributes() {
    return cachedDerivedList(this.allAttributesCache, "getEAllAttributes", () => this.getEAllStructuralFeatures().filter((f) => this.isAttribute(f)));
  }
  getEReferences() {
    return cachedDerivedList(this.referencesCache, "getEReferences", () => this.getEStructuralFeatures().filter((f) => this.isReference(f)));
  }
  getEAllReferences() {
    return cachedDerivedList(this.allReferencesCache, "getEAllReferences", () => this.getEAllStructuralFeatures().filter((f) => this.isReference(f)));
  }
  getEAllContainments() {
    return cachedDerivedList(this.allContainmentsCache, "getEAllContainments", () => this.getEAllReferences().filter((ref) => ref.isContainment()));
  }
  getEOperations() {
    if (this._eOperations === null) {
      this._eOperations = createMetamodelContainmentEList(this, () => this.resolveOwnFeature("eOperations"), (operation, owner) => operation.setEContainingClass(owner));
    }
    return this._eOperations;
  }
  getEAllOperations() {
    return cachedDerivedList(this.allOperationsCache, "getEAllOperations", () => {
      const all = [...this.getEOperations()];
      for (const superType of this.getEAllSuperTypes()) {
        all.push(...superType.getEOperations());
      }
      return all;
    });
  }
  /**
   * Resolves one of this class's own metamodel features (eSuperTypes,
   * eOperations, ...) on the Ecore EClass descriptor, for notifications.
   *
   * Returns null while the Ecore package is still bootstrapping, which is why
   * the lists resolve their feature lazily rather than in the constructor.
   */
  resolveOwnFeature(name) {
    if (!ecoreRegistry.isRegistered()) {
      return null;
    }
    try {
      const eClassClass = ecoreRegistry.getEClassClass();
      if (eClassClass !== this && eClassClass instanceof _BasicEClass && eClassClass._eStructuralFeatures !== null) {
        return eClassClass.getEStructuralFeature(name);
      }
    } catch {
    }
    return null;
  }
  getEStructuralFeature(featureNameOrID) {
    if (typeof featureNameOrID === "string") {
      const byName = this.getEAllStructuralFeatures().find((f) => f.getName() === featureNameOrID);
      if (byName)
        return byName;
      const byXmlName = this.xmlNameToFeature.get(featureNameOrID);
      if (byXmlName)
        return byXmlName;
      for (const superType of this.getEAllSuperTypes()) {
        if (superType instanceof _BasicEClass) {
          const fromSuper = superType.xmlNameToFeature.get(featureNameOrID);
          if (fromSuper)
            return fromSuper;
        }
      }
      return null;
    } else {
      return this.getEAllStructuralFeatures()[featureNameOrID] || null;
    }
  }
  /**
   * Register an XML serialization name for a feature (from ExtendedMetaData annotations)
   */
  registerXmlName(xmlName, feature) {
    this.xmlNameToFeature.set(xmlName, feature);
  }
  /**
   * Java: `someClass == this || someClass.getEAllSuperTypes().contains(this)`
   * (EClassImpl.isSuperTypeOf). A class is not among its own super types, so
   * the identity case has to be stated (#107).
   */
  isSuperTypeOf(someClass) {
    return someClass === this || someClass.getEAllSuperTypes().includes(this);
  }
  getFeatureCount() {
    return this.getEAllStructuralFeatures().length;
  }
  getFeatureID(feature) {
    const features = this.getEAllStructuralFeatures();
    return features.indexOf(feature);
  }
  getEOperation(operationID) {
    return this.getEAllOperations()[operationID] || null;
  }
  getOperationCount() {
    return this.getEAllOperations().length;
  }
  getOperationID(operation) {
    return this.getEAllOperations().indexOf(operation);
  }
  // EClassifier methods
  getInstanceClassName() {
    return this.instanceClassName;
  }
  setInstanceClassName(value) {
    this.instanceClassName = value;
  }
  getInstanceClass() {
    return this.instanceClass;
  }
  setInstanceClass(value) {
    this.instanceClass = value;
  }
  getDefaultValue() {
    return null;
  }
  getInstanceTypeName() {
    return this.instanceClassName;
  }
  setInstanceTypeName(value) {
    this.instanceClassName = value;
  }
  getEPackage() {
    return this.ePackage;
  }
  setEPackage(pkg) {
    this.ePackage = pkg;
  }
  getETypeParameters() {
    return this.eTypeParameters;
  }
  isInstance(object) {
    if (!object || typeof object !== "object")
      return false;
    if (!("eClass" in object))
      return false;
    const objectClass = object.eClass();
    return objectClass === this || this.isSuperTypeOf(objectClass);
  }
  getClassifierID() {
    if (!this.ePackage)
      return -1;
    return this.ePackage.getEClassifiers().indexOf(this);
  }
  // Helpers
  isAttribute(feature) {
    return "getEAttributeType" in feature;
  }
  isReference(feature) {
    return "getEReferenceType" in feature;
  }
  /**
   * Add feature to this class.
   * Uses the EList's add() method which automatically:
   * - Sets the container (eSetContainer)
   * - Sets the inverse reference (eContainingClass)
   * - Fires notifications for adapters
   * - Assigns a featureID
   */
  addFeature(feature) {
    this.getEStructuralFeatures().add(feature);
  }
  /**
   * Add operation to this class
   */
  addOperation(operation) {
    this.getEOperations().add(operation);
  }
  /**
   * Add super type
   */
  addSuperType(superType) {
    this.getESuperTypes().add(superType);
  }
  // EObject methods
  getEAnnotations() {
    return this.eAnnotations;
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  eClass() {
    return ecoreRegistry.getEClassClass();
  }
  /**
   * Override eGet to handle class-specific features
   */
  eGet(feature) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        return this.name;
      case "abstract":
        return this.abstract_;
      case "interface":
        return this.interface_;
      case "eSuperTypes":
        return this.getESuperTypes();
      case "eStructuralFeatures":
        return this.getEStructuralFeatures();
      case "eOperations":
        return this.getEOperations();
      case "eTypeParameters":
        return this.eTypeParameters;
      case "eGenericSuperTypes":
        return this.eGenericSuperTypes;
      case "eAnnotations":
        return this.eAnnotations;
      case "instanceClassName":
        return this.instanceClassName;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Override eSet to handle class-specific features
   */
  eSet(feature, newValue) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        this._name = newValue;
        super.eSet(feature, newValue);
        break;
      case "abstract":
        this.abstract_ = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "interface":
        this.interface_ = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "eSuperTypes":
        replaceListContents(this.getESuperTypes(), newValue);
        break;
      case "eStructuralFeatures":
        replaceListContents(this.getEStructuralFeatures(), newValue);
        break;
      case "eOperations":
        replaceListContents(this.getEOperations(), newValue);
        break;
      case "eTypeParameters":
        replaceListContents(this.eTypeParameters, newValue);
        break;
      case "eGenericSuperTypes":
        replaceListContents(this.eGenericSuperTypes, newValue);
        break;
      case "eAnnotations":
        replaceListContents(this.eAnnotations, newValue);
        break;
      case "instanceClassName":
        this.instanceClassName = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/DataTypeRegistry.js
var DataTypeRegistryImpl = class {
  constructor() {
    this.convertersByClassName = /* @__PURE__ */ new Map();
    this.convertersByName = /* @__PURE__ */ new Map();
    this.registerDefaultConverters();
  }
  /**
   * Register default converters for standard EMF types
   */
  registerDefaultConverters() {
    const booleanConverter = {
      fromString: (s) => s.toLowerCase() === "true",
      toString: (v) => String(v)
    };
    this.registerByClassName("boolean", booleanConverter);
    this.registerByClassName("java.lang.Boolean", booleanConverter);
    this.registerByName("EBoolean", booleanConverter);
    this.registerByName("EBooleanObject", booleanConverter);
    const intConverter = {
      fromString: (s) => parseInt(s, 10),
      toString: (v) => String(v)
    };
    this.registerByClassName("int", intConverter);
    this.registerByClassName("java.lang.Integer", intConverter);
    this.registerByClassName("short", intConverter);
    this.registerByClassName("java.lang.Short", intConverter);
    this.registerByClassName("byte", intConverter);
    this.registerByClassName("java.lang.Byte", intConverter);
    this.registerByName("EInt", intConverter);
    this.registerByName("EIntegerObject", intConverter);
    this.registerByName("EShort", intConverter);
    this.registerByName("EShortObject", intConverter);
    this.registerByName("EByte", intConverter);
    this.registerByName("EByteObject", intConverter);
    const longConverter = {
      fromString: (s) => {
        const n = parseInt(s, 10);
        if (Math.abs(n) > Number.MAX_SAFE_INTEGER) {
          return BigInt(s);
        }
        return n;
      },
      toString: (v) => String(v)
    };
    this.registerByClassName("long", longConverter);
    this.registerByClassName("java.lang.Long", longConverter);
    this.registerByName("ELong", longConverter);
    this.registerByName("ELongObject", longConverter);
    const floatConverter = {
      fromString: (s) => parseFloat(s),
      toString: (v) => String(v)
    };
    this.registerByClassName("float", floatConverter);
    this.registerByClassName("java.lang.Float", floatConverter);
    this.registerByClassName("double", floatConverter);
    this.registerByClassName("java.lang.Double", floatConverter);
    this.registerByName("EFloat", floatConverter);
    this.registerByName("EFloatObject", floatConverter);
    this.registerByName("EDouble", floatConverter);
    this.registerByName("EDoubleObject", floatConverter);
    const stringConverter = {
      fromString: (s) => s,
      toString: (v) => v ?? ""
    };
    this.registerByClassName("java.lang.String", stringConverter);
    this.registerByClassName("java.lang.Object", stringConverter);
    this.registerByName("EString", stringConverter);
    const charConverter = {
      fromString: (s) => s.charAt(0) || "",
      toString: (v) => v ?? ""
    };
    this.registerByClassName("char", charConverter);
    this.registerByClassName("java.lang.Character", charConverter);
    this.registerByName("EChar", charConverter);
    this.registerByName("ECharacterObject", charConverter);
    const dateConverter = {
      fromString: (s) => new Date(s),
      toString: (v) => v?.toISOString() ?? ""
    };
    this.registerByClassName("java.util.Date", dateConverter);
    this.registerByName("EDate", dateConverter);
    const bigDecimalConverter = {
      fromString: (s) => s,
      // Keep as string to preserve precision
      toString: (v) => v ?? "0"
    };
    this.registerByClassName("java.math.BigDecimal", bigDecimalConverter);
    this.registerByClassName("java.math.BigInteger", bigDecimalConverter);
    this.registerByName("EBigDecimal", bigDecimalConverter);
    this.registerByName("EBigInteger", bigDecimalConverter);
    const byteArrayConverter = {
      fromString: (s) => {
        if (typeof atob === "function") {
          const binary = atob(s);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
          }
          return bytes;
        }
        return new Uint8Array(Buffer.from(s, "base64"));
      },
      toString: (v) => {
        if (typeof btoa === "function") {
          return btoa(String.fromCharCode(...v));
        }
        return Buffer.from(v).toString("base64");
      }
    };
    this.registerByClassName("byte[]", byteArrayConverter);
    this.registerByName("EByteArray", byteArrayConverter);
    const featureMapConverter = {
      fromString: (s) => s,
      toString: (v) => String(v ?? "")
    };
    this.registerByName("EFeatureMapEntry", featureMapConverter);
  }
  /**
   * Register a converter by instanceClassName
   */
  registerByClassName(className, converter) {
    this.convertersByClassName.set(className, converter);
  }
  /**
   * Register a converter by DataType name
   */
  registerByName(name, converter) {
    this.convertersByName.set(name, converter);
  }
  /**
   * Get converter for a DataType
   */
  getConverter(dataType) {
    const className = dataType.getInstanceClassName();
    if (className) {
      const converter = this.convertersByClassName.get(className);
      if (converter) {
        return converter;
      }
    }
    const name = dataType.getName();
    if (name) {
      const converter = this.convertersByName.get(name);
      if (converter) {
        return converter;
      }
    }
    return null;
  }
  /**
   * Convert a string literal to a value using the DataType's converter.
   *
   * For an EEnum the string is resolved to the matching EEnumLiteral, and an
   * invalid value throws - same as EFactoryImpl.createFromString in Java EMF.
   * The XMI loader turns that throw into a resource error, so a single bad
   * attribute does not abort the document (see XMLHandler.setFeatureValue).
   */
  createFromString(dataType, literal) {
    if (isEEnum(dataType)) {
      if (literal === null || literal === void 0) {
        return null;
      }
      const eEnumLiteral = this.resolveEEnumLiteral(dataType, literal);
      if (!eEnumLiteral) {
        throw new Error(`The value '${literal}' is not a valid enumerator of '${dataType.getName()}'`);
      }
      return eEnumLiteral.getInstance() ?? eEnumLiteral;
    }
    const converter = this.getConverter(dataType);
    if (converter) {
      return converter.fromString(literal);
    }
    return literal;
  }
  /**
   * Convert a value to a string literal using the DataType's converter.
   *
   * For an EEnum the literal string is written, not the name - Java EMF
   * serializes enum values via EEnumLiteralImpl.toString(), which is getLiteral().
   */
  convertToString(dataType, value) {
    if (value === null || value === void 0) {
      return "";
    }
    if (isEEnum(dataType)) {
      const eEnumLiteral = this.findEEnumLiteral(dataType, value);
      if (eEnumLiteral) {
        return eEnumLiteral.getLiteral() ?? "";
      }
    }
    const converter = this.getConverter(dataType);
    if (converter) {
      return converter.toString(value);
    }
    return String(value);
  }
  /**
   * Resolve a serialized enum value to its EEnumLiteral.
   *
   * Java EMF only ever looks up by literal. We additionally accept the name
   * and the ordinal, because both are unambiguous and both occur in files
   * written by non-conforming serializers - rejecting them would make those
   * models unloadable for no gain. Saving always writes the literal back, so
   * a load/save cycle normalizes the file.
   */
  resolveEEnumLiteral(eEnum, literal) {
    const byLiteral = eEnum.getEEnumLiteralByLiteral(literal);
    if (byLiteral) {
      return byLiteral;
    }
    const byName = eEnum.getEEnumLiteral(literal);
    if (byName) {
      return byName;
    }
    const trimmed = literal.trim();
    if (/^-?\d+$/.test(trimmed)) {
      return eEnum.getEEnumLiteral(Number(trimmed));
    }
    return null;
  }
  /**
   * Resolve an enum value to its EEnumLiteral. Accepts the literal itself as
   * well as the `instance` a generated enum carries.
   */
  findEEnumLiteral(eEnum, value) {
    if (value && typeof value === "object" && typeof value.getLiteral === "function") {
      return value;
    }
    for (const eEnumLiteral of eEnum.getELiterals()) {
      if (eEnumLiteral.getInstance() === value) {
        return eEnumLiteral;
      }
    }
    return null;
  }
  /**
   * Check if a converter is registered for a DataType
   */
  hasConverter(dataType) {
    return this.getConverter(dataType) !== null;
  }
  /**
   * Get all registered classNames
   */
  getRegisteredClassNames() {
    return Array.from(this.convertersByClassName.keys());
  }
  /**
   * Get all registered names
   */
  getRegisteredNames() {
    return Array.from(this.convertersByName.keys());
  }
};
var dataTypeRegistry = new DataTypeRegistryImpl();

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEFactory.js
var BasicEFactory = class {
  constructor() {
    this.ePackage = null;
    this.creators = /* @__PURE__ */ new Map();
    this.eAnnotations = createMetamodelEList(this);
  }
  getEPackage() {
    if (!this.ePackage) {
      throw new Error("EPackage not set on factory");
    }
    return this.ePackage;
  }
  setEPackage(value) {
    this.ePackage = value;
    if (value && typeof value.setEFactoryInstance === "function") {
      value.setEFactoryInstance(this);
    }
  }
  create(eClass) {
    const creator = this.creators.get(eClass);
    if (creator) {
      return creator();
    }
    return this.createDynamic(eClass);
  }
  /**
   * Create a dynamic EObject instance
   */
  createDynamic(eClass) {
    if (eClass.isAbstract()) {
      throw new Error(`Cannot instantiate abstract class: ${eClass.getName()}`);
    }
    if (eClass.isInterface()) {
      throw new Error(`Cannot instantiate interface: ${eClass.getName()}`);
    }
    return new DynamicEObject(eClass);
  }
  createFromString(eDataType, literalValue) {
    return dataTypeRegistry.createFromString(eDataType, literalValue);
  }
  convertToString(eDataType, instanceValue) {
    return dataTypeRegistry.convertToString(eDataType, instanceValue);
  }
  /**
   * Register a creator function for a specific EClass
   */
  registerCreator(eClass, creator) {
    this.creators.set(eClass, creator);
  }
  getEAnnotations() {
    return this.eAnnotations;
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  // EObject methods
  eClass() {
    return ecoreRegistry.getEFactoryClass();
  }
  eResource() {
    return null;
  }
  eContainer() {
    return null;
  }
  eContainingFeature() {
    return null;
  }
  eContainmentFeature() {
    return null;
  }
  eContents() {
    return [];
  }
  eAllContents() {
    return [][Symbol.iterator]();
  }
  eIsProxy() {
    return false;
  }
  eCrossReferences() {
    return [];
  }
  /**
   * Minimal reflective access: only eAnnotations is backed by state here, and
   * it has to be the same list the typed getter returns - otherwise the two
   * sides drift apart (#86).
   */
  eGet(feature) {
    if (feature?.getName?.() === "eAnnotations") {
      return this.eAnnotations;
    }
    return null;
  }
  eSet(feature, newValue) {
    if (feature?.getName?.() === "eAnnotations") {
      replaceListContents(this.eAnnotations, newValue);
    }
  }
  eIsSet(feature) {
    if (feature?.getName?.() === "eAnnotations") {
      return !this.eAnnotations.isEmpty();
    }
    return false;
  }
  eUnset(feature) {
  }
  eInvoke(operation, arguments_) {
    return null;
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEPackage.js
var EClassifiersEList = class extends EObjectContainmentWithInverseEListLazy {
  constructor(pkg) {
    super(pkg, () => {
      if (!ecoreRegistry.isRegistered()) {
        return null;
      }
      return ecoreRegistry.getEPackageClass().getEStructuralFeature("eClassifiers");
    }, (element, owner) => {
      if ("setEPackage" in element && typeof element.setEPackage === "function") {
        element.setEPackage(owner);
      }
    });
  }
};
var ESubpackagesEList = class extends EObjectContainmentWithInverseEListLazy {
  constructor(pkg) {
    super(pkg, () => {
      if (!ecoreRegistry.isRegistered()) {
        return null;
      }
      return ecoreRegistry.getEPackageClass().getEStructuralFeature("eSubpackages");
    }, (element, owner) => {
      if (element instanceof BasicEPackage) {
        element.eSuperPackage = owner;
      }
    });
  }
};
var BasicEPackage = class extends BasicEObject {
  /**
   * Constructor
   */
  constructor(nsURI, eFactoryInstance) {
    super();
    this.name = null;
    this.nsURI = null;
    this.nsPrefix = null;
    this.eFactoryInstance = null;
    this._eClassifiers = null;
    this._eSubpackages = null;
    this.eSuperPackage = null;
    this.eAnnotations = createMetamodelContainmentEList(this, void 0, (annotation, owner) => annotation.setEModelElement(owner));
    if (nsURI)
      this.nsURI = nsURI;
    if (eFactoryInstance)
      this.eFactoryInstance = eFactoryInstance;
  }
  getName() {
    return this.name;
  }
  setName(value) {
    this.name = value;
  }
  getNsURI() {
    return this.nsURI;
  }
  setNsURI(value) {
    this.nsURI = value;
  }
  getNsPrefix() {
    return this.nsPrefix;
  }
  setNsPrefix(value) {
    this.nsPrefix = value;
  }
  getEFactoryInstance() {
    if (!this.eFactoryInstance) {
      const factory3 = new BasicEFactory();
      factory3.setEPackage(this);
      this.eFactoryInstance = factory3;
    }
    return this.eFactoryInstance;
  }
  setEFactoryInstance(value) {
    this.eFactoryInstance = value;
  }
  getEClassifiers() {
    if (!this._eClassifiers) {
      this._eClassifiers = createIndexedProxy(new EClassifiersEList(this));
    }
    return this._eClassifiers;
  }
  getESubpackages() {
    if (!this._eSubpackages) {
      this._eSubpackages = createIndexedProxy(new ESubpackagesEList(this));
    }
    return this._eSubpackages;
  }
  getESuperPackage() {
    return this.eSuperPackage;
  }
  getEClassifier(name) {
    const classifiers = this.getEClassifiers();
    for (const c of classifiers) {
      if (typeof c.getName === "function") {
        if (c.getName() === name)
          return c;
      } else if (typeof c.eGet === "function" && typeof c.eClass === "function") {
        const eClass = c.eClass();
        if (eClass) {
          const nameFeature = eClass.getEStructuralFeature?.("name");
          if (nameFeature && c.eGet(nameFeature) === name) {
            return c;
          }
        }
      }
    }
    return null;
  }
  /**
   * Add classifier to this package
   */
  addClassifier(classifier) {
    this.getEClassifiers().add(classifier);
  }
  /**
   * Add subpackage
   */
  addSubpackage(pkg) {
    this.getESubpackages().add(pkg);
  }
  getEAnnotations() {
    return this.eAnnotations;
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  eClass() {
    return ecoreRegistry.getEPackageClass();
  }
  /**
   * Override eGet to handle package-specific features
   */
  eGet(feature) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        return this.name;
      case "nsURI":
        return this.nsURI;
      case "nsPrefix":
        return this.nsPrefix;
      case "eClassifiers":
        return this.getEClassifiers();
      case "eSubpackages":
        return this.getESubpackages();
      case "eSuperPackage":
        return this.eSuperPackage;
      case "eFactoryInstance":
        return this.eFactoryInstance;
      case "eAnnotations":
        return this.eAnnotations;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Override eSet to handle package-specific features
   */
  eSet(feature, newValue) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case "nsURI":
        this.nsURI = newValue;
        super.eSet(feature, newValue);
        break;
      case "nsPrefix":
        this.nsPrefix = newValue;
        super.eSet(feature, newValue);
        break;
      case "eClassifiers":
        if (Array.isArray(newValue) || newValue && typeof newValue[Symbol.iterator] === "function") {
          const list2 = this.getEClassifiers();
          list2.clear();
          for (const item of newValue) {
            list2.add(item);
          }
        }
        break;
      case "eSubpackages":
        if (Array.isArray(newValue) || newValue && typeof newValue[Symbol.iterator] === "function") {
          const list2 = this.getESubpackages();
          list2.clear();
          for (const item of newValue) {
            list2.add(item);
          }
        }
        break;
      case "eSuperPackage":
        this.eSuperPackage = newValue;
        super.eSet(feature, newValue);
        break;
      case "eFactoryInstance":
        this.eFactoryInstance = newValue;
        super.eSet(feature, newValue);
        break;
      case "eAnnotations":
        replaceListContents(this.eAnnotations, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEStructuralFeature.js
var BasicEStructuralFeature = class extends BasicEObject {
  constructor() {
    super(...arguments);
    this.name = null;
    this.changeable = true;
    this.volatile = false;
    this.transient = false;
    this.defaultValueLiteral = null;
    this.unsettable = false;
    this.derived = false;
    this.eType = null;
    this.eGenericType = null;
    this.eContainingClass = null;
    this.lowerBound = 0;
    this.upperBound = 1;
    this.featureID = -1;
    this.eAnnotations = createMetamodelContainmentEList(this, void 0, (annotation, owner) => annotation.setEModelElement(owner));
  }
  getName() {
    return this.name;
  }
  setName(value) {
    this.name = value;
  }
  isChangeable() {
    return this.changeable;
  }
  setChangeable(value) {
    this.changeable = value;
  }
  isVolatile() {
    return this.volatile;
  }
  setVolatile(value) {
    this.volatile = value;
  }
  isTransient() {
    return this.transient;
  }
  setTransient(value) {
    this.transient = value;
  }
  getDefaultValueLiteral() {
    return this.defaultValueLiteral;
  }
  setDefaultValueLiteral(value) {
    this.defaultValueLiteral = value;
  }
  isUnsettable() {
    return this.unsettable;
  }
  setUnsettable(value) {
    this.unsettable = value;
  }
  isDerived() {
    return this.derived;
  }
  setDerived(value) {
    this.derived = value;
  }
  getEType() {
    if (this.eType && isInternalEObject(this.eType) && this.eType.eIsProxy()) {
      const proxy = this.eType;
      const proxyURI = proxy.eProxyURI();
      if (proxyURI) {
        const resolved = this.eResolveProxy(proxy);
        if (resolved !== proxy) {
          this.eType = resolved;
          return this.eType;
        }
        const uriStr = proxyURI.toString();
        const hashIndex = uriStr.indexOf("#");
        if (hashIndex > 0) {
          const baseURI = uriStr.substring(0, hashIndex);
          const fragment = uriStr.substring(hashIndex + 1);
          const registries = [EPackageRegistry.INSTANCE];
          let rs = this.eResource()?.getResourceSet();
          if (!rs) {
            let container = this.eContainingClass;
            while (container) {
              if (typeof container.eResource === "function") {
                const res = container.eResource();
                if (res) {
                  rs = res.getResourceSet();
                  break;
                }
              }
              container = container.getEPackage?.() ?? container.getESuperPackage?.() ?? container.eContainer?.();
            }
          }
          if (rs)
            registries.push(rs.getPackageRegistry());
          for (const registry of registries) {
            const pkg = registry.getEPackage(baseURI);
            if (pkg) {
              const classifier = resolveClassifierInPackage(pkg, fragment);
              if (classifier) {
                this.eType = classifier;
                return this.eType;
              }
            }
            let baseName = baseURI;
            const lastSlash = baseName.lastIndexOf("/");
            if (lastSlash >= 0)
              baseName = baseName.substring(lastSlash + 1);
            const dotIndex = baseName.indexOf(".");
            if (dotIndex > 0)
              baseName = baseName.substring(0, dotIndex);
            if (baseName) {
              for (const nsKey of registry.keys()) {
                const regPkg = registry.getEPackage(nsKey);
                if (regPkg && regPkg.getName() === baseName) {
                  const classifier = resolveClassifierInPackage(regPkg, fragment);
                  if (classifier) {
                    this.eType = classifier;
                    return this.eType;
                  }
                }
              }
            }
          }
        }
      }
    }
    if (!this.eType && this.eGenericType) {
      return this.eGenericType.getERawType();
    }
    return this.eType;
  }
  setEType(value) {
    this.eType = value;
  }
  getEGenericType() {
    return this.eGenericType;
  }
  setEGenericType(value) {
    this.eGenericType = value;
  }
  getEContainingClass() {
    return this.eContainingClass;
  }
  setEContainingClass(value) {
    this.eContainingClass = value;
  }
  isMany() {
    return this.upperBound < 0 || this.upperBound > 1;
  }
  isRequired() {
    return this.lowerBound >= 1;
  }
  getLowerBound() {
    return this.lowerBound;
  }
  setLowerBound(value) {
    this.lowerBound = value;
  }
  getUpperBound() {
    return this.upperBound;
  }
  setUpperBound(value) {
    this.upperBound = value;
  }
  getFeatureID() {
    return this.featureID;
  }
  setFeatureID(value) {
    this.featureID = value;
  }
  // EObject methods
  getEAnnotations() {
    return this.eAnnotations;
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  eClass() {
    return ecoreRegistry.getEStructuralFeatureClass();
  }
  /**
   * Override eGet to handle feature-specific properties
   */
  eGet(feature) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        return this.name;
      case "changeable":
        return this.changeable;
      case "volatile":
        return this.volatile;
      case "transient":
        return this.transient;
      case "defaultValueLiteral":
        return this.defaultValueLiteral;
      case "unsettable":
        return this.unsettable;
      case "derived":
        return this.derived;
      case "eType":
        return this.eType;
      case "eGenericType":
        return this.eGenericType;
      case "lowerBound":
        return this.lowerBound;
      case "upperBound":
        return this.upperBound;
      case "eAnnotations":
        return this.eAnnotations;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Override eSet to handle feature-specific properties
   */
  eSet(feature, newValue) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case "changeable":
        this.changeable = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "volatile":
        this.volatile = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "transient":
        this.transient = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "defaultValueLiteral":
        this.defaultValueLiteral = newValue;
        super.eSet(feature, newValue);
        break;
      case "unsettable":
        this.unsettable = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "derived":
        this.derived = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "eType":
        this.eType = newValue;
        super.eSet(feature, newValue);
        break;
      case "eGenericType":
        this.eGenericType = newValue;
        super.eSet(feature, newValue);
        break;
      case "lowerBound":
        this.lowerBound = typeof newValue === "number" ? newValue : parseInt(newValue, 10);
        super.eSet(feature, newValue);
        break;
      case "upperBound":
        this.upperBound = typeof newValue === "number" ? newValue : parseInt(newValue, 10);
        super.eSet(feature, newValue);
        break;
      case "eAnnotations":
        replaceListContents(this.eAnnotations, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEAttribute.js
var BasicEAttribute = class extends BasicEStructuralFeature {
  constructor() {
    super(...arguments);
    this.id = false;
  }
  isID() {
    return this.id;
  }
  setID(value) {
    this.id = value;
  }
  getEAttributeType() {
    const type = this.getEType();
    if (!type) {
      return null;
    }
    if (!("isSerializable" in type)) {
      return null;
    }
    return type;
  }
  getDefaultValue() {
    const literal = this.getDefaultValueLiteral();
    const dataType = this.getEAttributeType();
    if (!dataType) {
      return null;
    }
    if (literal === null) {
      return dataType.getDefaultValue();
    }
    const factory3 = dataType.getEPackage()?.getEFactoryInstance();
    if (!factory3) {
      return literal;
    }
    return factory3.createFromString(dataType, literal);
  }
  eClass() {
    return ecoreRegistry.getEAttributeClass();
  }
  /**
   * Override eGet to handle attribute-specific features
   */
  eGet(feature) {
    const featureName = feature.getName();
    switch (featureName) {
      case "iD":
        return this.id;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Override eSet to handle attribute-specific features
   */
  eSet(feature, newValue) {
    const featureName = feature.getName();
    switch (featureName) {
      case "iD":
        this.id = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEReference.js
var BasicEReference = class extends BasicEStructuralFeature {
  constructor() {
    super(...arguments);
    this.containment = false;
    this.resolveProxies = true;
    this.eOpposite = null;
    this.eKeys = createMetamodelEList(this);
  }
  isContainment() {
    return this.containment;
  }
  setContainment(value) {
    this.containment = value;
  }
  isContainer() {
    if (this.eOpposite) {
      return this.eOpposite.isContainment();
    }
    return false;
  }
  isResolveProxies() {
    return this.resolveProxies;
  }
  setResolveProxies(value) {
    this.resolveProxies = value;
  }
  getEOpposite() {
    return this.eOpposite;
  }
  setEOpposite(value) {
    if (this.eOpposite === value) {
      return;
    }
    if (this.eOpposite && this.eOpposite.getEOpposite() === this) {
      this.eOpposite.eOpposite = null;
    }
    this.eOpposite = value;
    if (value && value.getEOpposite() !== this) {
      value.setEOpposite(this);
    }
  }
  getEReferenceType() {
    const type = this.getEType();
    if (!type) {
      throw new Error("Reference type not set");
    }
    if (!("getEStructuralFeatures" in type)) {
      throw new Error("Reference type must be EClass");
    }
    return type;
  }
  getEKeys() {
    return this.eKeys;
  }
  addEKey(key) {
    this.eKeys.add(key);
  }
  getDefaultValue() {
    return null;
  }
  eClass() {
    return ecoreRegistry.getEReferenceClass();
  }
  /**
   * Override eGet to handle reference-specific features
   */
  eGet(feature) {
    const featureName = feature.getName();
    switch (featureName) {
      case "containment":
        return this.containment;
      case "resolveProxies":
        return this.resolveProxies;
      case "eOpposite":
        return this.eOpposite;
      case "eKeys":
        return this.eKeys;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Override eSet to handle reference-specific features
   */
  eSet(feature, newValue) {
    const featureName = feature.getName();
    switch (featureName) {
      case "containment":
        this.containment = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "resolveProxies":
        this.resolveProxies = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "eOpposite":
        this.eOpposite = newValue;
        super.eSet(feature, newValue);
        break;
      case "eKeys":
        replaceListContents(this.eKeys, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEDataType.js
var BasicEDataType = class extends BasicEObject {
  constructor() {
    super(...arguments);
    this.name = null;
    this.instanceClassName = null;
    this.instanceClass = null;
    this.ePackage = null;
    this.serializable = true;
    this.eAnnotations = createMetamodelContainmentEList(this, void 0, (annotation, owner) => annotation.setEModelElement(owner));
    this.eTypeParameters = createMetamodelContainmentEList(this);
  }
  getName() {
    return this.name;
  }
  setName(value) {
    this.name = value;
  }
  getInstanceClassName() {
    return this.instanceClassName;
  }
  setInstanceClassName(value) {
    this.instanceClassName = value;
  }
  getInstanceClass() {
    return this.instanceClass;
  }
  setInstanceClass(value) {
    this.instanceClass = value;
  }
  getDefaultValue() {
    switch (this.instanceClassName) {
      case "boolean":
      case "java.lang.Boolean":
        return false;
      case "int":
      case "java.lang.Integer":
      case "long":
      case "java.lang.Long":
      case "short":
      case "java.lang.Short":
      case "byte":
      case "java.lang.Byte":
        return 0;
      case "float":
      case "java.lang.Float":
      case "double":
      case "java.lang.Double":
        return 0;
      case "java.lang.String":
        return null;
      default:
        return null;
    }
  }
  getInstanceTypeName() {
    return this.instanceClassName;
  }
  setInstanceTypeName(value) {
    this.instanceClassName = value;
  }
  getEPackage() {
    return this.ePackage;
  }
  setEPackage(pkg) {
    this.ePackage = pkg;
  }
  getETypeParameters() {
    return this.eTypeParameters;
  }
  isInstance(object) {
    const type = typeof object;
    switch (this.instanceClassName) {
      case "boolean":
      case "java.lang.Boolean":
        return type === "boolean";
      case "int":
      case "java.lang.Integer":
      case "long":
      case "java.lang.Long":
      case "short":
      case "java.lang.Short":
      case "byte":
      case "java.lang.Byte":
      case "float":
      case "java.lang.Float":
      case "double":
      case "java.lang.Double":
        return type === "number";
      case "java.lang.String":
        return type === "string";
      default:
        return false;
    }
  }
  getClassifierID() {
    if (!this.ePackage)
      return -1;
    return this.ePackage.getEClassifiers().indexOf(this);
  }
  isSerializable() {
    return this.serializable;
  }
  setSerializable(value) {
    this.serializable = value;
  }
  // EObject methods
  getEAnnotations() {
    return this.eAnnotations;
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  eClass() {
    return ecoreRegistry.getEDataTypeClass();
  }
  /**
   * Override eGet to handle datatype-specific features
   */
  eGet(feature) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        return this.name;
      case "instanceClassName":
        return this.instanceClassName;
      case "serializable":
        return this.serializable;
      case "eAnnotations":
        return this.eAnnotations;
      case "eTypeParameters":
        return this.eTypeParameters;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Override eSet to handle datatype-specific features
   */
  eSet(feature, newValue) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case "instanceClassName":
        this.instanceClassName = newValue;
        super.eSet(feature, newValue);
        break;
      case "serializable":
        this.serializable = newValue === true || newValue === "true";
        super.eSet(feature, newValue);
        break;
      case "eAnnotations":
        replaceListContents(this.eAnnotations, newValue);
        break;
      case "eTypeParameters":
        replaceListContents(this.eTypeParameters, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
};
var EcoreDataTypes = class {
};
EcoreDataTypes.EString = (() => {
  const dt = new BasicEDataType();
  dt.setName("EString");
  dt.setInstanceClassName("java.lang.String");
  return dt;
})();
EcoreDataTypes.EInt = (() => {
  const dt = new BasicEDataType();
  dt.setName("EInt");
  dt.setInstanceClassName("int");
  return dt;
})();
EcoreDataTypes.EBoolean = (() => {
  const dt = new BasicEDataType();
  dt.setName("EBoolean");
  dt.setInstanceClassName("boolean");
  return dt;
})();
EcoreDataTypes.EFloat = (() => {
  const dt = new BasicEDataType();
  dt.setName("EFloat");
  dt.setInstanceClassName("float");
  return dt;
})();
EcoreDataTypes.EDouble = (() => {
  const dt = new BasicEDataType();
  dt.setName("EDouble");
  dt.setInstanceClassName("double");
  return dt;
})();
EcoreDataTypes.ELong = (() => {
  const dt = new BasicEDataType();
  dt.setName("ELong");
  dt.setInstanceClassName("long");
  return dt;
})();
EcoreDataTypes.EDate = (() => {
  const dt = new BasicEDataType();
  dt.setName("EDate");
  dt.setInstanceClassName("java.util.Date");
  return dt;
})();

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicResourceSet.js
var ResourceSetEList = class extends BasicEList {
  constructor(onChange) {
    super();
    this.onChange = onChange;
  }
  didAdd(index, element) {
    this.onChange();
    super.didAdd(index, element);
  }
  didAddMany(index, elements) {
    this.onChange();
    super.didAddMany(index, elements);
  }
  didRemove(index, element) {
    this.onChange();
    super.didRemove(index, element);
  }
  didClear(oldData) {
    this.onChange();
    super.didClear(oldData);
  }
  didSet(index, newElement, oldElement) {
    this.onChange();
    super.didSet(index, newElement, oldElement);
  }
};
var BasicResourceSet = class {
  constructor(packageRegistry, factoryRegistry) {
    this.uriResourceMap = /* @__PURE__ */ new Map();
    this.resources = new ResourceSetEList(() => this.uriResourceMap.clear());
    this.packageRegistry = packageRegistry || this.createDefaultPackageRegistry();
    this.resourceFactoryRegistry = factoryRegistry || Resource.INSTANCE_FACTORY_REGISTRY;
    this.uriConverter = this.createDefaultURIConverter();
  }
  getResources() {
    return this.resources;
  }
  getResource(uri, loadOnDemand) {
    const converter = this.getURIConverter();
    const normalized = converter.normalize(uri).toString();
    const key = uri.toString();
    const cached = this.uriResourceMap.get(key);
    if (cached) {
      const cachedURI = cached.getURI();
      if (cachedURI && converter.normalize(cachedURI).toString() === normalized) {
        return cached;
      }
      this.uriResourceMap.delete(key);
    }
    const existing = this.resources.find((r) => {
      const resUri = r.getURI();
      return resUri !== null && converter.normalize(resUri).toString() === normalized;
    });
    if (existing) {
      this.uriResourceMap.set(key, existing);
      return existing;
    }
    const delegated = this.delegatedGetResource(uri, loadOnDemand);
    if (delegated) {
      this.uriResourceMap.set(key, delegated);
      return delegated;
    }
    if (!loadOnDemand) {
      return null;
    }
    const resource = this.createResource(uri);
    if (resource) {
      this.uriResourceMap.set(key, resource);
      resource.load().catch((err) => {
        console.error(`Failed to load resource ${uri}:`, err);
      });
    }
    return resource;
  }
  /**
   * Returns a resolved resource available outside of the resource set.
   * Looks up the URI in the package registry.
   * This is called by getResource when the URI cannot be resolved
   * based on the existing contents of the resource set.
   */
  delegatedGetResource(uri, loadOnDemand) {
    const uriString = uri.toString();
    const ePackage = this.packageRegistry.getEPackage(uriString);
    if (ePackage) {
      if ("eResource" in ePackage && typeof ePackage.eResource === "function") {
        const existingResource = ePackage.eResource();
        if (existingResource) {
          return existingResource;
        }
      }
      return this.createSyntheticResourceForPackage(ePackage, uri);
    }
    return null;
  }
  /**
   * Creates a synthetic resource for a package that doesn't have one.
   * This allows resolving fragment references like //EString within the package.
   */
  createSyntheticResourceForPackage(ePackage, uri) {
    const existing = this.resources.find((r) => {
      if ("_syntheticPackage" in r) {
        return r._syntheticPackage === ePackage;
      }
      return false;
    });
    if (existing) {
      return existing;
    }
    const resource = new SyntheticPackageResource(uri, ePackage);
    resource.setResourceSet(this);
    this.resources.push(resource);
    return resource;
  }
  /**
   * Async version of getResource that awaits resource.load().
   * Uses URIConverter.createInputStream() for loading.
   */
  async getResourceAsync(uri, loadOnDemand) {
    const converter = this.getURIConverter();
    const normalized = converter.normalize(uri).toString();
    const existing = this.resources.find((r) => {
      const resUri = r.getURI();
      return resUri !== null && converter.normalize(resUri).toString() === normalized;
    });
    if (existing) {
      this.uriResourceMap.set(uri.toString(), existing);
      return existing;
    }
    const delegated = this.delegatedGetResource(uri, loadOnDemand);
    if (delegated) {
      this.uriResourceMap.set(uri.toString(), delegated);
      return delegated;
    }
    if (!loadOnDemand)
      return null;
    const resource = this.createResource(uri);
    if (resource) {
      this.uriResourceMap.set(uri.toString(), resource);
      await resource.load();
    }
    return resource;
  }
  createResource(uri) {
    const factory3 = this.resourceFactoryRegistry.getFactory(uri);
    let resource;
    if (factory3) {
      resource = factory3.createResource(uri);
    } else {
      resource = new BasicResource(uri);
    }
    if ("setResourceSet" in resource) {
      resource.setResourceSet(this);
    }
    this.resources.push(resource);
    return resource;
  }
  getEObject(uri, loadOnDemand) {
    const fragment = uri.fragment();
    if (!fragment) {
      return null;
    }
    const resourceURI = URI.createURI(uri.toString().split("#")[0]);
    const resource = this.getResource(resourceURI, loadOnDemand);
    if (!resource) {
      return null;
    }
    return resource.getEObject(fragment);
  }
  getPackageRegistry() {
    return this.packageRegistry;
  }
  setPackageRegistry(registry) {
    this.packageRegistry = registry;
  }
  getResourceFactoryRegistry() {
    return this.resourceFactoryRegistry;
  }
  setResourceFactoryRegistry(registry) {
    this.resourceFactoryRegistry = registry;
  }
  getURIConverter() {
    return this.uriConverter;
  }
  setURIConverter(converter) {
    this.uriConverter = converter;
    this.uriResourceMap.clear();
  }
  /**
   * Iteratively resolves proxy references by loading packages via getResourceAsync.
   * Loops until no more progress is made or maxDepth is reached.
   */
  async resolveProxiesAsync(maxDepth = -1) {
    let totalResolved = 0;
    let progress = true;
    let depth = 0;
    while (progress) {
      if (maxDepth >= 0 && depth >= maxDepth)
        break;
      progress = false;
      const proxyNsURIs = this.collectUnresolvedNsURIs();
      if (proxyNsURIs.size === 0)
        break;
      for (const nsURI of proxyNsURIs) {
        try {
          const uri = URI.createURI(nsURI);
          const resource = await this.getResourceAsync(uri, true);
          if (resource?.isLoaded()) {
            totalResolved++;
            progress = true;
          }
        } catch (err) {
          console.warn(`[resolveProxiesAsync] Failed to resolve ${nsURI}:`, err);
        }
      }
      depth++;
    }
    return totalResolved;
  }
  /**
   * Collects nsURIs from unresolved proxy references across all resources.
   */
  collectUnresolvedNsURIs() {
    const nsURIs = /* @__PURE__ */ new Set();
    for (const resource of this.resources) {
      for (const content of resource.getContents()) {
        this.collectProxyURIs(content, nsURIs);
      }
    }
    return nsURIs;
  }
  /**
   * Recursively walks EObject tree and collects nsURIs from proxy references.
   */
  collectProxyURIs(obj, nsURIs) {
    const eClass = obj.eClass();
    if (!eClass)
      return;
    for (const ref of eClass.getEAllReferences()) {
      try {
        const value = obj.eGet(ref);
        if (!value)
          continue;
        if (ref.isMany() && Array.isArray(value)) {
          for (const item of value) {
            this.checkProxy(item, nsURIs);
          }
        } else if (typeof value === "object" && "eClass" in value) {
          this.checkProxy(value, nsURIs);
        }
      } catch {
      }
    }
    for (const child of obj.eContents()) {
      this.collectProxyURIs(child, nsURIs);
    }
  }
  /**
   * Checks if an EObject is a proxy and extracts the nsURI.
   */
  checkProxy(obj, nsURIs) {
    if (typeof obj.eIsProxy === "function" && obj.eIsProxy()) {
      const proxyURI = obj.eProxyURI?.();
      if (proxyURI) {
        const uriStr = typeof proxyURI === "string" ? proxyURI : proxyURI.toString();
        const baseUri = uriStr.split("#")[0];
        if (baseUri && !this.packageRegistry.has(baseUri)) {
          nsURIs.add(baseUri);
        }
      }
    }
  }
  /**
   * Create default package registry that delegates to global EPackageRegistry.INSTANCE
   */
  createDefaultPackageRegistry() {
    const map = /* @__PURE__ */ new Map();
    function registerSubpackages2(pkg) {
      for (const subPkg of pkg.getESubpackages()) {
        const subNsURI = subPkg.getNsURI();
        if (subNsURI) {
          map.set(subNsURI, subPkg);
        }
        registerSubpackages2(subPkg);
      }
    }
    return {
      getEPackage(nsURI) {
        const value = map.get(nsURI);
        if (value) {
          if ("getEPackage" in value)
            return value.getEPackage();
          return value;
        }
        return EPackageRegistry.INSTANCE.getEPackage(nsURI);
      },
      getEFactory(nsURI) {
        const pkg = this.getEPackage(nsURI);
        return pkg ? pkg.getEFactoryInstance() : null;
      },
      get(nsURI) {
        return map.get(nsURI) || EPackageRegistry.INSTANCE.get(nsURI);
      },
      set(nsURI, value) {
        map.set(nsURI, value);
        if (value && !("getEPackage" in value) && typeof value.getESubpackages === "function") {
          registerSubpackages2(value);
        }
      },
      registerPackage(ePackage) {
        this.set(requireNsURI(ePackage), ePackage);
      },
      delete(nsURI) {
        return map.delete(nsURI);
      },
      has(nsURI) {
        return map.has(nsURI) || EPackageRegistry.INSTANCE.has(nsURI);
      },
      keys() {
        return map.keys();
      },
      values() {
        return map.values();
      }
    };
  }
  /**
   * Create default URI converter
   */
  createDefaultURIConverter() {
    const uriMap = /* @__PURE__ */ new Map();
    return {
      normalize(uri) {
        for (const [source, target] of uriMap.entries()) {
          const sourceStr = source.toString();
          const uriStr = uri.toString();
          if (uriStr.startsWith(sourceStr)) {
            const remainder = uriStr.substring(sourceStr.length);
            return URI.createURI(target.toString() + remainder);
          }
        }
        return uri;
      },
      async createInputStream(uri) {
        throw new Error("createInputStream not implemented");
      },
      async createOutputStream(uri) {
        throw new Error("createOutputStream not implemented");
      },
      async exists(uri) {
        return false;
      },
      async delete(uri) {
        throw new Error("delete not implemented");
      },
      getURIMap() {
        return uriMap;
      }
    };
  }
};
var SyntheticPackageResource = class {
  constructor(uri, ePackage) {
    this.resourceSet = null;
    this.uri = uri;
    this._syntheticPackage = ePackage;
    const list2 = new BasicEList(null, null);
    list2.add(ePackage);
    this._contents = createIndexedProxy(list2);
  }
  getResourceSet() {
    return this.resourceSet;
  }
  setResourceSet(resourceSet) {
    this.resourceSet = resourceSet;
  }
  getURI() {
    return this.uri;
  }
  setURI(uri) {
    if (uri)
      this.uri = uri;
  }
  getContents() {
    return this._contents;
  }
  getAllContents() {
    const contents = this._contents.toArray();
    return contents[Symbol.iterator]();
  }
  getEObject(uriFragment) {
    let path = uriFragment;
    while (path.startsWith("/")) {
      path = path.substring(1);
    }
    if (!path) {
      return this._syntheticPackage;
    }
    const segments = path.split("/");
    const classifier = resolveClassifierInPackage(this._syntheticPackage, path);
    if (classifier) {
      return classifier;
    }
    if (segments.length >= 2) {
      let currentPkg = this._syntheticPackage;
      for (let i = 0; i < segments.length - 2; i++) {
        const subPackages = currentPkg.getESubpackages();
        let found = null;
        for (let j = 0; j < subPackages.length; j++) {
          if (subPackages.get(j).getName() === segments[i]) {
            found = subPackages.get(j);
            break;
          }
        }
        if (!found)
          return null;
        currentPkg = found;
      }
      const classifierName = segments[segments.length - 2];
      const eClassifier = currentPkg.getEClassifier(classifierName);
      if (eClassifier && "getEStructuralFeature" in eClassifier) {
        const feature = eClassifier.getEStructuralFeature(segments[segments.length - 1]);
        if (feature) {
          return feature;
        }
      }
    }
    return null;
  }
  getURIFragment(eObject) {
    if (eObject === this._syntheticPackage) {
      return "/";
    }
    for (const classifier of this._syntheticPackage.getEClassifiers()) {
      if (classifier === eObject) {
        return "//" + classifier.getName();
      }
    }
    return "";
  }
  async save(options) {
  }
  async load(options) {
  }
  isLoaded() {
    return true;
  }
  unload() {
  }
  isModified() {
    return false;
  }
  setModified(isModified) {
  }
  getErrors() {
    return [];
  }
  getWarnings() {
    return [];
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEAnnotation.js
var BasicEAnnotation = class extends BasicEObject {
  constructor() {
    super(...arguments);
    this.source = null;
    this._detailsMap = null;
    this.eModelElement = null;
    this.contents = createMetamodelContainmentEList(this);
    this.references = createMetamodelEList(this);
    this.eAnnotations = createMetamodelContainmentEList(this, void 0, (annotation, owner) => annotation.setEModelElement(owner));
  }
  getOrCreateDetailsMap() {
    if (!this._detailsMap) {
      const eAnnotationClass = ecoreRegistry.getEAnnotationClass();
      const detailsFeature = eAnnotationClass.getEStructuralFeature("details");
      const entryEClass = ecoreRegistry.getEStringToStringMapEntryClass();
      this._detailsMap = createEMap(this, detailsFeature, entryEClass);
    }
    return this._detailsMap;
  }
  getSource() {
    return this.source;
  }
  setSource(value) {
    this.source = value;
  }
  getDetails() {
    return this.getOrCreateDetailsMap();
  }
  getEModelElement() {
    return this.eModelElement;
  }
  setEModelElement(value) {
    this.eModelElement = value;
  }
  getContents() {
    return this.contents;
  }
  getReferences() {
    return this.references;
  }
  getEAnnotations() {
    return this.eAnnotations;
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  eClass() {
    return ecoreRegistry.getEAnnotationClass();
  }
  eGet(feature) {
    const featureName = feature.getName();
    switch (featureName) {
      case "source":
        return this.source;
      case "details":
        return this.getOrCreateDetailsMap();
      case "eModelElement":
        return this.eModelElement;
      case "contents":
        return this.contents;
      case "references":
        return this.references;
      case "eAnnotations":
        return this.eAnnotations;
      default:
        return super.eGet(feature);
    }
  }
  eSet(feature, newValue) {
    const featureName = feature.getName();
    switch (featureName) {
      case "source":
        this.source = newValue;
        super.eSet(feature, newValue);
        break;
      case "details":
        if (newValue instanceof Map) {
          const map = this.getOrCreateDetailsMap();
          map.clear();
          for (const [k, v] of newValue) {
            map.putByKey(k, v);
          }
        }
        super.eSet(feature, newValue);
        break;
      case "eModelElement":
        this.eModelElement = newValue;
        super.eSet(feature, newValue);
        break;
      case "contents":
        replaceListContents(this.contents, newValue);
        break;
      case "references":
        replaceListContents(this.references, newValue);
        break;
      case "eAnnotations":
        replaceListContents(this.eAnnotations, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEEnumLiteral.js
var BasicEEnumLiteral = class extends BasicEObject {
  constructor() {
    super(...arguments);
    this._name = null;
    this._value = 0;
    this.instance = null;
    this.literal = null;
    this.eEnum = null;
    this.eAnnotations = createMetamodelContainmentEList(this, void 0, (annotation, owner) => annotation.setEModelElement(owner));
  }
  getName() {
    return this._name;
  }
  setName(value) {
    this._name = value;
  }
  getValue() {
    return this._value;
  }
  setValue(value) {
    this._value = value;
  }
  getInstance() {
    return this.instance;
  }
  setInstance(value) {
    this.instance = value;
  }
  /**
   * Returns the literal string, falling back to the name when no explicit
   * literal is set. In .ecore files the `literal` attribute is usually
   * omitted, so without this fallback lookups by literal would never match.
   */
  getLiteral() {
    return this.literal ?? this._name;
  }
  setLiteral(value) {
    this.literal = value;
  }
  getEEnum() {
    return this.eEnum;
  }
  setEEnum(value) {
    this.eEnum = value;
  }
  // EModelElement methods
  getEAnnotations() {
    return this.eAnnotations;
  }
  /**
   * Returns the literal, so that a literal converted to a string reads as the
   * value rather than as an object identity (#76).
   *
   * BasicEObject.toString() produces `EEnumLiteral@<hash>`, which is useful for
   * a model object but wrong here: since enum attributes hold the EEnumLiteral
   * itself, `String(value)` is what display, logging and comparison code hits.
   * Java EMF does the same - EEnumLiteralImpl.toString() returns getLiteral(),
   * which falls back to the name when no explicit literal is set.
   */
  toString() {
    return this.getLiteral() ?? "";
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  eClass() {
    return ecoreRegistry.getEEnumLiteralClass();
  }
  eGet(feature) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        return this._name;
      case "value":
        return this._value;
      case "instance":
        return this.instance;
      case "literal":
        return this.literal;
      case "eEnum":
        return this.eEnum;
      case "eAnnotations":
        return this.eAnnotations;
      default:
        return super.eGet(feature);
    }
  }
  eSet(feature, newValue) {
    const featureName = feature.getName();
    switch (featureName) {
      case "name":
        this._name = newValue;
        super.eSet(feature, newValue);
        break;
      case "value":
        this._value = typeof newValue === "number" ? newValue : parseInt(newValue, 10);
        super.eSet(feature, newValue);
        break;
      case "instance":
        this.instance = newValue;
        super.eSet(feature, newValue);
        break;
      case "literal":
        this.literal = newValue;
        super.eSet(feature, newValue);
        break;
      case "eEnum":
        this.eEnum = newValue;
        super.eSet(feature, newValue);
        break;
      case "eAnnotations":
        replaceListContents(this.eAnnotations, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEEnum.js
var BasicEEnum = class extends BasicEDataType {
  constructor() {
    super(...arguments);
    this.eLiterals = createMetamodelContainmentEList(this, void 0, (literal, owner) => literal.setEEnum(owner));
  }
  getELiterals() {
    return this.eLiterals;
  }
  /**
   * Returns the literal with the given name or ordinal value.
   */
  getEEnumLiteral(nameOrValue) {
    if (typeof nameOrValue === "string") {
      return this.eLiterals.find((l) => l.getName() === nameOrValue) || null;
    } else {
      return this.eLiterals.find((l) => l.getValue() === nameOrValue) || null;
    }
  }
  /**
   * Returns the literal with the given literal string.
   */
  getEEnumLiteralByLiteral(literal) {
    return this.eLiterals.find((l) => l.getLiteral() === literal) || null;
  }
  /**
   * Add a literal to this enum.
   */
  addLiteral(literal) {
    literal.setEEnum(this);
    this.eLiterals.push(literal);
  }
  eClass() {
    return ecoreRegistry.getEEnumClass();
  }
  eGet(feature) {
    const featureName = feature.getName();
    switch (featureName) {
      case "eLiterals":
        return this.eLiterals;
      default:
        return super.eGet(feature);
    }
  }
  eSet(feature, newValue) {
    const featureName = feature.getName();
    switch (featureName) {
      case "eLiterals":
        if (replaceListContents(this.eLiterals, newValue)) {
          for (const lit of this.eLiterals) {
            if (lit instanceof BasicEEnumLiteral) {
              lit.setEEnum(this);
            }
          }
        }
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEOperation.js
var BasicEOperation = class extends BasicEObject {
  constructor() {
    super(...arguments);
    this.name = null;
    this.eContainingClass = null;
    this.eType = null;
    this.eParameters = createMetamodelContainmentEList(this, void 0, (parameter, owner) => parameter.setEOperation(owner));
    this.eExceptions = createMetamodelEList(this);
    this.eGenericExceptions = createMetamodelContainmentEList(this);
    this.eAnnotations = createMetamodelContainmentEList(this, void 0, (annotation, owner) => annotation.setEModelElement(owner));
    this.eGenericType = null;
    this.eTypeParameters = createMetamodelContainmentEList(this);
    this.ordered = true;
    this.unique = true;
    this.lowerBound = 0;
    this.upperBound = 1;
  }
  getName() {
    return this.name;
  }
  setName(value) {
    this.name = value;
  }
  getEContainingClass() {
    return this.eContainingClass;
  }
  setEContainingClass(value) {
    this.eContainingClass = value;
  }
  getEType() {
    if (!this.eType && this.eGenericType) {
      return this.eGenericType.getERawType();
    }
    return this.eType;
  }
  getEGenericType() {
    return this.eGenericType;
  }
  setEGenericType(value) {
    this.eGenericType = value;
  }
  getETypeParameters() {
    return this.eTypeParameters;
  }
  setEType(value) {
    this.eType = value;
  }
  getEParameters() {
    return this.eParameters;
  }
  addParameter(parameter) {
    this.eParameters.add(parameter);
  }
  getEExceptions() {
    return this.eExceptions;
  }
  addException(exception) {
    this.eExceptions.add(exception);
  }
  getEGenericExceptions() {
    return this.eGenericExceptions;
  }
  isMany() {
    return this.upperBound < 0 || this.upperBound > 1;
  }
  isRequired() {
    return this.lowerBound >= 1;
  }
  getLowerBound() {
    return this.lowerBound;
  }
  setLowerBound(value) {
    this.lowerBound = value;
  }
  getUpperBound() {
    return this.upperBound;
  }
  setUpperBound(value) {
    this.upperBound = value;
  }
  getOperationID() {
    if (!this.eContainingClass)
      return -1;
    return this.eContainingClass.getOperationID(this);
  }
  isOverrideOf(someOperation) {
    if (this.name !== someOperation.getName()) {
      return false;
    }
    const myParams = this.eParameters;
    const otherParams = someOperation.getEParameters();
    if (myParams.length !== otherParams.length) {
      return false;
    }
    for (let i = 0; i < myParams.length; i++) {
      const myParamType = myParams[i].getEType();
      const otherParamType = otherParams[i].getEType();
      if (myParamType !== otherParamType) {
        return false;
      }
    }
    if (!this.eContainingClass || !someOperation.getEContainingClass()) {
      return false;
    }
    return this.eContainingClass.getEAllSuperTypes().includes(someOperation.getEContainingClass());
  }
  isOrdered() {
    return this.ordered;
  }
  setOrdered(value) {
    this.ordered = value;
  }
  isUnique() {
    return this.unique;
  }
  setUnique(value) {
    this.unique = value;
  }
  // EObject methods
  getEAnnotations() {
    return this.eAnnotations;
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  eClass() {
    return ecoreRegistry.getEOperationClass();
  }
  /**
   * Reflective get - binds the declared fields to the reflective API, so the
   * XMI loader and typed accessors see the same state.
   */
  eGet(feature) {
    switch (feature.getName()) {
      case "name":
        return this.name;
      case "eType":
        return this.eType;
      case "eGenericType":
        return this.eGenericType;
      case "eTypeParameters":
        return this.eTypeParameters;
      case "eParameters":
        return this.eParameters;
      case "eExceptions":
        return this.eExceptions;
      case "eGenericExceptions":
        return this.eGenericExceptions;
      case "eAnnotations":
        return this.eAnnotations;
      case "ordered":
        return this.ordered;
      case "unique":
        return this.unique;
      case "lowerBound":
        return this.lowerBound;
      case "upperBound":
        return this.upperBound;
      default:
        return super.eGet(feature);
    }
  }
  eSet(feature, newValue) {
    switch (feature.getName()) {
      case "name":
        this.name = newValue;
        break;
      case "eType":
        this.eType = newValue;
        break;
      case "eGenericType":
        this.eGenericType = newValue;
        break;
      case "eTypeParameters":
        replaceListContents(this.eTypeParameters, newValue);
        break;
      case "eParameters":
        replaceListContents(this.eParameters, newValue);
        break;
      case "eExceptions":
        replaceListContents(this.eExceptions, newValue);
        break;
      case "eGenericExceptions":
        replaceListContents(this.eGenericExceptions, newValue);
        break;
      case "eAnnotations":
        replaceListContents(this.eAnnotations, newValue);
        break;
      case "ordered":
        this.ordered = newValue === true || newValue === "true";
        break;
      case "unique":
        this.unique = newValue === true || newValue === "true";
        break;
      case "lowerBound":
        this.lowerBound = Number(newValue);
        break;
      case "upperBound":
        this.upperBound = Number(newValue);
        break;
    }
    super.eSet(feature, newValue);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEParameter.js
var BasicEParameter = class extends BasicEObject {
  constructor() {
    super(...arguments);
    this.name = null;
    this.eType = null;
    this.eOperation = null;
    this.eAnnotations = createMetamodelContainmentEList(this, void 0, (annotation, owner) => annotation.setEModelElement(owner));
    this.eGenericType = null;
    this.ordered = true;
    this.unique = true;
    this.lowerBound = 0;
    this.upperBound = 1;
  }
  getName() {
    return this.name;
  }
  setName(value) {
    this.name = value;
  }
  getEType() {
    if (!this.eType && this.eGenericType) {
      return this.eGenericType.getERawType();
    }
    return this.eType;
  }
  getEGenericType() {
    return this.eGenericType;
  }
  setEGenericType(value) {
    this.eGenericType = value;
  }
  setEType(value) {
    this.eType = value;
  }
  getEOperation() {
    return this.eOperation;
  }
  setEOperation(value) {
    this.eOperation = value;
  }
  isOrdered() {
    return this.ordered;
  }
  setOrdered(value) {
    this.ordered = value;
  }
  isUnique() {
    return this.unique;
  }
  setUnique(value) {
    this.unique = value;
  }
  isMany() {
    return this.upperBound < 0 || this.upperBound > 1;
  }
  isRequired() {
    return this.lowerBound >= 1;
  }
  getLowerBound() {
    return this.lowerBound;
  }
  setLowerBound(value) {
    this.lowerBound = value;
  }
  getUpperBound() {
    return this.upperBound;
  }
  setUpperBound(value) {
    this.upperBound = value;
  }
  getEAnnotations() {
    return this.eAnnotations;
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  eClass() {
    return ecoreRegistry.getEParameterClass();
  }
  /**
   * Reflective get - binds the declared fields to the reflective API, so the
   * XMI loader and typed accessors see the same state.
   */
  eGet(feature) {
    switch (feature.getName()) {
      case "name":
        return this.name;
      case "eType":
        return this.eType;
      case "eGenericType":
        return this.eGenericType;
      case "eAnnotations":
        return this.eAnnotations;
      case "ordered":
        return this.ordered;
      case "unique":
        return this.unique;
      case "lowerBound":
        return this.lowerBound;
      case "upperBound":
        return this.upperBound;
      default:
        return super.eGet(feature);
    }
  }
  eSet(feature, newValue) {
    switch (feature.getName()) {
      case "name":
        this.name = newValue;
        break;
      case "eType":
        this.eType = newValue;
        break;
      case "eGenericType":
        this.eGenericType = newValue;
        break;
      case "eAnnotations":
        replaceListContents(this.eAnnotations, newValue);
        break;
      case "ordered":
        this.ordered = newValue === true || newValue === "true";
        break;
      case "unique":
        this.unique = newValue === true || newValue === "true";
        break;
      case "lowerBound":
        this.lowerBound = Number(newValue);
        break;
      case "upperBound":
        this.upperBound = Number(newValue);
        break;
    }
    super.eSet(feature, newValue);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicEGenericType.js
var BasicEGenericType = class extends BasicEObject {
  constructor() {
    super(...arguments);
    this.eClassifier = null;
    this.eTypeParameter = null;
    this.eTypeArguments = createMetamodelContainmentEList(this);
    this.eUpperBound = null;
    this.eLowerBound = null;
  }
  getEClassifier() {
    return this.eClassifier;
  }
  setEClassifier(value) {
    this.eClassifier = value;
  }
  getETypeParameter() {
    return this.eTypeParameter;
  }
  setETypeParameter(value) {
    this.eTypeParameter = value;
  }
  getETypeArguments() {
    return this.eTypeArguments;
  }
  getEUpperBound() {
    return this.eUpperBound;
  }
  setEUpperBound(value) {
    this.eUpperBound = value;
  }
  getELowerBound() {
    return this.eLowerBound;
  }
  setELowerBound(value) {
    this.eLowerBound = value;
  }
  /**
   * The erasure of this generic type. For a classifier reference that is the
   * classifier itself; for a type parameter it is the erasure of its first
   * bound, mirroring Java EMF's EGenericTypeImpl.getERawType().
   */
  getERawType() {
    if (this.eClassifier) {
      return this.eClassifier;
    }
    if (this.eTypeParameter) {
      const bounds = this.eTypeParameter.getEBounds();
      if (bounds.length > 0) {
        return bounds[0].getERawType();
      }
    }
    if (this.eUpperBound) {
      return this.eUpperBound.getERawType();
    }
    return ecoreRegistry.getEObjectClass();
  }
  eClass() {
    return ecoreRegistry.getEGenericTypeClass();
  }
  eGet(feature) {
    switch (feature.getName()) {
      case "eClassifier":
        return this.eClassifier;
      case "eTypeParameter":
        return this.eTypeParameter;
      case "eTypeArguments":
        return this.eTypeArguments;
      case "eUpperBound":
        return this.eUpperBound;
      case "eLowerBound":
        return this.eLowerBound;
      default:
        return super.eGet(feature);
    }
  }
  eSet(feature, newValue) {
    switch (feature.getName()) {
      case "eClassifier":
        this.eClassifier = newValue;
        break;
      case "eTypeParameter":
        this.eTypeParameter = newValue;
        break;
      case "eTypeArguments":
        replaceListContents(this.eTypeArguments, newValue);
        break;
      case "eUpperBound":
        this.eUpperBound = newValue;
        break;
      case "eLowerBound":
        this.eLowerBound = newValue;
        break;
    }
    super.eSet(feature, newValue);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/runtime/BasicETypeParameter.js
var BasicETypeParameter = class extends BasicEObject {
  constructor() {
    super(...arguments);
    this.name = null;
    this.eBounds = createMetamodelContainmentEList(this);
    this.eAnnotations = createMetamodelContainmentEList(this, void 0, (annotation, owner) => annotation.setEModelElement(owner));
  }
  getName() {
    return this.name;
  }
  setName(value) {
    this.name = value;
  }
  getEBounds() {
    return this.eBounds;
  }
  getEAnnotations() {
    return this.eAnnotations;
  }
  getEAnnotation(source) {
    return this.eAnnotations.find((a) => a.getSource() === source) || null;
  }
  eClass() {
    return ecoreRegistry.getETypeParameterClass();
  }
  eGet(feature) {
    switch (feature.getName()) {
      case "name":
        return this.name;
      case "eBounds":
        return this.eBounds;
      case "eAnnotations":
        return this.eAnnotations;
      default:
        return super.eGet(feature);
    }
  }
  eSet(feature, newValue) {
    switch (feature.getName()) {
      case "name":
        this.name = newValue;
        break;
      case "eBounds":
        replaceListContents(this.eBounds, newValue);
        break;
      case "eAnnotations":
        replaceListContents(this.eAnnotations, newValue);
        break;
    }
    super.eSet(feature, newValue);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/ecore/XMLTypePackage.js
var XML_TYPE_NS_PREFIX = "ecore.xml.type";
var xmlTypePackageInstance = null;
function getXMLTypePackage() {
  if (!xmlTypePackageInstance) {
    xmlTypePackageInstance = new XMLTypePackageImpl();
    xmlTypePackageInstance.initialize();
    EPackageRegistry.INSTANCE.set(XML_TYPE_NS_URI, xmlTypePackageInstance);
  }
  return xmlTypePackageInstance;
}
var DATA_TYPE_DEFS = [
  // Commonly used
  ["AnySimpleType", "java.lang.Object"],
  ["AnyURI", "java.lang.String"],
  ["Base64Binary", "byte[]"],
  ["Boolean", "boolean"],
  ["BooleanObject", "java.lang.Boolean"],
  ["Byte", "byte"],
  ["ByteObject", "java.lang.Byte"],
  ["Date", "javax.xml.datatype.XMLGregorianCalendar"],
  ["DateTime", "javax.xml.datatype.XMLGregorianCalendar"],
  ["Decimal", "java.math.BigDecimal"],
  ["Double", "double"],
  ["DoubleObject", "java.lang.Double"],
  ["Duration", "javax.xml.datatype.Duration"],
  ["ENTITIES", "java.util.List"],
  ["ENTITIESBase", "java.util.List"],
  ["ENTITY", "java.lang.String"],
  ["Float", "float"],
  ["FloatObject", "java.lang.Float"],
  ["GDay", "javax.xml.datatype.XMLGregorianCalendar"],
  ["GMonth", "javax.xml.datatype.XMLGregorianCalendar"],
  ["GMonthDay", "javax.xml.datatype.XMLGregorianCalendar"],
  ["GYear", "javax.xml.datatype.XMLGregorianCalendar"],
  ["GYearMonth", "javax.xml.datatype.XMLGregorianCalendar"],
  ["HexBinary", "byte[]"],
  ["ID", "java.lang.String"],
  ["IDREF", "java.lang.String"],
  ["IDREFS", "java.util.List"],
  ["IDREFSBase", "java.util.List"],
  ["Int", "int"],
  ["Integer", "java.math.BigInteger"],
  ["IntObject", "java.lang.Integer"],
  ["Language", "java.lang.String"],
  ["Long", "long"],
  ["LongObject", "java.lang.Long"],
  ["Name", "java.lang.String"],
  ["NCName", "java.lang.String"],
  ["NegativeInteger", "java.math.BigInteger"],
  ["NMTOKEN", "java.lang.String"],
  ["NMTOKENS", "java.util.List"],
  ["NMTOKENSBase", "java.util.List"],
  ["NonNegativeInteger", "java.math.BigInteger"],
  ["NonPositiveInteger", "java.math.BigInteger"],
  ["NormalizedString", "java.lang.String"],
  ["NOTATION", "javax.xml.namespace.QName"],
  ["PositiveInteger", "java.math.BigInteger"],
  ["QName", "javax.xml.namespace.QName"],
  ["Short", "short"],
  ["ShortObject", "java.lang.Short"],
  ["String", "java.lang.String"],
  ["Time", "javax.xml.datatype.XMLGregorianCalendar"],
  ["Token", "java.lang.String"],
  ["UnsignedByte", "short"],
  ["UnsignedByteObject", "java.lang.Short"],
  ["UnsignedInt", "long"],
  ["UnsignedIntObject", "java.lang.Long"],
  ["UnsignedLong", "java.math.BigInteger"],
  ["UnsignedShort", "int"],
  ["UnsignedShortObject", "java.lang.Integer"]
];
var XMLTypePackageImpl = class extends BasicEPackage {
  constructor() {
    super();
    this._dataTypes = /* @__PURE__ */ new Map();
    this._initialized = false;
    this.setName("type");
    this.setNsURI(XML_TYPE_NS_URI);
    this.setNsPrefix(XML_TYPE_NS_PREFIX);
  }
  initialize() {
    if (this._initialized)
      return;
    this._initialized = true;
    for (const [name, instanceClassName] of DATA_TYPE_DEFS) {
      const dt = new BasicEDataType();
      dt.setName(name);
      dt.setInstanceClassName(instanceClassName);
      this.getEClassifiers().push(dt);
      this._dataTypes.set(name, dt);
    }
    for (const classifier of this.getEClassifiers()) {
      if ("setEPackage" in classifier) {
        classifier.setEPackage(this);
      }
    }
    const factory3 = new XMLTypeFactory(this);
    this.setEFactoryInstance(factory3);
    this.registerConverters();
  }
  registerConverters() {
    const boolConv = { fromString: (s) => s.toLowerCase() === "true" || s === "1", toString: (v) => String(v) };
    dataTypeRegistry.registerByName("Boolean", boolConv);
    dataTypeRegistry.registerByName("BooleanObject", boolConv);
    const intConv = { fromString: (s) => parseInt(s, 10), toString: (v) => String(v) };
    dataTypeRegistry.registerByName("Int", intConv);
    dataTypeRegistry.registerByName("IntObject", intConv);
    dataTypeRegistry.registerByName("Short", intConv);
    dataTypeRegistry.registerByName("ShortObject", intConv);
    dataTypeRegistry.registerByName("Byte", intConv);
    dataTypeRegistry.registerByName("ByteObject", intConv);
    dataTypeRegistry.registerByName("UnsignedByte", intConv);
    dataTypeRegistry.registerByName("UnsignedByteObject", intConv);
    dataTypeRegistry.registerByName("UnsignedShort", intConv);
    dataTypeRegistry.registerByName("UnsignedShortObject", intConv);
    dataTypeRegistry.registerByName("UnsignedInt", intConv);
    dataTypeRegistry.registerByName("UnsignedIntObject", intConv);
    const longConv = {
      fromString: (s) => {
        const n = parseInt(s, 10);
        return Math.abs(n) > Number.MAX_SAFE_INTEGER ? BigInt(s) : n;
      },
      toString: (v) => String(v)
    };
    dataTypeRegistry.registerByName("Long", longConv);
    dataTypeRegistry.registerByName("LongObject", longConv);
    const floatConv = { fromString: (s) => parseFloat(s), toString: (v) => String(v) };
    dataTypeRegistry.registerByName("Float", floatConv);
    dataTypeRegistry.registerByName("FloatObject", floatConv);
    dataTypeRegistry.registerByName("Double", floatConv);
    dataTypeRegistry.registerByName("DoubleObject", floatConv);
    const bigConv = { fromString: (s) => s, toString: (v) => v ?? "0" };
    dataTypeRegistry.registerByName("Decimal", bigConv);
    dataTypeRegistry.registerByName("Integer", bigConv);
    dataTypeRegistry.registerByName("NonNegativeInteger", bigConv);
    dataTypeRegistry.registerByName("NonPositiveInteger", bigConv);
    dataTypeRegistry.registerByName("NegativeInteger", bigConv);
    dataTypeRegistry.registerByName("PositiveInteger", bigConv);
    dataTypeRegistry.registerByName("UnsignedLong", bigConv);
    const strConv = { fromString: (s) => s, toString: (v) => v ?? "" };
    dataTypeRegistry.registerByName("String", strConv);
    dataTypeRegistry.registerByName("AnySimpleType", strConv);
    dataTypeRegistry.registerByName("AnyURI", strConv);
    dataTypeRegistry.registerByName("NormalizedString", strConv);
    dataTypeRegistry.registerByName("Token", strConv);
    dataTypeRegistry.registerByName("Name", strConv);
    dataTypeRegistry.registerByName("NCName", strConv);
    dataTypeRegistry.registerByName("Language", strConv);
    dataTypeRegistry.registerByName("ID", strConv);
    dataTypeRegistry.registerByName("IDREF", strConv);
    dataTypeRegistry.registerByName("ENTITY", strConv);
    dataTypeRegistry.registerByName("NMTOKEN", strConv);
    dataTypeRegistry.registerByName("Date", strConv);
    dataTypeRegistry.registerByName("DateTime", strConv);
    dataTypeRegistry.registerByName("Time", strConv);
    dataTypeRegistry.registerByName("Duration", strConv);
    dataTypeRegistry.registerByName("GDay", strConv);
    dataTypeRegistry.registerByName("GMonth", strConv);
    dataTypeRegistry.registerByName("GMonthDay", strConv);
    dataTypeRegistry.registerByName("GYear", strConv);
    dataTypeRegistry.registerByName("GYearMonth", strConv);
    dataTypeRegistry.registerByName("QName", strConv);
    dataTypeRegistry.registerByName("NOTATION", strConv);
  }
  getDataType(name) {
    return this._dataTypes.get(name) ?? null;
  }
};
var XMLTypeFactory = class extends BasicEFactory {
  constructor(ePackage) {
    super();
    this._ePackage = ePackage;
  }
  getEPackage() {
    return this._ePackage;
  }
  create(eClass) {
    return super.create(eClass);
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/ecore/EcorePackage.js
var ECORE_NS_URI = "http://www.eclipse.org/emf/2002/Ecore";
var ECORE_NS_PREFIX = "ecore";
var XML_TYPE_NS_URI = "http://www.eclipse.org/emf/2003/XMLType";
var ecorePackageInstance = null;
function getEcorePackage() {
  if (!ecorePackageInstance) {
    ecorePackageInstance = new EcorePackageImpl();
    ecorePackageInstance.initialize();
    registerEcorePackage();
    ecoreRegistry.register(getEcorePackage);
  }
  return ecorePackageInstance;
}
function registerEcorePackage() {
  if (ecorePackageInstance) {
    EPackageRegistry.INSTANCE.set(ECORE_NS_URI, ecorePackageInstance);
    getXMLTypePackage();
  }
}
var EcorePackageImpl = class extends BasicEPackage {
  constructor() {
    super();
    this._initialized = false;
    this.setName("ecore");
    this.setNsURI(ECORE_NS_URI);
    this.setNsPrefix(ECORE_NS_PREFIX);
  }
  /**
   * Initialize the package (called once)
   */
  initialize() {
    if (this._initialized)
      return;
    this._initialized = true;
    this.createDataTypes();
    this.createClasses();
    this.createAttributes();
    this.createReferences();
    this.initializeClassifierPackages();
    const factory3 = new EcoreFactory(this);
    this.setEFactoryInstance(factory3);
  }
  /**
   * Set the ePackage reference on all classifiers
   */
  initializeClassifierPackages() {
    for (const classifier of this.getEClassifiers()) {
      if ("setEPackage" in classifier) {
        classifier.setEPackage(this);
      }
    }
  }
  createDataTypes() {
    this._eBooleanDataType = new BasicEDataType();
    this._eBooleanDataType.setName("EBoolean");
    this._eBooleanDataType.setInstanceClassName("boolean");
    this.getEClassifiers().push(this._eBooleanDataType);
    this._eIntDataType = new BasicEDataType();
    this._eIntDataType.setName("EInt");
    this._eIntDataType.setInstanceClassName("int");
    this.getEClassifiers().push(this._eIntDataType);
    this._eStringDataType = new BasicEDataType();
    this._eStringDataType.setName("EString");
    this._eStringDataType.setInstanceClassName("java.lang.String");
    this.getEClassifiers().push(this._eStringDataType);
    this._eDoubleDataType = new BasicEDataType();
    this._eDoubleDataType.setName("EDouble");
    this._eDoubleDataType.setInstanceClassName("double");
    this.getEClassifiers().push(this._eDoubleDataType);
    this._eFloatDataType = new BasicEDataType();
    this._eFloatDataType.setName("EFloat");
    this._eFloatDataType.setInstanceClassName("float");
    this.getEClassifiers().push(this._eFloatDataType);
    this._eLongDataType = new BasicEDataType();
    this._eLongDataType.setName("ELong");
    this._eLongDataType.setInstanceClassName("long");
    this.getEClassifiers().push(this._eLongDataType);
    this._eShortDataType = new BasicEDataType();
    this._eShortDataType.setName("EShort");
    this._eShortDataType.setInstanceClassName("short");
    this.getEClassifiers().push(this._eShortDataType);
    this._eByteDataType = new BasicEDataType();
    this._eByteDataType.setName("EByte");
    this._eByteDataType.setInstanceClassName("byte");
    this.getEClassifiers().push(this._eByteDataType);
    this._eCharDataType = new BasicEDataType();
    this._eCharDataType.setName("EChar");
    this._eCharDataType.setInstanceClassName("char");
    this.getEClassifiers().push(this._eCharDataType);
    this._eDateDataType = new BasicEDataType();
    this._eDateDataType.setName("EDate");
    this._eDateDataType.setInstanceClassName("java.util.Date");
    this.getEClassifiers().push(this._eDateDataType);
    this._eBigIntegerDataType = new BasicEDataType();
    this._eBigIntegerDataType.setName("EBigInteger");
    this._eBigIntegerDataType.setInstanceClassName("java.math.BigInteger");
    this.getEClassifiers().push(this._eBigIntegerDataType);
    this._eBigDecimalDataType = new BasicEDataType();
    this._eBigDecimalDataType.setName("EBigDecimal");
    this._eBigDecimalDataType.setInstanceClassName("java.math.BigDecimal");
    this.getEClassifiers().push(this._eBigDecimalDataType);
    this._eFeatureMapEntryDataType = new BasicEDataType();
    this._eFeatureMapEntryDataType.setName("EFeatureMapEntry");
    this._eFeatureMapEntryDataType.setInstanceClassName("org.eclipse.emf.ecore.util.FeatureMap.Entry");
    this.getEClassifiers().push(this._eFeatureMapEntryDataType);
    this._eJavaObjectDataType = new BasicEDataType();
    this._eJavaObjectDataType.setName("EJavaObject");
    this._eJavaObjectDataType.setInstanceClassName("java.lang.Object");
    this.getEClassifiers().push(this._eJavaObjectDataType);
    this._eJavaClassDataType = new BasicEDataType();
    this._eJavaClassDataType.setName("EJavaClass");
    this._eJavaClassDataType.setInstanceClassName("java.lang.Class");
    this.getEClassifiers().push(this._eJavaClassDataType);
  }
  createClasses() {
    this._eObjectClass = new BasicEClass();
    this._eObjectClass.setName("EObject");
    this.getEClassifiers().push(this._eObjectClass);
    this._eModelElementClass = new BasicEClass();
    this._eModelElementClass.setName("EModelElement");
    this._eModelElementClass.setAbstract(true);
    this._eModelElementClass.getESuperTypes().push(this._eObjectClass);
    this.getEClassifiers().push(this._eModelElementClass);
    this._eNamedElementClass = new BasicEClass();
    this._eNamedElementClass.setName("ENamedElement");
    this._eNamedElementClass.setAbstract(true);
    this._eNamedElementClass.getESuperTypes().push(this._eModelElementClass);
    this.getEClassifiers().push(this._eNamedElementClass);
    this._eTypedElementClass = new BasicEClass();
    this._eTypedElementClass.setName("ETypedElement");
    this._eTypedElementClass.setAbstract(true);
    this._eTypedElementClass.getESuperTypes().push(this._eNamedElementClass);
    this.getEClassifiers().push(this._eTypedElementClass);
    this._eClassifierClass = new BasicEClass();
    this._eClassifierClass.setName("EClassifier");
    this._eClassifierClass.setAbstract(true);
    this._eClassifierClass.getESuperTypes().push(this._eNamedElementClass);
    this.getEClassifiers().push(this._eClassifierClass);
    this._eClassClass = new BasicEClass();
    this._eClassClass.setName("EClass");
    this._eClassClass.getESuperTypes().push(this._eClassifierClass);
    this.getEClassifiers().push(this._eClassClass);
    this._eDataTypeClass = new BasicEClass();
    this._eDataTypeClass.setName("EDataType");
    this._eDataTypeClass.getESuperTypes().push(this._eClassifierClass);
    this.getEClassifiers().push(this._eDataTypeClass);
    this._eEnumClass = new BasicEClass();
    this._eEnumClass.setName("EEnum");
    this._eEnumClass.getESuperTypes().push(this._eDataTypeClass);
    this.getEClassifiers().push(this._eEnumClass);
    this._eEnumLiteralClass = new BasicEClass();
    this._eEnumLiteralClass.setName("EEnumLiteral");
    this._eEnumLiteralClass.getESuperTypes().push(this._eNamedElementClass);
    this.getEClassifiers().push(this._eEnumLiteralClass);
    this._ePackageClass = new BasicEClass();
    this._ePackageClass.setName("EPackage");
    this._ePackageClass.getESuperTypes().push(this._eNamedElementClass);
    this.getEClassifiers().push(this._ePackageClass);
    this._eFactoryClass = new BasicEClass();
    this._eFactoryClass.setName("EFactory");
    this._eFactoryClass.getESuperTypes().push(this._eModelElementClass);
    this.getEClassifiers().push(this._eFactoryClass);
    this._eStructuralFeatureClass = new BasicEClass();
    this._eStructuralFeatureClass.setName("EStructuralFeature");
    this._eStructuralFeatureClass.setAbstract(true);
    this._eStructuralFeatureClass.getESuperTypes().push(this._eTypedElementClass);
    this.getEClassifiers().push(this._eStructuralFeatureClass);
    this._eAttributeClass = new BasicEClass();
    this._eAttributeClass.setName("EAttribute");
    this._eAttributeClass.getESuperTypes().push(this._eStructuralFeatureClass);
    this.getEClassifiers().push(this._eAttributeClass);
    this._eReferenceClass = new BasicEClass();
    this._eReferenceClass.setName("EReference");
    this._eReferenceClass.getESuperTypes().push(this._eStructuralFeatureClass);
    this.getEClassifiers().push(this._eReferenceClass);
    this._eOperationClass = new BasicEClass();
    this._eOperationClass.setName("EOperation");
    this._eOperationClass.getESuperTypes().push(this._eTypedElementClass);
    this.getEClassifiers().push(this._eOperationClass);
    this._eParameterClass = new BasicEClass();
    this._eParameterClass.setName("EParameter");
    this._eParameterClass.getESuperTypes().push(this._eTypedElementClass);
    this.getEClassifiers().push(this._eParameterClass);
    this._eAnnotationClass = new BasicEClass();
    this._eAnnotationClass.setName("EAnnotation");
    this._eAnnotationClass.getESuperTypes().push(this._eModelElementClass);
    this.getEClassifiers().push(this._eAnnotationClass);
    this._eTypeParameterClass = new BasicEClass();
    this._eTypeParameterClass.setName("ETypeParameter");
    this._eTypeParameterClass.getESuperTypes().push(this._eNamedElementClass);
    this.getEClassifiers().push(this._eTypeParameterClass);
    this._eGenericTypeClass = new BasicEClass();
    this._eGenericTypeClass.setName("EGenericType");
    this._eGenericTypeClass.getESuperTypes().push(this._eObjectClass);
    this.getEClassifiers().push(this._eGenericTypeClass);
    this._eStringToStringMapEntryClass = new BasicEClass();
    this._eStringToStringMapEntryClass.setName("EStringToStringMapEntry");
    this._eStringToStringMapEntryClass.getESuperTypes().push(this._eObjectClass);
    this.getEClassifiers().push(this._eStringToStringMapEntryClass);
  }
  createAttributes() {
    const nameAttr = new BasicEAttribute();
    nameAttr.setName("name");
    nameAttr.setEType(this._eStringDataType);
    this._eNamedElementClass.getEStructuralFeatures().push(nameAttr);
    const orderedAttr = new BasicEAttribute();
    orderedAttr.setName("ordered");
    orderedAttr.setEType(this._eBooleanDataType);
    orderedAttr.setDefaultValueLiteral("true");
    this._eTypedElementClass.getEStructuralFeatures().push(orderedAttr);
    const uniqueAttr = new BasicEAttribute();
    uniqueAttr.setName("unique");
    uniqueAttr.setEType(this._eBooleanDataType);
    uniqueAttr.setDefaultValueLiteral("true");
    this._eTypedElementClass.getEStructuralFeatures().push(uniqueAttr);
    const lowerBoundAttr = new BasicEAttribute();
    lowerBoundAttr.setName("lowerBound");
    lowerBoundAttr.setEType(this._eIntDataType);
    lowerBoundAttr.setDefaultValueLiteral("0");
    this._eTypedElementClass.getEStructuralFeatures().push(lowerBoundAttr);
    const upperBoundAttr = new BasicEAttribute();
    upperBoundAttr.setName("upperBound");
    upperBoundAttr.setEType(this._eIntDataType);
    upperBoundAttr.setDefaultValueLiteral("1");
    this._eTypedElementClass.getEStructuralFeatures().push(upperBoundAttr);
    const instanceClassNameAttr = new BasicEAttribute();
    instanceClassNameAttr.setName("instanceClassName");
    instanceClassNameAttr.setEType(this._eStringDataType);
    this._eClassifierClass.getEStructuralFeatures().push(instanceClassNameAttr);
    const abstractAttr = new BasicEAttribute();
    abstractAttr.setName("abstract");
    abstractAttr.setEType(this._eBooleanDataType);
    abstractAttr.setDefaultValueLiteral("false");
    this._eClassClass.getEStructuralFeatures().push(abstractAttr);
    const interfaceAttr = new BasicEAttribute();
    interfaceAttr.setName("interface");
    interfaceAttr.setEType(this._eBooleanDataType);
    interfaceAttr.setDefaultValueLiteral("false");
    this._eClassClass.getEStructuralFeatures().push(interfaceAttr);
    const nsURIAttr = new BasicEAttribute();
    nsURIAttr.setName("nsURI");
    nsURIAttr.setEType(this._eStringDataType);
    this._ePackageClass.getEStructuralFeatures().push(nsURIAttr);
    const nsPrefixAttr = new BasicEAttribute();
    nsPrefixAttr.setName("nsPrefix");
    nsPrefixAttr.setEType(this._eStringDataType);
    this._ePackageClass.getEStructuralFeatures().push(nsPrefixAttr);
    const changeableAttr = new BasicEAttribute();
    changeableAttr.setName("changeable");
    changeableAttr.setEType(this._eBooleanDataType);
    changeableAttr.setDefaultValueLiteral("true");
    this._eStructuralFeatureClass.getEStructuralFeatures().push(changeableAttr);
    const volatileAttr = new BasicEAttribute();
    volatileAttr.setName("volatile");
    volatileAttr.setEType(this._eBooleanDataType);
    volatileAttr.setDefaultValueLiteral("false");
    this._eStructuralFeatureClass.getEStructuralFeatures().push(volatileAttr);
    const transientAttr = new BasicEAttribute();
    transientAttr.setName("transient");
    transientAttr.setEType(this._eBooleanDataType);
    transientAttr.setDefaultValueLiteral("false");
    this._eStructuralFeatureClass.getEStructuralFeatures().push(transientAttr);
    const defaultValueLiteralAttr = new BasicEAttribute();
    defaultValueLiteralAttr.setName("defaultValueLiteral");
    defaultValueLiteralAttr.setEType(this._eStringDataType);
    this._eStructuralFeatureClass.getEStructuralFeatures().push(defaultValueLiteralAttr);
    const unsettableAttr = new BasicEAttribute();
    unsettableAttr.setName("unsettable");
    unsettableAttr.setEType(this._eBooleanDataType);
    unsettableAttr.setDefaultValueLiteral("false");
    this._eStructuralFeatureClass.getEStructuralFeatures().push(unsettableAttr);
    const derivedAttr = new BasicEAttribute();
    derivedAttr.setName("derived");
    derivedAttr.setEType(this._eBooleanDataType);
    derivedAttr.setDefaultValueLiteral("false");
    this._eStructuralFeatureClass.getEStructuralFeatures().push(derivedAttr);
    const idAttr = new BasicEAttribute();
    idAttr.setName("iD");
    idAttr.setEType(this._eBooleanDataType);
    idAttr.setDefaultValueLiteral("false");
    this._eAttributeClass.getEStructuralFeatures().push(idAttr);
    const containmentAttr = new BasicEAttribute();
    containmentAttr.setName("containment");
    containmentAttr.setEType(this._eBooleanDataType);
    containmentAttr.setDefaultValueLiteral("false");
    this._eReferenceClass.getEStructuralFeatures().push(containmentAttr);
    const resolveProxiesAttr = new BasicEAttribute();
    resolveProxiesAttr.setName("resolveProxies");
    resolveProxiesAttr.setEType(this._eBooleanDataType);
    resolveProxiesAttr.setDefaultValueLiteral("true");
    this._eReferenceClass.getEStructuralFeatures().push(resolveProxiesAttr);
    const valueAttr = new BasicEAttribute();
    valueAttr.setName("value");
    valueAttr.setEType(this._eIntDataType);
    valueAttr.setDefaultValueLiteral("0");
    this._eEnumLiteralClass.getEStructuralFeatures().push(valueAttr);
    const literalAttr = new BasicEAttribute();
    literalAttr.setName("literal");
    literalAttr.setEType(this._eStringDataType);
    this._eEnumLiteralClass.getEStructuralFeatures().push(literalAttr);
    const sourceAttr = new BasicEAttribute();
    sourceAttr.setName("source");
    sourceAttr.setEType(this._eStringDataType);
    this._eAnnotationClass.getEStructuralFeatures().push(sourceAttr);
    const keyAttr = new BasicEAttribute();
    keyAttr.setName("key");
    keyAttr.setEType(this._eStringDataType);
    this._eStringToStringMapEntryClass.getEStructuralFeatures().push(keyAttr);
    const mapValueAttr = new BasicEAttribute();
    mapValueAttr.setName("value");
    mapValueAttr.setEType(this._eStringDataType);
    this._eStringToStringMapEntryClass.getEStructuralFeatures().push(mapValueAttr);
    const serializableAttr = new BasicEAttribute();
    serializableAttr.setName("serializable");
    serializableAttr.setEType(this._eBooleanDataType);
    serializableAttr.setDefaultValueLiteral("true");
    this._eDataTypeClass.getEStructuralFeatures().push(serializableAttr);
  }
  createReferences() {
    const eAnnotationsRef = new BasicEReference();
    eAnnotationsRef.setName("eAnnotations");
    eAnnotationsRef.setEType(this._eAnnotationClass);
    eAnnotationsRef.setContainment(true);
    eAnnotationsRef.setUpperBound(-1);
    this._eModelElementClass.getEStructuralFeatures().push(eAnnotationsRef);
    const eTypeRef = new BasicEReference();
    eTypeRef.setName("eType");
    eTypeRef.setEType(this._eClassifierClass);
    this._eTypedElementClass.getEStructuralFeatures().push(eTypeRef);
    const eSuperTypesRef = new BasicEReference();
    eSuperTypesRef.setName("eSuperTypes");
    eSuperTypesRef.setEType(this._eClassClass);
    eSuperTypesRef.setUpperBound(-1);
    this._eClassClass.getEStructuralFeatures().push(eSuperTypesRef);
    const eStructuralFeaturesRef = new BasicEReference();
    eStructuralFeaturesRef.setName("eStructuralFeatures");
    eStructuralFeaturesRef.setEType(this._eStructuralFeatureClass);
    eStructuralFeaturesRef.setContainment(true);
    eStructuralFeaturesRef.setUpperBound(-1);
    this._eClassClass.getEStructuralFeatures().push(eStructuralFeaturesRef);
    const eOperationsRef = new BasicEReference();
    eOperationsRef.setName("eOperations");
    eOperationsRef.setEType(this._eOperationClass);
    eOperationsRef.setContainment(true);
    eOperationsRef.setUpperBound(-1);
    this._eClassClass.getEStructuralFeatures().push(eOperationsRef);
    const eClassifiersRef = new BasicEReference();
    eClassifiersRef.setName("eClassifiers");
    eClassifiersRef.setEType(this._eClassifierClass);
    eClassifiersRef.setContainment(true);
    eClassifiersRef.setUpperBound(-1);
    this._ePackageClass.getEStructuralFeatures().push(eClassifiersRef);
    const eSubpackagesRef = new BasicEReference();
    eSubpackagesRef.setName("eSubpackages");
    eSubpackagesRef.setEType(this._ePackageClass);
    eSubpackagesRef.setContainment(true);
    eSubpackagesRef.setUpperBound(-1);
    this._ePackageClass.getEStructuralFeatures().push(eSubpackagesRef);
    const eFactoryInstanceRef = new BasicEReference();
    eFactoryInstanceRef.setName("eFactoryInstance");
    eFactoryInstanceRef.setEType(this._eFactoryClass);
    this._ePackageClass.getEStructuralFeatures().push(eFactoryInstanceRef);
    const eLiteralsRef = new BasicEReference();
    eLiteralsRef.setName("eLiterals");
    eLiteralsRef.setEType(this._eEnumLiteralClass);
    eLiteralsRef.setContainment(true);
    eLiteralsRef.setUpperBound(-1);
    this._eEnumClass.getEStructuralFeatures().push(eLiteralsRef);
    const eOppositeRef = new BasicEReference();
    eOppositeRef.setName("eOpposite");
    eOppositeRef.setEType(this._eReferenceClass);
    this._eReferenceClass.getEStructuralFeatures().push(eOppositeRef);
    const eParametersRef = new BasicEReference();
    eParametersRef.setName("eParameters");
    eParametersRef.setEType(this._eParameterClass);
    eParametersRef.setContainment(true);
    eParametersRef.setUpperBound(-1);
    this._eOperationClass.getEStructuralFeatures().push(eParametersRef);
    const detailsRef = new BasicEReference();
    detailsRef.setName("details");
    detailsRef.setEType(this._eStringToStringMapEntryClass);
    detailsRef.setContainment(true);
    detailsRef.setUpperBound(-1);
    this._eAnnotationClass.getEStructuralFeatures().push(detailsRef);
    const contentsRef = new BasicEReference();
    contentsRef.setName("contents");
    contentsRef.setEType(this._eObjectClass);
    contentsRef.setContainment(true);
    contentsRef.setUpperBound(-1);
    this._eAnnotationClass.getEStructuralFeatures().push(contentsRef);
    const referencesRef = new BasicEReference();
    referencesRef.setName("references");
    referencesRef.setEType(this._eObjectClass);
    referencesRef.setUpperBound(-1);
    this._eAnnotationClass.getEStructuralFeatures().push(referencesRef);
    const eExceptionsRef = new BasicEReference();
    eExceptionsRef.setName("eExceptions");
    eExceptionsRef.setEType(this._eClassifierClass);
    eExceptionsRef.setUpperBound(-1);
    this._eOperationClass.getEStructuralFeatures().push(eExceptionsRef);
    const eKeysRef = new BasicEReference();
    eKeysRef.setName("eKeys");
    eKeysRef.setEType(this._eAttributeClass);
    eKeysRef.setUpperBound(-1);
    this._eReferenceClass.getEStructuralFeatures().push(eKeysRef);
    const eGenericTypeRef = new BasicEReference();
    eGenericTypeRef.setName("eGenericType");
    eGenericTypeRef.setEType(this._eGenericTypeClass);
    eGenericTypeRef.setContainment(true);
    this._eTypedElementClass.getEStructuralFeatures().push(eGenericTypeRef);
    const eTypeParametersRef = new BasicEReference();
    eTypeParametersRef.setName("eTypeParameters");
    eTypeParametersRef.setEType(this._eTypeParameterClass);
    eTypeParametersRef.setContainment(true);
    eTypeParametersRef.setUpperBound(-1);
    this._eClassifierClass.getEStructuralFeatures().push(eTypeParametersRef);
    const eGenericSuperTypesRef = new BasicEReference();
    eGenericSuperTypesRef.setName("eGenericSuperTypes");
    eGenericSuperTypesRef.setEType(this._eGenericTypeClass);
    eGenericSuperTypesRef.setContainment(true);
    eGenericSuperTypesRef.setUpperBound(-1);
    this._eClassClass.getEStructuralFeatures().push(eGenericSuperTypesRef);
    const eOperationTypeParametersRef = new BasicEReference();
    eOperationTypeParametersRef.setName("eTypeParameters");
    eOperationTypeParametersRef.setEType(this._eTypeParameterClass);
    eOperationTypeParametersRef.setContainment(true);
    eOperationTypeParametersRef.setUpperBound(-1);
    this._eOperationClass.getEStructuralFeatures().push(eOperationTypeParametersRef);
    const eGenericExceptionsRef = new BasicEReference();
    eGenericExceptionsRef.setName("eGenericExceptions");
    eGenericExceptionsRef.setEType(this._eGenericTypeClass);
    eGenericExceptionsRef.setContainment(true);
    eGenericExceptionsRef.setUpperBound(-1);
    this._eOperationClass.getEStructuralFeatures().push(eGenericExceptionsRef);
    const eBoundsRef = new BasicEReference();
    eBoundsRef.setName("eBounds");
    eBoundsRef.setEType(this._eGenericTypeClass);
    eBoundsRef.setContainment(true);
    eBoundsRef.setUpperBound(-1);
    this._eTypeParameterClass.getEStructuralFeatures().push(eBoundsRef);
    const eClassifierRef = new BasicEReference();
    eClassifierRef.setName("eClassifier");
    eClassifierRef.setEType(this._eClassifierClass);
    this._eGenericTypeClass.getEStructuralFeatures().push(eClassifierRef);
    const eTypeParameterRef = new BasicEReference();
    eTypeParameterRef.setName("eTypeParameter");
    eTypeParameterRef.setEType(this._eTypeParameterClass);
    this._eGenericTypeClass.getEStructuralFeatures().push(eTypeParameterRef);
    const eTypeArgumentsRef = new BasicEReference();
    eTypeArgumentsRef.setName("eTypeArguments");
    eTypeArgumentsRef.setEType(this._eGenericTypeClass);
    eTypeArgumentsRef.setContainment(true);
    eTypeArgumentsRef.setUpperBound(-1);
    this._eGenericTypeClass.getEStructuralFeatures().push(eTypeArgumentsRef);
    const eUpperBoundRef = new BasicEReference();
    eUpperBoundRef.setName("eUpperBound");
    eUpperBoundRef.setEType(this._eGenericTypeClass);
    eUpperBoundRef.setContainment(true);
    this._eGenericTypeClass.getEStructuralFeatures().push(eUpperBoundRef);
    const eLowerBoundRef = new BasicEReference();
    eLowerBoundRef.setName("eLowerBound");
    eLowerBoundRef.setEType(this._eGenericTypeClass);
    eLowerBoundRef.setContainment(true);
    this._eGenericTypeClass.getEStructuralFeatures().push(eLowerBoundRef);
  }
  // Getters for EClasses
  getEObjectClass() {
    return this._eObjectClass;
  }
  getEModelElementClass() {
    return this._eModelElementClass;
  }
  getENamedElementClass() {
    return this._eNamedElementClass;
  }
  getEClassifierClass() {
    return this._eClassifierClass;
  }
  getEClassClass() {
    return this._eClassClass;
  }
  getEDataTypeClass() {
    return this._eDataTypeClass;
  }
  getEEnumClass() {
    return this._eEnumClass;
  }
  getEEnumLiteralClass() {
    return this._eEnumLiteralClass;
  }
  getEPackageClass() {
    return this._ePackageClass;
  }
  getEFactoryClass() {
    return this._eFactoryClass;
  }
  getEStructuralFeatureClass() {
    return this._eStructuralFeatureClass;
  }
  getEAttributeClass() {
    return this._eAttributeClass;
  }
  getEReferenceClass() {
    return this._eReferenceClass;
  }
  getEOperationClass() {
    return this._eOperationClass;
  }
  getEParameterClass() {
    return this._eParameterClass;
  }
  getEAnnotationClass() {
    return this._eAnnotationClass;
  }
  getEGenericTypeClass() {
    return this._eGenericTypeClass;
  }
  getETypeParameterClass() {
    return this._eTypeParameterClass;
  }
  getEStringToStringMapEntryClass() {
    return this._eStringToStringMapEntryClass;
  }
  // Getters for EDataTypes
  getEBoolean() {
    return this._eBooleanDataType;
  }
  getEInt() {
    return this._eIntDataType;
  }
  getEString() {
    return this._eStringDataType;
  }
  getEDouble() {
    return this._eDoubleDataType;
  }
  getEFloat() {
    return this._eFloatDataType;
  }
  getELong() {
    return this._eLongDataType;
  }
  getEDate() {
    return this._eDateDataType;
  }
  getEShort() {
    return this._eShortDataType;
  }
  getEByte() {
    return this._eByteDataType;
  }
  getEChar() {
    return this._eCharDataType;
  }
  getEBigInteger() {
    return this._eBigIntegerDataType;
  }
  getEBigDecimal() {
    return this._eBigDecimalDataType;
  }
  getEJavaObject() {
    return this._eJavaObjectDataType;
  }
};
var EcoreFactory = class extends BasicEFactory {
  constructor(ePackage) {
    super();
    this._ePackage = ePackage;
  }
  getEPackage() {
    return this._ePackage;
  }
  create(eClass) {
    const className = eClass.getName();
    switch (className) {
      case "EClass":
        return new BasicEClass();
      case "EAttribute":
        return new BasicEAttribute();
      case "EReference":
        return new BasicEReference();
      case "EDataType":
        return new BasicEDataType();
      case "EEnum":
        return new BasicEEnum();
      case "EEnumLiteral":
        return new BasicEEnumLiteral();
      case "EAnnotation":
        return new BasicEAnnotation();
      case "EPackage":
        return new BasicEPackage();
      case "EOperation":
        return new BasicEOperation();
      case "EParameter":
        return new BasicEParameter();
      case "EGenericType":
        return new BasicEGenericType();
      case "ETypeParameter":
        return new BasicETypeParameter();
      default:
        return super.create(eClass);
    }
  }
};

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/ecore/EcoreValidator.js
var SOURCE = "org.eclipse.emf.ecore";
function error(diagnostic, message, data) {
  diagnostic.add(new BasicDiagnostic(4, SOURCE, message, data));
}
function warning(diagnostic, message, data) {
  diagnostic.add(new BasicDiagnostic(2, SOURCE, message, data));
}
var EcoreValidator = class {
  validate(eObject, diagnostic) {
    const eClass = eObject.eClass();
    if (!eClass)
      return true;
    const className = eClass.getName();
    switch (className) {
      case "EClass":
        return this.validateEClass(eObject, diagnostic);
      case "EPackage":
        return this.validateEPackage(eObject, diagnostic);
      case "EReference":
        return this.validateEReference(eObject, diagnostic);
      case "EAttribute":
        return this.validateEStructuralFeature(eObject, diagnostic);
      default:
        return true;
    }
  }
  validateEClass(obj, diagnostic) {
    const eClass = obj;
    let valid = true;
    const featureNames = /* @__PURE__ */ new Map();
    for (const feature of eClass.getEStructuralFeatures()) {
      const name = feature.getName?.();
      if (name) {
        const existing = featureNames.get(name);
        if (existing) {
          error(diagnostic, `The feature '${name}' is not unique in class '${eClass.getName()}'`, [obj]);
          valid = false;
        } else {
          featureNames.set(name, feature);
        }
      }
    }
    if (this.hasCircularSuperTypes(eClass)) {
      error(diagnostic, `The class '${eClass.getName()}' has a circular inheritance hierarchy`, [obj]);
      valid = false;
    }
    return valid;
  }
  hasCircularSuperTypes(eClass) {
    const visited = /* @__PURE__ */ new Set();
    const stack = [...eClass.getESuperTypes()];
    while (stack.length > 0) {
      const current = stack.pop();
      if (current === eClass)
        return true;
      if (visited.has(current))
        continue;
      visited.add(current);
      stack.push(...current.getESuperTypes());
    }
    return false;
  }
  validateEPackage(obj, diagnostic) {
    const pkg = obj;
    let valid = true;
    const nsURI = pkg.getNsURI();
    if (!nsURI || nsURI.trim().length === 0) {
      error(diagnostic, `The nsURI of package '${pkg.getName()}' must not be empty`, [obj]);
      valid = false;
    }
    const nsPrefix = pkg.getNsPrefix();
    if (nsPrefix !== null && nsPrefix !== void 0) {
      if (nsPrefix.includes(":")) {
        error(diagnostic, `The nsPrefix '${nsPrefix}' of package '${pkg.getName()}' must not contain ':'`, [obj]);
        valid = false;
      }
    }
    const classifierNames = /* @__PURE__ */ new Set();
    for (const classifier of pkg.getEClassifiers()) {
      const name = classifier.getName?.();
      if (name) {
        if (classifierNames.has(name)) {
          error(diagnostic, `The classifier name '${name}' is not unique in package '${pkg.getName()}'`, [obj]);
          valid = false;
        } else {
          classifierNames.add(name);
        }
      }
    }
    const subpkgNames = /* @__PURE__ */ new Set();
    for (const sub of pkg.getESubpackages()) {
      const name = sub.getName?.();
      if (name) {
        if (subpkgNames.has(name)) {
          error(diagnostic, `The subpackage name '${name}' is not unique in package '${pkg.getName()}'`, [obj]);
          valid = false;
        } else {
          subpkgNames.add(name);
        }
      }
    }
    return valid;
  }
  validateEReference(obj, diagnostic) {
    const ref = obj;
    let valid = this.validateEStructuralFeature(obj, diagnostic);
    const opposite = ref.getEOpposite?.();
    if (opposite) {
      if (ref.isContainment?.() && opposite.isContainment?.()) {
        error(diagnostic, `The opposite of a containment reference '${ref.getName()}' must not be a containment reference`, [obj]);
        valid = false;
      }
      const oppositeOpposite = opposite.getEOpposite?.();
      if (oppositeOpposite && oppositeOpposite !== ref) {
        error(diagnostic, `The opposite of reference '${ref.getName()}' does not point back to this reference`, [obj]);
        valid = false;
      }
    }
    return valid;
  }
  validateEStructuralFeature(obj, diagnostic) {
    const feature = obj;
    let valid = true;
    const lower = feature.getLowerBound();
    const upper = feature.getUpperBound();
    if (upper !== -1 && upper !== -2 && lower > upper) {
      error(diagnostic, `The lower bound ${lower} of feature '${feature.getName()}' must not exceed the upper bound ${upper}`, [obj]);
      valid = false;
    }
    if (lower < 0) {
      error(diagnostic, `The lower bound ${lower} of feature '${feature.getName()}' must not be negative`, [obj]);
      valid = false;
    }
    const eType = feature.getEType();
    if (!eType) {
      warning(diagnostic, `The feature '${feature.getName()}' has no type set`, [obj]);
    }
    return valid;
  }
};
EcoreValidator.INSTANCE = new EcoreValidator();

// ../emf.services/ddsr-ts-client/node_modules/.pnpm/@emfts+core@0.3.0-next.4_sax@1.6.0/node_modules/@emfts/core/dist/ecore/index.js
getEcorePackage();
var EResourceSetImpl = class extends BasicResourceSet {
  constructor() {
    super();
    this.getResourceFactoryRegistry().getExtensionToFactoryMap().set("ecore", new XMIResourceFactory());
    this.getResourceFactoryRegistry().getExtensionToFactoryMap().set("xmi", new XMIResourceFactory());
    this.getPackageRegistry().set(ECORE_NS_URI, getEcorePackage());
  }
  /**
   * Create resource and return with loadFromString support
   */
  createResource(uri) {
    const resource = super.createResource(uri);
    return resource;
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/PropertyImpl.js
var PropertyImpl = class _PropertyImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  // Private fields
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.PROPERTY;
  }
  // Getters and Setters
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PropertyImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PropertyImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PropertyImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PropertyImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/StringPropertyImpl.js
var StringPropertyImpl = class _StringPropertyImpl extends PropertyImpl {
  // Feature ID Constants (eLiterals)
  static VALUE = 1;
  // Private fields
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.STRING_PROPERTY;
  }
  // Getters and Setters
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_StringPropertyImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _StringPropertyImpl.VALUE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringPropertyImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringPropertyImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringPropertyImpl.VALUE:
        return this._value !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringPropertyImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/IntPropertyImpl.js
var IntPropertyImpl = class _IntPropertyImpl extends PropertyImpl {
  // Feature ID Constants (eLiterals)
  static VALUE = 1;
  // Private fields
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.INT_PROPERTY;
  }
  // Getters and Setters
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_IntPropertyImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _IntPropertyImpl.VALUE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _IntPropertyImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _IntPropertyImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _IntPropertyImpl.VALUE:
        return this._value !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _IntPropertyImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/LongPropertyImpl.js
var LongPropertyImpl = class _LongPropertyImpl extends PropertyImpl {
  // Feature ID Constants (eLiterals)
  static VALUE = 1;
  // Private fields
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.LONG_PROPERTY;
  }
  // Getters and Setters
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_LongPropertyImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _LongPropertyImpl.VALUE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LongPropertyImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LongPropertyImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LongPropertyImpl.VALUE:
        return this._value !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LongPropertyImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/DoublePropertyImpl.js
var DoublePropertyImpl = class _DoublePropertyImpl extends PropertyImpl {
  // Feature ID Constants (eLiterals)
  static VALUE = 1;
  // Private fields
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.DOUBLE_PROPERTY;
  }
  // Getters and Setters
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_DoublePropertyImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _DoublePropertyImpl.VALUE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _DoublePropertyImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _DoublePropertyImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _DoublePropertyImpl.VALUE:
        return this._value !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _DoublePropertyImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/FloatPropertyImpl.js
var FloatPropertyImpl = class _FloatPropertyImpl extends PropertyImpl {
  // Feature ID Constants (eLiterals)
  static VALUE = 1;
  // Private fields
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.FLOAT_PROPERTY;
  }
  // Getters and Setters
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_FloatPropertyImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _FloatPropertyImpl.VALUE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _FloatPropertyImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _FloatPropertyImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _FloatPropertyImpl.VALUE:
        return this._value !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _FloatPropertyImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ShortPropertyImpl.js
var ShortPropertyImpl = class _ShortPropertyImpl extends PropertyImpl {
  // Feature ID Constants (eLiterals)
  static VALUE = 1;
  // Private fields
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SHORT_PROPERTY;
  }
  // Getters and Setters
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ShortPropertyImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ShortPropertyImpl.VALUE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ShortPropertyImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ShortPropertyImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ShortPropertyImpl.VALUE:
        return this._value !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ShortPropertyImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/BoolPropertyImpl.js
var BoolPropertyImpl = class _BoolPropertyImpl extends PropertyImpl {
  // Feature ID Constants (eLiterals)
  static VALUE = 1;
  // Private fields
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.BOOL_PROPERTY;
  }
  // Getters and Setters
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_BoolPropertyImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _BoolPropertyImpl.VALUE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _BoolPropertyImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _BoolPropertyImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _BoolPropertyImpl.VALUE:
        return this._value !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _BoolPropertyImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/StringListPropertyImpl.js
var StringListPropertyImpl = class _StringListPropertyImpl extends PropertyImpl {
  // Feature ID Constants (eLiterals)
  static VALUE = 1;
  // Private fields
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.STRING_LIST_PROPERTY;
  }
  // Getters and Setters
  get value() {
    if (!this._value) {
      this._value = createBasicEList(this, this.eClass().getEStructuralFeature("value"));
    }
    return this._value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringListPropertyImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringListPropertyImpl.VALUE:
        this.value.clear();
        this.value.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringListPropertyImpl.VALUE:
        return this._value !== void 0 && !this._value.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringListPropertyImpl.VALUE:
        if (this._value)
          this._value.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/EObjectPropertyImpl.js
var EObjectPropertyImpl = class _EObjectPropertyImpl extends PropertyImpl {
  // Feature ID Constants (eLiterals)
  static VALUE = 1;
  // Private fields
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.E_OBJECT_PROPERTY;
  }
  // Getters and Setters
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_EObjectPropertyImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _EObjectPropertyImpl.VALUE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _EObjectPropertyImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _EObjectPropertyImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _EObjectPropertyImpl.VALUE:
        return this._value !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _EObjectPropertyImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceOperationImpl.js
var ServiceOperationImpl = class _ServiceOperationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static DESCRIPTION = 1;
  static PARAMETERS = 2;
  static RETURN_VALUE = 3;
  static EXCEPTIONS = 4;
  static PRECONDITIONS = 5;
  static POSTCONDITIONS = 6;
  static SECURITY = 7;
  static NAME = 0;
  // Private fields
  _description;
  _parameters;
  _returnValue;
  _exceptions;
  _preconditions;
  _postconditions;
  _security;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_OPERATION;
  }
  // Getters and Setters
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceOperationImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceOperationImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get parameters() {
    if (!this._parameters) {
      this._parameters = createContainmentEList(this, this.eClass().getEStructuralFeature("parameters"));
    }
    return this._parameters;
  }
  get returnValue() {
    return this._returnValue;
  }
  set returnValue(value) {
    const oldValue = this._returnValue;
    this._returnValue = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceOperationImpl.RETURN_VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceOperationImpl.RETURN_VALUE,
        merge: () => false
      });
    }
  }
  get exceptions() {
    if (!this._exceptions) {
      this._exceptions = createEObjectEList(this, this.eClass().getEStructuralFeature("exceptions"));
    }
    return this._exceptions;
  }
  get preconditions() {
    if (!this._preconditions) {
      this._preconditions = createContainmentEList(this, this.eClass().getEStructuralFeature("preconditions"));
    }
    return this._preconditions;
  }
  get postconditions() {
    if (!this._postconditions) {
      this._postconditions = createContainmentEList(this, this.eClass().getEStructuralFeature("postconditions"));
    }
    return this._postconditions;
  }
  get security() {
    return this._security;
  }
  set security(value) {
    const oldValue = this._security;
    this._security = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceOperationImpl.SECURITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceOperationImpl.SECURITY,
        merge: () => false
      });
    }
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceOperationImpl.DESCRIPTION:
        return this.description;
      case _ServiceOperationImpl.PARAMETERS:
        return this.parameters;
      case _ServiceOperationImpl.RETURN_VALUE:
        return this.returnValue;
      case _ServiceOperationImpl.EXCEPTIONS:
        return this.exceptions;
      case _ServiceOperationImpl.PRECONDITIONS:
        return this.preconditions;
      case _ServiceOperationImpl.POSTCONDITIONS:
        return this.postconditions;
      case _ServiceOperationImpl.SECURITY:
        return this.security;
      case _ServiceOperationImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceOperationImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationImpl.PARAMETERS:
        this.parameters.clear();
        this.parameters.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationImpl.RETURN_VALUE:
        this.returnValue = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationImpl.EXCEPTIONS:
        this.exceptions.clear();
        this.exceptions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationImpl.PRECONDITIONS:
        this.preconditions.clear();
        this.preconditions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationImpl.POSTCONDITIONS:
        this.postconditions.clear();
        this.postconditions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationImpl.SECURITY:
        this.security = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceOperationImpl.DESCRIPTION:
        return this._description !== void 0;
      case _ServiceOperationImpl.PARAMETERS:
        return this._parameters !== void 0 && !this._parameters.isEmpty();
      case _ServiceOperationImpl.RETURN_VALUE:
        return this._returnValue !== void 0;
      case _ServiceOperationImpl.EXCEPTIONS:
        return this._exceptions !== void 0 && !this._exceptions.isEmpty();
      case _ServiceOperationImpl.PRECONDITIONS:
        return this._preconditions !== void 0 && !this._preconditions.isEmpty();
      case _ServiceOperationImpl.POSTCONDITIONS:
        return this._postconditions !== void 0 && !this._postconditions.isEmpty();
      case _ServiceOperationImpl.SECURITY:
        return this._security !== void 0;
      case _ServiceOperationImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceOperationImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case _ServiceOperationImpl.PARAMETERS:
        if (this._parameters)
          this._parameters.clear();
        return;
      case _ServiceOperationImpl.RETURN_VALUE:
        this._returnValue = void 0;
        return;
      case _ServiceOperationImpl.EXCEPTIONS:
        if (this._exceptions)
          this._exceptions.clear();
        return;
      case _ServiceOperationImpl.PRECONDITIONS:
        if (this._preconditions)
          this._preconditions.clear();
        return;
      case _ServiceOperationImpl.POSTCONDITIONS:
        if (this._postconditions)
          this._postconditions.clear();
        return;
      case _ServiceOperationImpl.SECURITY:
        this._security = void 0;
        return;
      case _ServiceOperationImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ParameterImpl.js
var ParameterImpl = class _ParameterImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static INDEX = 1;
  static TYPE = 2;
  static E_TYPE = 3;
  static LOWER_BOUND = 4;
  static UPPER_BOUND = 5;
  static OPTIONAL = 6;
  static DEFAULT_VALUE = 7;
  static DESCRIPTION = 8;
  static CONSTRAINTS = 9;
  static NAME = 0;
  // Private fields
  _index = 0;
  _type;
  _eType;
  _lowerBound = 1;
  _upperBound = 1;
  _optional = false;
  _defaultValue;
  _description;
  _constraints;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.PARAMETER;
  }
  // Getters and Setters
  get index() {
    return this._index;
  }
  set index(value) {
    const oldValue = this._index;
    this._index = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ParameterImpl.INDEX),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ParameterImpl.INDEX,
        merge: () => false
      });
    }
  }
  get type() {
    return this._type;
  }
  set type(value) {
    const oldValue = this._type;
    this._type = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ParameterImpl.TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ParameterImpl.TYPE,
        merge: () => false
      });
    }
  }
  get eType() {
    return this._eType;
  }
  set eType(value) {
    const oldValue = this._eType;
    this._eType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ParameterImpl.E_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ParameterImpl.E_TYPE,
        merge: () => false
      });
    }
  }
  get lowerBound() {
    return this._lowerBound;
  }
  set lowerBound(value) {
    const oldValue = this._lowerBound;
    this._lowerBound = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ParameterImpl.LOWER_BOUND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ParameterImpl.LOWER_BOUND,
        merge: () => false
      });
    }
  }
  get upperBound() {
    return this._upperBound;
  }
  set upperBound(value) {
    const oldValue = this._upperBound;
    this._upperBound = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ParameterImpl.UPPER_BOUND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ParameterImpl.UPPER_BOUND,
        merge: () => false
      });
    }
  }
  get optional() {
    return this._optional;
  }
  set optional(value) {
    const oldValue = this._optional;
    this._optional = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ParameterImpl.OPTIONAL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ParameterImpl.OPTIONAL,
        merge: () => false
      });
    }
  }
  get defaultValue() {
    return this._defaultValue;
  }
  set defaultValue(value) {
    const oldValue = this._defaultValue;
    this._defaultValue = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ParameterImpl.DEFAULT_VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ParameterImpl.DEFAULT_VALUE,
        merge: () => false
      });
    }
  }
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ParameterImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ParameterImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get constraints() {
    if (!this._constraints) {
      this._constraints = createContainmentEList(this, this.eClass().getEStructuralFeature("constraints"));
    }
    return this._constraints;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ParameterImpl.INDEX:
        return this.index;
      case _ParameterImpl.TYPE:
        return this.type;
      case _ParameterImpl.E_TYPE:
        return this.eType;
      case _ParameterImpl.LOWER_BOUND:
        return this.lowerBound;
      case _ParameterImpl.UPPER_BOUND:
        return this.upperBound;
      case _ParameterImpl.OPTIONAL:
        return this.optional;
      case _ParameterImpl.DEFAULT_VALUE:
        return this.defaultValue;
      case _ParameterImpl.DESCRIPTION:
        return this.description;
      case _ParameterImpl.CONSTRAINTS:
        return this.constraints;
      case _ParameterImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ParameterImpl.INDEX:
        this.index = newValue;
        super.eSet(feature, newValue);
        break;
      case _ParameterImpl.TYPE:
        this.type = newValue;
        super.eSet(feature, newValue);
        break;
      case _ParameterImpl.E_TYPE:
        this.eType = newValue;
        super.eSet(feature, newValue);
        break;
      case _ParameterImpl.LOWER_BOUND:
        this.lowerBound = newValue;
        super.eSet(feature, newValue);
        break;
      case _ParameterImpl.UPPER_BOUND:
        this.upperBound = newValue;
        super.eSet(feature, newValue);
        break;
      case _ParameterImpl.OPTIONAL:
        this.optional = newValue;
        super.eSet(feature, newValue);
        break;
      case _ParameterImpl.DEFAULT_VALUE:
        this.defaultValue = newValue;
        super.eSet(feature, newValue);
        break;
      case _ParameterImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case _ParameterImpl.CONSTRAINTS:
        this.constraints.clear();
        this.constraints.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ParameterImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ParameterImpl.INDEX:
        return this._index !== 0;
      case _ParameterImpl.TYPE:
        return this._type !== void 0;
      case _ParameterImpl.E_TYPE:
        return this._eType !== void 0;
      case _ParameterImpl.LOWER_BOUND:
        return this._lowerBound !== 1;
      case _ParameterImpl.UPPER_BOUND:
        return this._upperBound !== 1;
      case _ParameterImpl.OPTIONAL:
        return this._optional !== false;
      case _ParameterImpl.DEFAULT_VALUE:
        return this._defaultValue !== void 0;
      case _ParameterImpl.DESCRIPTION:
        return this._description !== void 0;
      case _ParameterImpl.CONSTRAINTS:
        return this._constraints !== void 0 && !this._constraints.isEmpty();
      case _ParameterImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ParameterImpl.INDEX:
        this._index = 0;
        return;
      case _ParameterImpl.TYPE:
        this._type = void 0;
        return;
      case _ParameterImpl.E_TYPE:
        this._eType = void 0;
        return;
      case _ParameterImpl.LOWER_BOUND:
        this._lowerBound = 1;
        return;
      case _ParameterImpl.UPPER_BOUND:
        this._upperBound = 1;
        return;
      case _ParameterImpl.OPTIONAL:
        this._optional = false;
        return;
      case _ParameterImpl.DEFAULT_VALUE:
        this._defaultValue = void 0;
        return;
      case _ParameterImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case _ParameterImpl.CONSTRAINTS:
        if (this._constraints)
          this._constraints.clear();
        return;
      case _ParameterImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ParameterConstraintImpl.js
var ParameterConstraintImpl = class extends BasicEObject {
  // Feature ID Constants (eLiterals)
  // Private fields
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.PARAMETER_CONSTRAINT;
  }
  // Getters and Setters
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/RequiredConstraintImpl.js
var RequiredConstraintImpl = class extends ParameterConstraintImpl {
  // Feature ID Constants (eLiterals)
  // Private fields
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.REQUIRED_CONSTRAINT;
  }
  // Getters and Setters
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/NumericRangeConstraintImpl.js
var NumericRangeConstraintImpl = class _NumericRangeConstraintImpl extends ParameterConstraintImpl {
  // Feature ID Constants (eLiterals)
  static MIN = 0;
  static MAX = 1;
  static INCLUSIVE_MIN = 2;
  static INCLUSIVE_MAX = 3;
  // Private fields
  _min;
  _max;
  _inclusiveMin = true;
  _inclusiveMax = true;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT;
  }
  // Getters and Setters
  get min() {
    return this._min;
  }
  set min(value) {
    const oldValue = this._min;
    this._min = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_NumericRangeConstraintImpl.MIN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _NumericRangeConstraintImpl.MIN,
        merge: () => false
      });
    }
  }
  get max() {
    return this._max;
  }
  set max(value) {
    const oldValue = this._max;
    this._max = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_NumericRangeConstraintImpl.MAX),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _NumericRangeConstraintImpl.MAX,
        merge: () => false
      });
    }
  }
  get inclusiveMin() {
    return this._inclusiveMin;
  }
  set inclusiveMin(value) {
    const oldValue = this._inclusiveMin;
    this._inclusiveMin = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_NumericRangeConstraintImpl.INCLUSIVE_MIN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _NumericRangeConstraintImpl.INCLUSIVE_MIN,
        merge: () => false
      });
    }
  }
  get inclusiveMax() {
    return this._inclusiveMax;
  }
  set inclusiveMax(value) {
    const oldValue = this._inclusiveMax;
    this._inclusiveMax = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_NumericRangeConstraintImpl.INCLUSIVE_MAX),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _NumericRangeConstraintImpl.INCLUSIVE_MAX,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _NumericRangeConstraintImpl.MIN:
        return this.min;
      case _NumericRangeConstraintImpl.MAX:
        return this.max;
      case _NumericRangeConstraintImpl.INCLUSIVE_MIN:
        return this.inclusiveMin;
      case _NumericRangeConstraintImpl.INCLUSIVE_MAX:
        return this.inclusiveMax;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _NumericRangeConstraintImpl.MIN:
        this.min = newValue;
        super.eSet(feature, newValue);
        break;
      case _NumericRangeConstraintImpl.MAX:
        this.max = newValue;
        super.eSet(feature, newValue);
        break;
      case _NumericRangeConstraintImpl.INCLUSIVE_MIN:
        this.inclusiveMin = newValue;
        super.eSet(feature, newValue);
        break;
      case _NumericRangeConstraintImpl.INCLUSIVE_MAX:
        this.inclusiveMax = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _NumericRangeConstraintImpl.MIN:
        return this._min !== void 0;
      case _NumericRangeConstraintImpl.MAX:
        return this._max !== void 0;
      case _NumericRangeConstraintImpl.INCLUSIVE_MIN:
        return this._inclusiveMin !== true;
      case _NumericRangeConstraintImpl.INCLUSIVE_MAX:
        return this._inclusiveMax !== true;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _NumericRangeConstraintImpl.MIN:
        this._min = void 0;
        return;
      case _NumericRangeConstraintImpl.MAX:
        this._max = void 0;
        return;
      case _NumericRangeConstraintImpl.INCLUSIVE_MIN:
        this._inclusiveMin = true;
        return;
      case _NumericRangeConstraintImpl.INCLUSIVE_MAX:
        this._inclusiveMax = true;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/StringPatternConstraintImpl.js
var StringPatternConstraintImpl = class _StringPatternConstraintImpl extends ParameterConstraintImpl {
  // Feature ID Constants (eLiterals)
  static PATTERN = 0;
  static MIN_LENGTH = 1;
  static MAX_LENGTH = 2;
  // Private fields
  _pattern = "";
  _minLength;
  _maxLength;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.STRING_PATTERN_CONSTRAINT;
  }
  // Getters and Setters
  get pattern() {
    return this._pattern;
  }
  set pattern(value) {
    const oldValue = this._pattern;
    this._pattern = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_StringPatternConstraintImpl.PATTERN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _StringPatternConstraintImpl.PATTERN,
        merge: () => false
      });
    }
  }
  get minLength() {
    return this._minLength;
  }
  set minLength(value) {
    const oldValue = this._minLength;
    this._minLength = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_StringPatternConstraintImpl.MIN_LENGTH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _StringPatternConstraintImpl.MIN_LENGTH,
        merge: () => false
      });
    }
  }
  get maxLength() {
    return this._maxLength;
  }
  set maxLength(value) {
    const oldValue = this._maxLength;
    this._maxLength = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_StringPatternConstraintImpl.MAX_LENGTH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _StringPatternConstraintImpl.MAX_LENGTH,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringPatternConstraintImpl.PATTERN:
        return this.pattern;
      case _StringPatternConstraintImpl.MIN_LENGTH:
        return this.minLength;
      case _StringPatternConstraintImpl.MAX_LENGTH:
        return this.maxLength;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringPatternConstraintImpl.PATTERN:
        this.pattern = newValue;
        super.eSet(feature, newValue);
        break;
      case _StringPatternConstraintImpl.MIN_LENGTH:
        this.minLength = newValue;
        super.eSet(feature, newValue);
        break;
      case _StringPatternConstraintImpl.MAX_LENGTH:
        this.maxLength = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringPatternConstraintImpl.PATTERN:
        return this._pattern !== "";
      case _StringPatternConstraintImpl.MIN_LENGTH:
        return this._minLength !== void 0;
      case _StringPatternConstraintImpl.MAX_LENGTH:
        return this._maxLength !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _StringPatternConstraintImpl.PATTERN:
        this._pattern = "";
        return;
      case _StringPatternConstraintImpl.MIN_LENGTH:
        this._minLength = void 0;
        return;
      case _StringPatternConstraintImpl.MAX_LENGTH:
        this._maxLength = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/EnumerationConstraintImpl.js
var EnumerationConstraintImpl = class _EnumerationConstraintImpl extends ParameterConstraintImpl {
  // Feature ID Constants (eLiterals)
  static ALLOWED_VALUES = 0;
  // Private fields
  _allowedValues;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.ENUMERATION_CONSTRAINT;
  }
  // Getters and Setters
  get allowedValues() {
    if (!this._allowedValues) {
      this._allowedValues = createBasicEList(this, this.eClass().getEStructuralFeature("allowedValues"));
    }
    return this._allowedValues;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _EnumerationConstraintImpl.ALLOWED_VALUES:
        return this.allowedValues;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _EnumerationConstraintImpl.ALLOWED_VALUES:
        this.allowedValues.clear();
        this.allowedValues.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _EnumerationConstraintImpl.ALLOWED_VALUES:
        return this._allowedValues !== void 0 && !this._allowedValues.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _EnumerationConstraintImpl.ALLOWED_VALUES:
        if (this._allowedValues)
          this._allowedValues.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ExpressionLanguage.js
var ExpressionLanguage = {
  OCL: "OCL"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ExpressionConstraintImpl.js
var ExpressionConstraintImpl = class _ExpressionConstraintImpl extends ParameterConstraintImpl {
  // Feature ID Constants (eLiterals)
  static LANGUAGE = 1;
  static EXPRESSION = 2;
  static MESSAGE = 3;
  static NAME = 0;
  // Private fields
  _language = ExpressionLanguage.OCL;
  _expression = "";
  _message;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.EXPRESSION_CONSTRAINT;
  }
  // Getters and Setters
  get language() {
    return this._language;
  }
  set language(value) {
    const oldValue = this._language;
    this._language = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ExpressionConstraintImpl.LANGUAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ExpressionConstraintImpl.LANGUAGE,
        merge: () => false
      });
    }
  }
  get expression() {
    return this._expression;
  }
  set expression(value) {
    const oldValue = this._expression;
    this._expression = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ExpressionConstraintImpl.EXPRESSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ExpressionConstraintImpl.EXPRESSION,
        merge: () => false
      });
    }
  }
  get message() {
    return this._message;
  }
  set message(value) {
    const oldValue = this._message;
    this._message = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ExpressionConstraintImpl.MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ExpressionConstraintImpl.MESSAGE,
        merge: () => false
      });
    }
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ExpressionConstraintImpl.LANGUAGE:
        return this.language;
      case _ExpressionConstraintImpl.EXPRESSION:
        return this.expression;
      case _ExpressionConstraintImpl.MESSAGE:
        return this.message;
      case _ExpressionConstraintImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ExpressionConstraintImpl.LANGUAGE:
        this.language = newValue;
        super.eSet(feature, newValue);
        break;
      case _ExpressionConstraintImpl.EXPRESSION:
        this.expression = newValue;
        super.eSet(feature, newValue);
        break;
      case _ExpressionConstraintImpl.MESSAGE:
        this.message = newValue;
        super.eSet(feature, newValue);
        break;
      case _ExpressionConstraintImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ExpressionConstraintImpl.LANGUAGE:
        return this._language !== ExpressionLanguage.OCL;
      case _ExpressionConstraintImpl.EXPRESSION:
        return this._expression !== "";
      case _ExpressionConstraintImpl.MESSAGE:
        return this._message !== void 0;
      case _ExpressionConstraintImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ExpressionConstraintImpl.LANGUAGE:
        this._language = ExpressionLanguage.OCL;
        return;
      case _ExpressionConstraintImpl.EXPRESSION:
        this._expression = "";
        return;
      case _ExpressionConstraintImpl.MESSAGE:
        this._message = void 0;
        return;
      case _ExpressionConstraintImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/InvariantImpl.js
var InvariantImpl = class _InvariantImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static LANGUAGE = 1;
  static EXPRESSION = 2;
  static MESSAGE = 3;
  static NAME = 0;
  // Private fields
  _language = ExpressionLanguage.OCL;
  _expression = "";
  _message;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.INVARIANT;
  }
  // Getters and Setters
  get language() {
    return this._language;
  }
  set language(value) {
    const oldValue = this._language;
    this._language = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_InvariantImpl.LANGUAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _InvariantImpl.LANGUAGE,
        merge: () => false
      });
    }
  }
  get expression() {
    return this._expression;
  }
  set expression(value) {
    const oldValue = this._expression;
    this._expression = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_InvariantImpl.EXPRESSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _InvariantImpl.EXPRESSION,
        merge: () => false
      });
    }
  }
  get message() {
    return this._message;
  }
  set message(value) {
    const oldValue = this._message;
    this._message = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_InvariantImpl.MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _InvariantImpl.MESSAGE,
        merge: () => false
      });
    }
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _InvariantImpl.LANGUAGE:
        return this.language;
      case _InvariantImpl.EXPRESSION:
        return this.expression;
      case _InvariantImpl.MESSAGE:
        return this.message;
      case _InvariantImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _InvariantImpl.LANGUAGE:
        this.language = newValue;
        super.eSet(feature, newValue);
        break;
      case _InvariantImpl.EXPRESSION:
        this.expression = newValue;
        super.eSet(feature, newValue);
        break;
      case _InvariantImpl.MESSAGE:
        this.message = newValue;
        super.eSet(feature, newValue);
        break;
      case _InvariantImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _InvariantImpl.LANGUAGE:
        return this._language !== ExpressionLanguage.OCL;
      case _InvariantImpl.EXPRESSION:
        return this._expression !== "";
      case _InvariantImpl.MESSAGE:
        return this._message !== void 0;
      case _InvariantImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _InvariantImpl.LANGUAGE:
        this._language = ExpressionLanguage.OCL;
        return;
      case _InvariantImpl.EXPRESSION:
        this._expression = "";
        return;
      case _InvariantImpl.MESSAGE:
        this._message = void 0;
        return;
      case _InvariantImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/CollectionSizeConstraintImpl.js
var CollectionSizeConstraintImpl = class _CollectionSizeConstraintImpl extends ParameterConstraintImpl {
  // Feature ID Constants (eLiterals)
  static MIN_SIZE = 0;
  static MAX_SIZE = 1;
  // Private fields
  _minSize;
  _maxSize;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.COLLECTION_SIZE_CONSTRAINT;
  }
  // Getters and Setters
  get minSize() {
    return this._minSize;
  }
  set minSize(value) {
    const oldValue = this._minSize;
    this._minSize = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_CollectionSizeConstraintImpl.MIN_SIZE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _CollectionSizeConstraintImpl.MIN_SIZE,
        merge: () => false
      });
    }
  }
  get maxSize() {
    return this._maxSize;
  }
  set maxSize(value) {
    const oldValue = this._maxSize;
    this._maxSize = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_CollectionSizeConstraintImpl.MAX_SIZE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _CollectionSizeConstraintImpl.MAX_SIZE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _CollectionSizeConstraintImpl.MIN_SIZE:
        return this.minSize;
      case _CollectionSizeConstraintImpl.MAX_SIZE:
        return this.maxSize;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _CollectionSizeConstraintImpl.MIN_SIZE:
        this.minSize = newValue;
        super.eSet(feature, newValue);
        break;
      case _CollectionSizeConstraintImpl.MAX_SIZE:
        this.maxSize = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _CollectionSizeConstraintImpl.MIN_SIZE:
        return this._minSize !== void 0;
      case _CollectionSizeConstraintImpl.MAX_SIZE:
        return this._maxSize !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _CollectionSizeConstraintImpl.MIN_SIZE:
        this._minSize = void 0;
        return;
      case _CollectionSizeConstraintImpl.MAX_SIZE:
        this._maxSize = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceExceptionImpl.js
var ServiceExceptionImpl = class _ServiceExceptionImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static DESCRIPTION = 2;
  static TYPE = 3;
  static PROPERTIES = 4;
  static NAME = 0;
  static VERSION = 1;
  // Private fields
  _description;
  _type = "";
  _properties;
  _name = "";
  _version;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_EXCEPTION;
  }
  // Getters and Setters
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceExceptionImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceExceptionImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get type() {
    return this._type;
  }
  set type(value) {
    const oldValue = this._type;
    this._type = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceExceptionImpl.TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceExceptionImpl.TYPE,
        merge: () => false
      });
    }
  }
  get properties() {
    if (!this._properties) {
      this._properties = createContainmentEList(this, this.eClass().getEStructuralFeature("properties"));
    }
    return this._properties;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  get version() {
    return this._version;
  }
  set version(value) {
    this._version = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceExceptionImpl.DESCRIPTION:
        return this.description;
      case _ServiceExceptionImpl.TYPE:
        return this.type;
      case _ServiceExceptionImpl.PROPERTIES:
        return this.properties;
      case _ServiceExceptionImpl.NAME:
        return this.name;
      case _ServiceExceptionImpl.VERSION:
        return this.version;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceExceptionImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceExceptionImpl.TYPE:
        this.type = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceExceptionImpl.PROPERTIES:
        this.properties.clear();
        this.properties.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceExceptionImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceExceptionImpl.VERSION:
        this.version = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceExceptionImpl.DESCRIPTION:
        return this._description !== void 0;
      case _ServiceExceptionImpl.TYPE:
        return this._type !== "";
      case _ServiceExceptionImpl.PROPERTIES:
        return this._properties !== void 0 && !this._properties.isEmpty();
      case _ServiceExceptionImpl.NAME:
        return this._name !== "";
      case _ServiceExceptionImpl.VERSION:
        return this._version !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceExceptionImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case _ServiceExceptionImpl.TYPE:
        this._type = "";
        return;
      case _ServiceExceptionImpl.PROPERTIES:
        if (this._properties)
          this._properties.clear();
        return;
      case _ServiceExceptionImpl.NAME:
        this._name = "";
        return;
      case _ServiceExceptionImpl.VERSION:
        this._version = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/CatalogStatus.js
var CatalogStatus = {
  ACTIVE: "ACTIVE",
  DEPRECATED: "DEPRECATED"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/UpdatePolicy.js
var UpdatePolicy = {
  UNSPECIFIED: "UNSPECIFIED",
  EVERGREEN: "EVERGREEN",
  DEPRECATE_AND_DRAIN: "DEPRECATE_AND_DRAIN",
  HARD_CUTOVER: "HARD_CUTOVER"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceInterfaceImpl.js
var ServiceInterfaceImpl = class _ServiceInterfaceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static DESCRIPTION = 2;
  static OPERATIONS = 3;
  static EXCEPTIONS = 4;
  static INVARIANTS = 5;
  static STATUS = 6;
  static DEPRECATION_REASON = 7;
  static ADDED_BY = 8;
  static DEPRECATED_BY = 9;
  static REPLACED_BY = 10;
  static UPDATE_POLICY = 11;
  static SECURITY = 12;
  static NAME = 0;
  static VERSION = 1;
  // Private fields
  _description;
  _operations;
  _exceptions;
  _invariants;
  _status = CatalogStatus.ACTIVE;
  _deprecationReason;
  _addedBy;
  _deprecatedBy;
  _replacedBy;
  _updatePolicy = UpdatePolicy.UNSPECIFIED;
  _security;
  _name = "";
  _version;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_INTERFACE;
  }
  // Getters and Setters
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInterfaceImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInterfaceImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get operations() {
    if (!this._operations) {
      this._operations = createContainmentEList(this, this.eClass().getEStructuralFeature("operations"));
    }
    return this._operations;
  }
  get exceptions() {
    if (!this._exceptions) {
      this._exceptions = createContainmentEList(this, this.eClass().getEStructuralFeature("exceptions"));
    }
    return this._exceptions;
  }
  get invariants() {
    if (!this._invariants) {
      this._invariants = createContainmentEList(this, this.eClass().getEStructuralFeature("invariants"));
    }
    return this._invariants;
  }
  get status() {
    return this._status;
  }
  set status(value) {
    const oldValue = this._status;
    this._status = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInterfaceImpl.STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInterfaceImpl.STATUS,
        merge: () => false
      });
    }
  }
  get deprecationReason() {
    return this._deprecationReason;
  }
  set deprecationReason(value) {
    const oldValue = this._deprecationReason;
    this._deprecationReason = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInterfaceImpl.DEPRECATION_REASON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInterfaceImpl.DEPRECATION_REASON,
        merge: () => false
      });
    }
  }
  get addedBy() {
    return this._addedBy;
  }
  set addedBy(value) {
    const oldValue = this._addedBy;
    this._addedBy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInterfaceImpl.ADDED_BY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInterfaceImpl.ADDED_BY,
        merge: () => false
      });
    }
  }
  get deprecatedBy() {
    return this._deprecatedBy;
  }
  set deprecatedBy(value) {
    const oldValue = this._deprecatedBy;
    this._deprecatedBy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInterfaceImpl.DEPRECATED_BY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInterfaceImpl.DEPRECATED_BY,
        merge: () => false
      });
    }
  }
  get replacedBy() {
    return this._replacedBy;
  }
  set replacedBy(value) {
    const oldValue = this._replacedBy;
    this._replacedBy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInterfaceImpl.REPLACED_BY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInterfaceImpl.REPLACED_BY,
        merge: () => false
      });
    }
  }
  get updatePolicy() {
    return this._updatePolicy;
  }
  set updatePolicy(value) {
    const oldValue = this._updatePolicy;
    this._updatePolicy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInterfaceImpl.UPDATE_POLICY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInterfaceImpl.UPDATE_POLICY,
        merge: () => false
      });
    }
  }
  get security() {
    return this._security;
  }
  set security(value) {
    const oldValue = this._security;
    this._security = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInterfaceImpl.SECURITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInterfaceImpl.SECURITY,
        merge: () => false
      });
    }
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  get version() {
    return this._version;
  }
  set version(value) {
    this._version = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInterfaceImpl.DESCRIPTION:
        return this.description;
      case _ServiceInterfaceImpl.OPERATIONS:
        return this.operations;
      case _ServiceInterfaceImpl.EXCEPTIONS:
        return this.exceptions;
      case _ServiceInterfaceImpl.INVARIANTS:
        return this.invariants;
      case _ServiceInterfaceImpl.STATUS:
        return this.status;
      case _ServiceInterfaceImpl.DEPRECATION_REASON:
        return this.deprecationReason;
      case _ServiceInterfaceImpl.ADDED_BY:
        return this.addedBy;
      case _ServiceInterfaceImpl.DEPRECATED_BY:
        return this.deprecatedBy;
      case _ServiceInterfaceImpl.REPLACED_BY:
        return this.replacedBy;
      case _ServiceInterfaceImpl.UPDATE_POLICY:
        return this.updatePolicy;
      case _ServiceInterfaceImpl.SECURITY:
        return this.security;
      case _ServiceInterfaceImpl.NAME:
        return this.name;
      case _ServiceInterfaceImpl.VERSION:
        return this.version;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInterfaceImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.OPERATIONS:
        this.operations.clear();
        this.operations.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.EXCEPTIONS:
        this.exceptions.clear();
        this.exceptions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.INVARIANTS:
        this.invariants.clear();
        this.invariants.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.STATUS:
        this.status = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.DEPRECATION_REASON:
        this.deprecationReason = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.ADDED_BY:
        this.addedBy = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.DEPRECATED_BY:
        this.deprecatedBy = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.REPLACED_BY:
        this.replacedBy = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.UPDATE_POLICY:
        this.updatePolicy = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.SECURITY:
        this.security = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInterfaceImpl.VERSION:
        this.version = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInterfaceImpl.DESCRIPTION:
        return this._description !== void 0;
      case _ServiceInterfaceImpl.OPERATIONS:
        return this._operations !== void 0 && !this._operations.isEmpty();
      case _ServiceInterfaceImpl.EXCEPTIONS:
        return this._exceptions !== void 0 && !this._exceptions.isEmpty();
      case _ServiceInterfaceImpl.INVARIANTS:
        return this._invariants !== void 0 && !this._invariants.isEmpty();
      case _ServiceInterfaceImpl.STATUS:
        return this._status !== CatalogStatus.ACTIVE;
      case _ServiceInterfaceImpl.DEPRECATION_REASON:
        return this._deprecationReason !== void 0;
      case _ServiceInterfaceImpl.ADDED_BY:
        return this._addedBy !== void 0;
      case _ServiceInterfaceImpl.DEPRECATED_BY:
        return this._deprecatedBy !== void 0;
      case _ServiceInterfaceImpl.REPLACED_BY:
        return this._replacedBy !== void 0;
      case _ServiceInterfaceImpl.UPDATE_POLICY:
        return this._updatePolicy !== UpdatePolicy.UNSPECIFIED;
      case _ServiceInterfaceImpl.SECURITY:
        return this._security !== void 0;
      case _ServiceInterfaceImpl.NAME:
        return this._name !== "";
      case _ServiceInterfaceImpl.VERSION:
        return this._version !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInterfaceImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case _ServiceInterfaceImpl.OPERATIONS:
        if (this._operations)
          this._operations.clear();
        return;
      case _ServiceInterfaceImpl.EXCEPTIONS:
        if (this._exceptions)
          this._exceptions.clear();
        return;
      case _ServiceInterfaceImpl.INVARIANTS:
        if (this._invariants)
          this._invariants.clear();
        return;
      case _ServiceInterfaceImpl.STATUS:
        this._status = CatalogStatus.ACTIVE;
        return;
      case _ServiceInterfaceImpl.DEPRECATION_REASON:
        this._deprecationReason = void 0;
        return;
      case _ServiceInterfaceImpl.ADDED_BY:
        this._addedBy = void 0;
        return;
      case _ServiceInterfaceImpl.DEPRECATED_BY:
        this._deprecatedBy = void 0;
        return;
      case _ServiceInterfaceImpl.REPLACED_BY:
        this._replacedBy = void 0;
        return;
      case _ServiceInterfaceImpl.UPDATE_POLICY:
        this._updatePolicy = UpdatePolicy.UNSPECIFIED;
        return;
      case _ServiceInterfaceImpl.SECURITY:
        this._security = void 0;
        return;
      case _ServiceInterfaceImpl.NAME:
        this._name = "";
        return;
      case _ServiceInterfaceImpl.VERSION:
        this._version = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/LifecycleHookKind.js
var LifecycleHookKind = {
  ACTIVATE: "ACTIVATE",
  DEACTIVATE: "DEACTIVATE",
  MODIFIED: "MODIFIED",
  ACTIVATION_FIELD: "ACTIVATION_FIELD"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/LifecycleHookImpl.js
var LifecycleHookImpl = class _LifecycleHookImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static KIND = 1;
  static PARAMETER = 2;
  static NAME = 0;
  // Private fields
  _kind = LifecycleHookKind.ACTIVATE;
  _parameter;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.LIFECYCLE_HOOK;
  }
  // Getters and Setters
  get kind() {
    return this._kind;
  }
  set kind(value) {
    const oldValue = this._kind;
    this._kind = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_LifecycleHookImpl.KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _LifecycleHookImpl.KIND,
        merge: () => false
      });
    }
  }
  get parameter() {
    return this._parameter;
  }
  set parameter(value) {
    const oldValue = this._parameter;
    this._parameter = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_LifecycleHookImpl.PARAMETER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _LifecycleHookImpl.PARAMETER,
        merge: () => false
      });
    }
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LifecycleHookImpl.KIND:
        return this.kind;
      case _LifecycleHookImpl.PARAMETER:
        return this.parameter;
      case _LifecycleHookImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LifecycleHookImpl.KIND:
        this.kind = newValue;
        super.eSet(feature, newValue);
        break;
      case _LifecycleHookImpl.PARAMETER:
        this.parameter = newValue;
        super.eSet(feature, newValue);
        break;
      case _LifecycleHookImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LifecycleHookImpl.KIND:
        return this._kind !== LifecycleHookKind.ACTIVATE;
      case _LifecycleHookImpl.PARAMETER:
        return this._parameter !== void 0;
      case _LifecycleHookImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LifecycleHookImpl.KIND:
        this._kind = LifecycleHookKind.ACTIVATE;
        return;
      case _LifecycleHookImpl.PARAMETER:
        this._parameter = void 0;
        return;
      case _LifecycleHookImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ReferenceBindingKind.js
var ReferenceBindingKind = {
  BIND: "BIND",
  UNBIND: "UNBIND",
  UPDATED: "UPDATED",
  FIELD: "FIELD"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/FieldOption.js
var FieldOption = {
  REPLACE: "REPLACE",
  UPDATE: "UPDATE"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ReferenceBindingImpl.js
var ReferenceBindingImpl = class _ReferenceBindingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static KIND = 1;
  static FIELD_OPTION = 2;
  static NAME = 0;
  // Private fields
  _kind = ReferenceBindingKind.BIND;
  _fieldOption = FieldOption.REPLACE;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.REFERENCE_BINDING;
  }
  // Getters and Setters
  get kind() {
    return this._kind;
  }
  set kind(value) {
    const oldValue = this._kind;
    this._kind = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ReferenceBindingImpl.KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ReferenceBindingImpl.KIND,
        merge: () => false
      });
    }
  }
  get fieldOption() {
    return this._fieldOption;
  }
  set fieldOption(value) {
    const oldValue = this._fieldOption;
    this._fieldOption = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ReferenceBindingImpl.FIELD_OPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ReferenceBindingImpl.FIELD_OPTION,
        merge: () => false
      });
    }
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ReferenceBindingImpl.KIND:
        return this.kind;
      case _ReferenceBindingImpl.FIELD_OPTION:
        return this.fieldOption;
      case _ReferenceBindingImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ReferenceBindingImpl.KIND:
        this.kind = newValue;
        super.eSet(feature, newValue);
        break;
      case _ReferenceBindingImpl.FIELD_OPTION:
        this.fieldOption = newValue;
        super.eSet(feature, newValue);
        break;
      case _ReferenceBindingImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ReferenceBindingImpl.KIND:
        return this._kind !== ReferenceBindingKind.BIND;
      case _ReferenceBindingImpl.FIELD_OPTION:
        return this._fieldOption !== FieldOption.REPLACE;
      case _ReferenceBindingImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ReferenceBindingImpl.KIND:
        this._kind = ReferenceBindingKind.BIND;
        return;
      case _ReferenceBindingImpl.FIELD_OPTION:
        this._fieldOption = FieldOption.REPLACE;
        return;
      case _ReferenceBindingImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ReferenceCardinality.js
var ReferenceCardinality = {
  ZERO_OR_ONE: "ZERO_OR_ONE",
  ONE: "ONE",
  ZERO_OR_MANY: "ZERO_OR_MANY",
  ONE_OR_MANY: "ONE_OR_MANY"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ReferencePolicy.js
var ReferencePolicy = {
  STATIC: "STATIC",
  DYNAMIC: "DYNAMIC"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ReferencePolicyOption.js
var ReferencePolicyOption = {
  RELUCTANT: "RELUCTANT",
  GREEDY: "GREEDY"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceScope.js
var ServiceScope = {
  SINGLETON: "SINGLETON",
  BUNDLE: "BUNDLE",
  PROTOTYPE: "PROTOTYPE"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/CollectionType.js
var CollectionType = {
  SERVICE: "SERVICE",
  REFERENCE: "REFERENCE",
  SERVICEOBJECTS: "SERVICEOBJECTS",
  PROPERTIES: "PROPERTIES",
  TUPLE: "TUPLE"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ComponentReferenceImpl.js
var ComponentReferenceImpl = class _ComponentReferenceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static INTERFACE_NAME = 1;
  static CARDINALITY = 2;
  static POLICY = 3;
  static POLICY_OPTION = 4;
  static TARGET = 5;
  static SCOPE = 6;
  static COLLECTION_TYPE = 7;
  static PARAMETER = 8;
  static BINDINGS = 9;
  static NAME = 0;
  // Private fields
  _interfaceName = "";
  _cardinality = ReferenceCardinality.ONE;
  _policy = ReferencePolicy.STATIC;
  _policyOption = ReferencePolicyOption.RELUCTANT;
  _target;
  _scope = ServiceScope.BUNDLE;
  _collectionType = CollectionType.SERVICE;
  _parameter;
  _bindings;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.COMPONENT_REFERENCE;
  }
  // Getters and Setters
  get interfaceName() {
    return this._interfaceName;
  }
  set interfaceName(value) {
    const oldValue = this._interfaceName;
    this._interfaceName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentReferenceImpl.INTERFACE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentReferenceImpl.INTERFACE_NAME,
        merge: () => false
      });
    }
  }
  get cardinality() {
    return this._cardinality;
  }
  set cardinality(value) {
    const oldValue = this._cardinality;
    this._cardinality = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentReferenceImpl.CARDINALITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentReferenceImpl.CARDINALITY,
        merge: () => false
      });
    }
  }
  get policy() {
    return this._policy;
  }
  set policy(value) {
    const oldValue = this._policy;
    this._policy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentReferenceImpl.POLICY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentReferenceImpl.POLICY,
        merge: () => false
      });
    }
  }
  get policyOption() {
    return this._policyOption;
  }
  set policyOption(value) {
    const oldValue = this._policyOption;
    this._policyOption = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentReferenceImpl.POLICY_OPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentReferenceImpl.POLICY_OPTION,
        merge: () => false
      });
    }
  }
  get target() {
    return this._target;
  }
  set target(value) {
    const oldValue = this._target;
    this._target = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentReferenceImpl.TARGET),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentReferenceImpl.TARGET,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentReferenceImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentReferenceImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get collectionType() {
    return this._collectionType;
  }
  set collectionType(value) {
    const oldValue = this._collectionType;
    this._collectionType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentReferenceImpl.COLLECTION_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentReferenceImpl.COLLECTION_TYPE,
        merge: () => false
      });
    }
  }
  get parameter() {
    return this._parameter;
  }
  set parameter(value) {
    const oldValue = this._parameter;
    this._parameter = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentReferenceImpl.PARAMETER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentReferenceImpl.PARAMETER,
        merge: () => false
      });
    }
  }
  get bindings() {
    if (!this._bindings) {
      this._bindings = createContainmentEList(this, this.eClass().getEStructuralFeature("bindings"));
    }
    return this._bindings;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentReferenceImpl.INTERFACE_NAME:
        return this.interfaceName;
      case _ComponentReferenceImpl.CARDINALITY:
        return this.cardinality;
      case _ComponentReferenceImpl.POLICY:
        return this.policy;
      case _ComponentReferenceImpl.POLICY_OPTION:
        return this.policyOption;
      case _ComponentReferenceImpl.TARGET:
        return this.target;
      case _ComponentReferenceImpl.SCOPE:
        return this.scope;
      case _ComponentReferenceImpl.COLLECTION_TYPE:
        return this.collectionType;
      case _ComponentReferenceImpl.PARAMETER:
        return this.parameter;
      case _ComponentReferenceImpl.BINDINGS:
        return this.bindings;
      case _ComponentReferenceImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentReferenceImpl.INTERFACE_NAME:
        this.interfaceName = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentReferenceImpl.CARDINALITY:
        this.cardinality = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentReferenceImpl.POLICY:
        this.policy = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentReferenceImpl.POLICY_OPTION:
        this.policyOption = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentReferenceImpl.TARGET:
        this.target = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentReferenceImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentReferenceImpl.COLLECTION_TYPE:
        this.collectionType = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentReferenceImpl.PARAMETER:
        this.parameter = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentReferenceImpl.BINDINGS:
        this.bindings.clear();
        this.bindings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentReferenceImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentReferenceImpl.INTERFACE_NAME:
        return this._interfaceName !== "";
      case _ComponentReferenceImpl.CARDINALITY:
        return this._cardinality !== ReferenceCardinality.ONE;
      case _ComponentReferenceImpl.POLICY:
        return this._policy !== ReferencePolicy.STATIC;
      case _ComponentReferenceImpl.POLICY_OPTION:
        return this._policyOption !== ReferencePolicyOption.RELUCTANT;
      case _ComponentReferenceImpl.TARGET:
        return this._target !== void 0;
      case _ComponentReferenceImpl.SCOPE:
        return this._scope !== ServiceScope.BUNDLE;
      case _ComponentReferenceImpl.COLLECTION_TYPE:
        return this._collectionType !== CollectionType.SERVICE;
      case _ComponentReferenceImpl.PARAMETER:
        return this._parameter !== void 0;
      case _ComponentReferenceImpl.BINDINGS:
        return this._bindings !== void 0 && !this._bindings.isEmpty();
      case _ComponentReferenceImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentReferenceImpl.INTERFACE_NAME:
        this._interfaceName = "";
        return;
      case _ComponentReferenceImpl.CARDINALITY:
        this._cardinality = ReferenceCardinality.ONE;
        return;
      case _ComponentReferenceImpl.POLICY:
        this._policy = ReferencePolicy.STATIC;
        return;
      case _ComponentReferenceImpl.POLICY_OPTION:
        this._policyOption = ReferencePolicyOption.RELUCTANT;
        return;
      case _ComponentReferenceImpl.TARGET:
        this._target = void 0;
        return;
      case _ComponentReferenceImpl.SCOPE:
        this._scope = ServiceScope.BUNDLE;
        return;
      case _ComponentReferenceImpl.COLLECTION_TYPE:
        this._collectionType = CollectionType.SERVICE;
        return;
      case _ComponentReferenceImpl.PARAMETER:
        this._parameter = void 0;
        return;
      case _ComponentReferenceImpl.BINDINGS:
        if (this._bindings)
          this._bindings.clear();
        return;
      case _ComponentReferenceImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ConfigurationPolicy.js
var ConfigurationPolicy = {
  OPTIONAL: "OPTIONAL",
  REQUIRE: "REQUIRE",
  IGNORE: "IGNORE"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ComponentDescriptionImpl.js
var ComponentDescriptionImpl = class _ComponentDescriptionImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static FACTORY = 1;
  static SCOPE = 2;
  static IMPLEMENTATION_ID = 3;
  static DEFAULT_ENABLED = 4;
  static IMMEDIATE = 5;
  static CONFIGURATION_POLICY = 6;
  static CONFIGURATION_PID = 7;
  static SERVICE_INTERFACES = 8;
  static PROPERTIES = 9;
  static FACTORY_PROPERTIES = 10;
  static REFERENCES = 11;
  static LIFECYCLE_HOOKS = 12;
  static PROVIDER = 13;
  static NAME = 0;
  // Private fields
  _factory;
  _scope = ServiceScope.SINGLETON;
  _implementationId = "";
  _defaultEnabled = true;
  _immediate = false;
  _configurationPolicy = ConfigurationPolicy.OPTIONAL;
  _configurationPid;
  _serviceInterfaces;
  _properties;
  _factoryProperties;
  _references;
  _lifecycleHooks;
  _provider;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.COMPONENT_DESCRIPTION;
  }
  // Getters and Setters
  get factory() {
    return this._factory;
  }
  set factory(value) {
    const oldValue = this._factory;
    this._factory = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentDescriptionImpl.FACTORY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentDescriptionImpl.FACTORY,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentDescriptionImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentDescriptionImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get implementationId() {
    return this._implementationId;
  }
  set implementationId(value) {
    const oldValue = this._implementationId;
    this._implementationId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentDescriptionImpl.IMPLEMENTATION_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentDescriptionImpl.IMPLEMENTATION_ID,
        merge: () => false
      });
    }
  }
  get defaultEnabled() {
    return this._defaultEnabled;
  }
  set defaultEnabled(value) {
    const oldValue = this._defaultEnabled;
    this._defaultEnabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentDescriptionImpl.DEFAULT_ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentDescriptionImpl.DEFAULT_ENABLED,
        merge: () => false
      });
    }
  }
  get immediate() {
    return this._immediate;
  }
  set immediate(value) {
    const oldValue = this._immediate;
    this._immediate = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentDescriptionImpl.IMMEDIATE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentDescriptionImpl.IMMEDIATE,
        merge: () => false
      });
    }
  }
  get configurationPolicy() {
    return this._configurationPolicy;
  }
  set configurationPolicy(value) {
    const oldValue = this._configurationPolicy;
    this._configurationPolicy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentDescriptionImpl.CONFIGURATION_POLICY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentDescriptionImpl.CONFIGURATION_POLICY,
        merge: () => false
      });
    }
  }
  get configurationPid() {
    if (!this._configurationPid) {
      this._configurationPid = createBasicEList(this, this.eClass().getEStructuralFeature("configurationPid"));
    }
    return this._configurationPid;
  }
  get serviceInterfaces() {
    if (!this._serviceInterfaces) {
      this._serviceInterfaces = createEObjectEList(this, this.eClass().getEStructuralFeature("serviceInterfaces"));
    }
    return this._serviceInterfaces;
  }
  get properties() {
    if (!this._properties) {
      this._properties = createContainmentEList(this, this.eClass().getEStructuralFeature("properties"));
    }
    return this._properties;
  }
  get factoryProperties() {
    if (!this._factoryProperties) {
      this._factoryProperties = createContainmentEList(this, this.eClass().getEStructuralFeature("factoryProperties"));
    }
    return this._factoryProperties;
  }
  get references() {
    if (!this._references) {
      this._references = createContainmentEList(this, this.eClass().getEStructuralFeature("references"));
    }
    return this._references;
  }
  get lifecycleHooks() {
    if (!this._lifecycleHooks) {
      this._lifecycleHooks = createContainmentEList(this, this.eClass().getEStructuralFeature("lifecycleHooks"));
    }
    return this._lifecycleHooks;
  }
  get provider() {
    return this._provider;
  }
  set provider(value) {
    const oldValue = this._provider;
    this._provider = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentDescriptionImpl.PROVIDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentDescriptionImpl.PROVIDER,
        merge: () => false
      });
    }
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentDescriptionImpl.FACTORY:
        return this.factory;
      case _ComponentDescriptionImpl.SCOPE:
        return this.scope;
      case _ComponentDescriptionImpl.IMPLEMENTATION_ID:
        return this.implementationId;
      case _ComponentDescriptionImpl.DEFAULT_ENABLED:
        return this.defaultEnabled;
      case _ComponentDescriptionImpl.IMMEDIATE:
        return this.immediate;
      case _ComponentDescriptionImpl.CONFIGURATION_POLICY:
        return this.configurationPolicy;
      case _ComponentDescriptionImpl.CONFIGURATION_PID:
        return this.configurationPid;
      case _ComponentDescriptionImpl.SERVICE_INTERFACES:
        return this.serviceInterfaces;
      case _ComponentDescriptionImpl.PROPERTIES:
        return this.properties;
      case _ComponentDescriptionImpl.FACTORY_PROPERTIES:
        return this.factoryProperties;
      case _ComponentDescriptionImpl.REFERENCES:
        return this.references;
      case _ComponentDescriptionImpl.LIFECYCLE_HOOKS:
        return this.lifecycleHooks;
      case _ComponentDescriptionImpl.PROVIDER:
        return this.provider;
      case _ComponentDescriptionImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentDescriptionImpl.FACTORY:
        this.factory = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.IMPLEMENTATION_ID:
        this.implementationId = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.DEFAULT_ENABLED:
        this.defaultEnabled = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.IMMEDIATE:
        this.immediate = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.CONFIGURATION_POLICY:
        this.configurationPolicy = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.CONFIGURATION_PID:
        this.configurationPid.clear();
        this.configurationPid.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.SERVICE_INTERFACES:
        this.serviceInterfaces.clear();
        this.serviceInterfaces.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.PROPERTIES:
        this.properties.clear();
        this.properties.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.FACTORY_PROPERTIES:
        this.factoryProperties.clear();
        this.factoryProperties.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.REFERENCES:
        this.references.clear();
        this.references.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.LIFECYCLE_HOOKS:
        this.lifecycleHooks.clear();
        this.lifecycleHooks.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.PROVIDER:
        this.provider = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentDescriptionImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentDescriptionImpl.FACTORY:
        return this._factory !== void 0;
      case _ComponentDescriptionImpl.SCOPE:
        return this._scope !== ServiceScope.SINGLETON;
      case _ComponentDescriptionImpl.IMPLEMENTATION_ID:
        return this._implementationId !== "";
      case _ComponentDescriptionImpl.DEFAULT_ENABLED:
        return this._defaultEnabled !== true;
      case _ComponentDescriptionImpl.IMMEDIATE:
        return this._immediate !== false;
      case _ComponentDescriptionImpl.CONFIGURATION_POLICY:
        return this._configurationPolicy !== ConfigurationPolicy.OPTIONAL;
      case _ComponentDescriptionImpl.CONFIGURATION_PID:
        return this._configurationPid !== void 0 && !this._configurationPid.isEmpty();
      case _ComponentDescriptionImpl.SERVICE_INTERFACES:
        return this._serviceInterfaces !== void 0 && !this._serviceInterfaces.isEmpty();
      case _ComponentDescriptionImpl.PROPERTIES:
        return this._properties !== void 0 && !this._properties.isEmpty();
      case _ComponentDescriptionImpl.FACTORY_PROPERTIES:
        return this._factoryProperties !== void 0 && !this._factoryProperties.isEmpty();
      case _ComponentDescriptionImpl.REFERENCES:
        return this._references !== void 0 && !this._references.isEmpty();
      case _ComponentDescriptionImpl.LIFECYCLE_HOOKS:
        return this._lifecycleHooks !== void 0 && !this._lifecycleHooks.isEmpty();
      case _ComponentDescriptionImpl.PROVIDER:
        return this._provider !== void 0;
      case _ComponentDescriptionImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentDescriptionImpl.FACTORY:
        this._factory = void 0;
        return;
      case _ComponentDescriptionImpl.SCOPE:
        this._scope = ServiceScope.SINGLETON;
        return;
      case _ComponentDescriptionImpl.IMPLEMENTATION_ID:
        this._implementationId = "";
        return;
      case _ComponentDescriptionImpl.DEFAULT_ENABLED:
        this._defaultEnabled = true;
        return;
      case _ComponentDescriptionImpl.IMMEDIATE:
        this._immediate = false;
        return;
      case _ComponentDescriptionImpl.CONFIGURATION_POLICY:
        this._configurationPolicy = ConfigurationPolicy.OPTIONAL;
        return;
      case _ComponentDescriptionImpl.CONFIGURATION_PID:
        if (this._configurationPid)
          this._configurationPid.clear();
        return;
      case _ComponentDescriptionImpl.SERVICE_INTERFACES:
        if (this._serviceInterfaces)
          this._serviceInterfaces.clear();
        return;
      case _ComponentDescriptionImpl.PROPERTIES:
        if (this._properties)
          this._properties.clear();
        return;
      case _ComponentDescriptionImpl.FACTORY_PROPERTIES:
        if (this._factoryProperties)
          this._factoryProperties.clear();
        return;
      case _ComponentDescriptionImpl.REFERENCES:
        if (this._references)
          this._references.clear();
        return;
      case _ComponentDescriptionImpl.LIFECYCLE_HOOKS:
        if (this._lifecycleHooks)
          this._lifecycleHooks.clear();
        return;
      case _ComponentDescriptionImpl.PROVIDER:
        this._provider = void 0;
        return;
      case _ComponentDescriptionImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceProviderImpl.js
var ServiceProviderImpl = class _ServiceProviderImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SYMBOLIC_NAME = 2;
  static DESCRIPTIONS = 3;
  static IMPLEMENTATIONS = 4;
  static NAME = 0;
  static VERSION = 1;
  // Private fields
  _symbolicName = "";
  _descriptions;
  _implementations;
  _name = "";
  _version;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_PROVIDER;
  }
  // Getters and Setters
  get symbolicName() {
    return this._symbolicName;
  }
  set symbolicName(value) {
    const oldValue = this._symbolicName;
    this._symbolicName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceProviderImpl.SYMBOLIC_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceProviderImpl.SYMBOLIC_NAME,
        merge: () => false
      });
    }
  }
  get descriptions() {
    if (!this._descriptions) {
      this._descriptions = createContainmentEList(this, this.eClass().getEStructuralFeature("descriptions"));
    }
    return this._descriptions;
  }
  get implementations() {
    if (!this._implementations) {
      this._implementations = createContainmentEList(this, this.eClass().getEStructuralFeature("implementations"));
    }
    return this._implementations;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  get version() {
    return this._version;
  }
  set version(value) {
    this._version = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceProviderImpl.SYMBOLIC_NAME:
        return this.symbolicName;
      case _ServiceProviderImpl.DESCRIPTIONS:
        return this.descriptions;
      case _ServiceProviderImpl.IMPLEMENTATIONS:
        return this.implementations;
      case _ServiceProviderImpl.NAME:
        return this.name;
      case _ServiceProviderImpl.VERSION:
        return this.version;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceProviderImpl.SYMBOLIC_NAME:
        this.symbolicName = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceProviderImpl.DESCRIPTIONS:
        this.descriptions.clear();
        this.descriptions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceProviderImpl.IMPLEMENTATIONS:
        this.implementations.clear();
        this.implementations.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceProviderImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceProviderImpl.VERSION:
        this.version = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceProviderImpl.SYMBOLIC_NAME:
        return this._symbolicName !== "";
      case _ServiceProviderImpl.DESCRIPTIONS:
        return this._descriptions !== void 0 && !this._descriptions.isEmpty();
      case _ServiceProviderImpl.IMPLEMENTATIONS:
        return this._implementations !== void 0 && !this._implementations.isEmpty();
      case _ServiceProviderImpl.NAME:
        return this._name !== "";
      case _ServiceProviderImpl.VERSION:
        return this._version !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceProviderImpl.SYMBOLIC_NAME:
        this._symbolicName = "";
        return;
      case _ServiceProviderImpl.DESCRIPTIONS:
        if (this._descriptions)
          this._descriptions.clear();
        return;
      case _ServiceProviderImpl.IMPLEMENTATIONS:
        if (this._implementations)
          this._implementations.clear();
        return;
      case _ServiceProviderImpl.NAME:
        this._name = "";
        return;
      case _ServiceProviderImpl.VERSION:
        this._version = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceImplementationImpl.js
var ServiceImplementationImpl = class _ServiceImplementationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static DESCRIPTION = 2;
  static IMPLEMENTATION_ID = 3;
  static SERVICE_INTERFACES = 4;
  static FLAVORS = 5;
  static PROPERTIES = 6;
  static COMPONENT_DESCRIPTION = 7;
  static UPDATE_POLICY = 8;
  static REPLACES = 9;
  static CUTOVER_GRACE_MILLIS = 10;
  static CAPABILITIES = 11;
  static NAME = 0;
  static VERSION = 1;
  // Private fields
  _description;
  _implementationId = "";
  _serviceInterfaces;
  _flavors;
  _properties;
  _componentDescription;
  _updatePolicy = UpdatePolicy.UNSPECIFIED;
  _replaces;
  _cutoverGraceMillis;
  _capabilities;
  _name = "";
  _version;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_IMPLEMENTATION;
  }
  // Getters and Setters
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceImplementationImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceImplementationImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get implementationId() {
    return this._implementationId;
  }
  set implementationId(value) {
    const oldValue = this._implementationId;
    this._implementationId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceImplementationImpl.IMPLEMENTATION_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceImplementationImpl.IMPLEMENTATION_ID,
        merge: () => false
      });
    }
  }
  get serviceInterfaces() {
    if (!this._serviceInterfaces) {
      this._serviceInterfaces = createEObjectEList(this, this.eClass().getEStructuralFeature("serviceInterfaces"));
    }
    return this._serviceInterfaces;
  }
  get flavors() {
    if (!this._flavors) {
      this._flavors = createContainmentEList(this, this.eClass().getEStructuralFeature("flavors"));
    }
    return this._flavors;
  }
  get properties() {
    if (!this._properties) {
      this._properties = createContainmentEList(this, this.eClass().getEStructuralFeature("properties"));
    }
    return this._properties;
  }
  get componentDescription() {
    return this._componentDescription;
  }
  set componentDescription(value) {
    const oldValue = this._componentDescription;
    this._componentDescription = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceImplementationImpl.COMPONENT_DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceImplementationImpl.COMPONENT_DESCRIPTION,
        merge: () => false
      });
    }
  }
  get updatePolicy() {
    return this._updatePolicy;
  }
  set updatePolicy(value) {
    const oldValue = this._updatePolicy;
    this._updatePolicy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceImplementationImpl.UPDATE_POLICY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceImplementationImpl.UPDATE_POLICY,
        merge: () => false
      });
    }
  }
  get replaces() {
    return this._replaces;
  }
  set replaces(value) {
    const oldValue = this._replaces;
    this._replaces = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceImplementationImpl.REPLACES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceImplementationImpl.REPLACES,
        merge: () => false
      });
    }
  }
  get cutoverGraceMillis() {
    return this._cutoverGraceMillis;
  }
  set cutoverGraceMillis(value) {
    const oldValue = this._cutoverGraceMillis;
    this._cutoverGraceMillis = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceImplementationImpl.CUTOVER_GRACE_MILLIS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceImplementationImpl.CUTOVER_GRACE_MILLIS,
        merge: () => false
      });
    }
  }
  get capabilities() {
    if (!this._capabilities) {
      this._capabilities = createContainmentEList(this, this.eClass().getEStructuralFeature("capabilities"));
    }
    return this._capabilities;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  get version() {
    return this._version;
  }
  set version(value) {
    this._version = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceImplementationImpl.DESCRIPTION:
        return this.description;
      case _ServiceImplementationImpl.IMPLEMENTATION_ID:
        return this.implementationId;
      case _ServiceImplementationImpl.SERVICE_INTERFACES:
        return this.serviceInterfaces;
      case _ServiceImplementationImpl.FLAVORS:
        return this.flavors;
      case _ServiceImplementationImpl.PROPERTIES:
        return this.properties;
      case _ServiceImplementationImpl.COMPONENT_DESCRIPTION:
        return this.componentDescription;
      case _ServiceImplementationImpl.UPDATE_POLICY:
        return this.updatePolicy;
      case _ServiceImplementationImpl.REPLACES:
        return this.replaces;
      case _ServiceImplementationImpl.CUTOVER_GRACE_MILLIS:
        return this.cutoverGraceMillis;
      case _ServiceImplementationImpl.CAPABILITIES:
        return this.capabilities;
      case _ServiceImplementationImpl.NAME:
        return this.name;
      case _ServiceImplementationImpl.VERSION:
        return this.version;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceImplementationImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.IMPLEMENTATION_ID:
        this.implementationId = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.SERVICE_INTERFACES:
        this.serviceInterfaces.clear();
        this.serviceInterfaces.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.FLAVORS:
        this.flavors.clear();
        this.flavors.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.PROPERTIES:
        this.properties.clear();
        this.properties.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.COMPONENT_DESCRIPTION:
        this.componentDescription = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.UPDATE_POLICY:
        this.updatePolicy = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.REPLACES:
        this.replaces = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.CUTOVER_GRACE_MILLIS:
        this.cutoverGraceMillis = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.CAPABILITIES:
        this.capabilities.clear();
        this.capabilities.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceImplementationImpl.VERSION:
        this.version = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceImplementationImpl.DESCRIPTION:
        return this._description !== void 0;
      case _ServiceImplementationImpl.IMPLEMENTATION_ID:
        return this._implementationId !== "";
      case _ServiceImplementationImpl.SERVICE_INTERFACES:
        return this._serviceInterfaces !== void 0 && !this._serviceInterfaces.isEmpty();
      case _ServiceImplementationImpl.FLAVORS:
        return this._flavors !== void 0 && !this._flavors.isEmpty();
      case _ServiceImplementationImpl.PROPERTIES:
        return this._properties !== void 0 && !this._properties.isEmpty();
      case _ServiceImplementationImpl.COMPONENT_DESCRIPTION:
        return this._componentDescription !== void 0;
      case _ServiceImplementationImpl.UPDATE_POLICY:
        return this._updatePolicy !== UpdatePolicy.UNSPECIFIED;
      case _ServiceImplementationImpl.REPLACES:
        return this._replaces !== void 0;
      case _ServiceImplementationImpl.CUTOVER_GRACE_MILLIS:
        return this._cutoverGraceMillis !== void 0;
      case _ServiceImplementationImpl.CAPABILITIES:
        return this._capabilities !== void 0 && !this._capabilities.isEmpty();
      case _ServiceImplementationImpl.NAME:
        return this._name !== "";
      case _ServiceImplementationImpl.VERSION:
        return this._version !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceImplementationImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case _ServiceImplementationImpl.IMPLEMENTATION_ID:
        this._implementationId = "";
        return;
      case _ServiceImplementationImpl.SERVICE_INTERFACES:
        if (this._serviceInterfaces)
          this._serviceInterfaces.clear();
        return;
      case _ServiceImplementationImpl.FLAVORS:
        if (this._flavors)
          this._flavors.clear();
        return;
      case _ServiceImplementationImpl.PROPERTIES:
        if (this._properties)
          this._properties.clear();
        return;
      case _ServiceImplementationImpl.COMPONENT_DESCRIPTION:
        this._componentDescription = void 0;
        return;
      case _ServiceImplementationImpl.UPDATE_POLICY:
        this._updatePolicy = UpdatePolicy.UNSPECIFIED;
        return;
      case _ServiceImplementationImpl.REPLACES:
        this._replaces = void 0;
        return;
      case _ServiceImplementationImpl.CUTOVER_GRACE_MILLIS:
        this._cutoverGraceMillis = void 0;
        return;
      case _ServiceImplementationImpl.CAPABILITIES:
        if (this._capabilities)
          this._capabilities.clear();
        return;
      case _ServiceImplementationImpl.NAME:
        this._name = "";
        return;
      case _ServiceImplementationImpl.VERSION:
        this._version = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/FlavorKind.js
var FlavorKind = {
  REST: "REST",
  MQTT: "MQTT"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceFlavorImpl.js
var ServiceFlavorImpl = class _ServiceFlavorImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static KIND = 1;
  static OPERATION_FLAVORS = 2;
  static CAPABILITIES = 3;
  static SECURITY_SCHEMES = 4;
  static NAME = 0;
  // Private fields
  _kind = FlavorKind.REST;
  _operationFlavors;
  _capabilities;
  _securitySchemes;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_FLAVOR;
  }
  // Getters and Setters
  get kind() {
    return this._kind;
  }
  set kind(value) {
    const oldValue = this._kind;
    this._kind = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceFlavorImpl.KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceFlavorImpl.KIND,
        merge: () => false
      });
    }
  }
  get operationFlavors() {
    if (!this._operationFlavors) {
      this._operationFlavors = createContainmentEList(this, this.eClass().getEStructuralFeature("operationFlavors"));
    }
    return this._operationFlavors;
  }
  get capabilities() {
    if (!this._capabilities) {
      this._capabilities = createContainmentEList(this, this.eClass().getEStructuralFeature("capabilities"));
    }
    return this._capabilities;
  }
  get securitySchemes() {
    if (!this._securitySchemes) {
      this._securitySchemes = createContainmentEList(this, this.eClass().getEStructuralFeature("securitySchemes"));
    }
    return this._securitySchemes;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceFlavorImpl.KIND:
        return this.kind;
      case _ServiceFlavorImpl.OPERATION_FLAVORS:
        return this.operationFlavors;
      case _ServiceFlavorImpl.CAPABILITIES:
        return this.capabilities;
      case _ServiceFlavorImpl.SECURITY_SCHEMES:
        return this.securitySchemes;
      case _ServiceFlavorImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceFlavorImpl.KIND:
        this.kind = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceFlavorImpl.OPERATION_FLAVORS:
        this.operationFlavors.clear();
        this.operationFlavors.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceFlavorImpl.CAPABILITIES:
        this.capabilities.clear();
        this.capabilities.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceFlavorImpl.SECURITY_SCHEMES:
        this.securitySchemes.clear();
        this.securitySchemes.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceFlavorImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceFlavorImpl.KIND:
        return this._kind !== FlavorKind.REST;
      case _ServiceFlavorImpl.OPERATION_FLAVORS:
        return this._operationFlavors !== void 0 && !this._operationFlavors.isEmpty();
      case _ServiceFlavorImpl.CAPABILITIES:
        return this._capabilities !== void 0 && !this._capabilities.isEmpty();
      case _ServiceFlavorImpl.SECURITY_SCHEMES:
        return this._securitySchemes !== void 0 && !this._securitySchemes.isEmpty();
      case _ServiceFlavorImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceFlavorImpl.KIND:
        this._kind = FlavorKind.REST;
        return;
      case _ServiceFlavorImpl.OPERATION_FLAVORS:
        if (this._operationFlavors)
          this._operationFlavors.clear();
        return;
      case _ServiceFlavorImpl.CAPABILITIES:
        if (this._capabilities)
          this._capabilities.clear();
        return;
      case _ServiceFlavorImpl.SECURITY_SCHEMES:
        if (this._securitySchemes)
          this._securitySchemes.clear();
        return;
      case _ServiceFlavorImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/RestFlavorImpl.js
var RestFlavorImpl = class _RestFlavorImpl extends ServiceFlavorImpl {
  // Feature ID Constants (eLiterals)
  static HOST = 5;
  static BASE_PATH = 6;
  static CONTENT_TYPES = 7;
  // Private fields
  _host;
  _basePath = "";
  _contentTypes;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.REST_FLAVOR;
  }
  // Getters and Setters
  get host() {
    return this._host;
  }
  set host(value) {
    const oldValue = this._host;
    this._host = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RestFlavorImpl.HOST),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RestFlavorImpl.HOST,
        merge: () => false
      });
    }
  }
  get basePath() {
    return this._basePath;
  }
  set basePath(value) {
    const oldValue = this._basePath;
    this._basePath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RestFlavorImpl.BASE_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RestFlavorImpl.BASE_PATH,
        merge: () => false
      });
    }
  }
  get contentTypes() {
    if (!this._contentTypes) {
      this._contentTypes = createBasicEList(this, this.eClass().getEStructuralFeature("contentTypes"));
    }
    return this._contentTypes;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestFlavorImpl.HOST:
        return this.host;
      case _RestFlavorImpl.BASE_PATH:
        return this.basePath;
      case _RestFlavorImpl.CONTENT_TYPES:
        return this.contentTypes;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestFlavorImpl.HOST:
        this.host = newValue;
        super.eSet(feature, newValue);
        break;
      case _RestFlavorImpl.BASE_PATH:
        this.basePath = newValue;
        super.eSet(feature, newValue);
        break;
      case _RestFlavorImpl.CONTENT_TYPES:
        this.contentTypes.clear();
        this.contentTypes.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestFlavorImpl.HOST:
        return this._host !== void 0;
      case _RestFlavorImpl.BASE_PATH:
        return this._basePath !== "";
      case _RestFlavorImpl.CONTENT_TYPES:
        return this._contentTypes !== void 0 && !this._contentTypes.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestFlavorImpl.HOST:
        this._host = void 0;
        return;
      case _RestFlavorImpl.BASE_PATH:
        this._basePath = "";
        return;
      case _RestFlavorImpl.CONTENT_TYPES:
        if (this._contentTypes)
          this._contentTypes.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/MqttQos.js
var MqttQos = {
  AT_MOST_ONCE: "AT_MOST_ONCE",
  AT_LEAST_ONCE: "AT_LEAST_ONCE",
  EXACTLY_ONCE: "EXACTLY_ONCE"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/MqttFlavorImpl.js
var MqttFlavorImpl = class _MqttFlavorImpl extends ServiceFlavorImpl {
  // Feature ID Constants (eLiterals)
  static BROKERS = 5;
  static REQUEST_TOPIC = 6;
  static RESPONSE_TOPIC = 7;
  static DEFAULT_QOS = 8;
  static DEFAULT_RETAINED = 9;
  // Private fields
  _brokers;
  _requestTopic = "";
  _responseTopic;
  _defaultQos = MqttQos.AT_LEAST_ONCE;
  _defaultRetained = false;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.MQTT_FLAVOR;
  }
  // Getters and Setters
  get brokers() {
    if (!this._brokers) {
      this._brokers = createBasicEList(this, this.eClass().getEStructuralFeature("brokers"));
    }
    return this._brokers;
  }
  get requestTopic() {
    return this._requestTopic;
  }
  set requestTopic(value) {
    const oldValue = this._requestTopic;
    this._requestTopic = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttFlavorImpl.REQUEST_TOPIC),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttFlavorImpl.REQUEST_TOPIC,
        merge: () => false
      });
    }
  }
  get responseTopic() {
    return this._responseTopic;
  }
  set responseTopic(value) {
    const oldValue = this._responseTopic;
    this._responseTopic = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttFlavorImpl.RESPONSE_TOPIC),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttFlavorImpl.RESPONSE_TOPIC,
        merge: () => false
      });
    }
  }
  get defaultQos() {
    return this._defaultQos;
  }
  set defaultQos(value) {
    const oldValue = this._defaultQos;
    this._defaultQos = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttFlavorImpl.DEFAULT_QOS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttFlavorImpl.DEFAULT_QOS,
        merge: () => false
      });
    }
  }
  get defaultRetained() {
    return this._defaultRetained;
  }
  set defaultRetained(value) {
    const oldValue = this._defaultRetained;
    this._defaultRetained = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttFlavorImpl.DEFAULT_RETAINED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttFlavorImpl.DEFAULT_RETAINED,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MqttFlavorImpl.BROKERS:
        return this.brokers;
      case _MqttFlavorImpl.REQUEST_TOPIC:
        return this.requestTopic;
      case _MqttFlavorImpl.RESPONSE_TOPIC:
        return this.responseTopic;
      case _MqttFlavorImpl.DEFAULT_QOS:
        return this.defaultQos;
      case _MqttFlavorImpl.DEFAULT_RETAINED:
        return this.defaultRetained;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MqttFlavorImpl.BROKERS:
        this.brokers.clear();
        this.brokers.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _MqttFlavorImpl.REQUEST_TOPIC:
        this.requestTopic = newValue;
        super.eSet(feature, newValue);
        break;
      case _MqttFlavorImpl.RESPONSE_TOPIC:
        this.responseTopic = newValue;
        super.eSet(feature, newValue);
        break;
      case _MqttFlavorImpl.DEFAULT_QOS:
        this.defaultQos = newValue;
        super.eSet(feature, newValue);
        break;
      case _MqttFlavorImpl.DEFAULT_RETAINED:
        this.defaultRetained = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MqttFlavorImpl.BROKERS:
        return this._brokers !== void 0 && !this._brokers.isEmpty();
      case _MqttFlavorImpl.REQUEST_TOPIC:
        return this._requestTopic !== "";
      case _MqttFlavorImpl.RESPONSE_TOPIC:
        return this._responseTopic !== void 0;
      case _MqttFlavorImpl.DEFAULT_QOS:
        return this._defaultQos !== MqttQos.AT_LEAST_ONCE;
      case _MqttFlavorImpl.DEFAULT_RETAINED:
        return this._defaultRetained !== false;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MqttFlavorImpl.BROKERS:
        if (this._brokers)
          this._brokers.clear();
        return;
      case _MqttFlavorImpl.REQUEST_TOPIC:
        this._requestTopic = "";
        return;
      case _MqttFlavorImpl.RESPONSE_TOPIC:
        this._responseTopic = void 0;
        return;
      case _MqttFlavorImpl.DEFAULT_QOS:
        this._defaultQos = MqttQos.AT_LEAST_ONCE;
        return;
      case _MqttFlavorImpl.DEFAULT_RETAINED:
        this._defaultRetained = false;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/HttpMethod.js
var HttpMethod = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  PATCH: "PATCH",
  DELETE: "DELETE",
  HEAD: "HEAD",
  OPTIONS: "OPTIONS"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceOperationFlavorImpl.js
var ServiceOperationFlavorImpl = class _ServiceOperationFlavorImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static OPERATION = 1;
  static CONSUMES = 2;
  static PRODUCES = 3;
  static NAME = 0;
  // Private fields
  _operation;
  _consumes;
  _produces;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR;
  }
  // Getters and Setters
  get operation() {
    return this._operation;
  }
  set operation(value) {
    const oldValue = this._operation;
    this._operation = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceOperationFlavorImpl.OPERATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceOperationFlavorImpl.OPERATION,
        merge: () => false
      });
    }
  }
  get consumes() {
    if (!this._consumes) {
      this._consumes = createBasicEList(this, this.eClass().getEStructuralFeature("consumes"));
    }
    return this._consumes;
  }
  get produces() {
    if (!this._produces) {
      this._produces = createBasicEList(this, this.eClass().getEStructuralFeature("produces"));
    }
    return this._produces;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceOperationFlavorImpl.OPERATION:
        return this.operation;
      case _ServiceOperationFlavorImpl.CONSUMES:
        return this.consumes;
      case _ServiceOperationFlavorImpl.PRODUCES:
        return this.produces;
      case _ServiceOperationFlavorImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceOperationFlavorImpl.OPERATION:
        this.operation = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationFlavorImpl.CONSUMES:
        this.consumes.clear();
        this.consumes.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationFlavorImpl.PRODUCES:
        this.produces.clear();
        this.produces.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceOperationFlavorImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceOperationFlavorImpl.OPERATION:
        return this._operation !== void 0;
      case _ServiceOperationFlavorImpl.CONSUMES:
        return this._consumes !== void 0 && !this._consumes.isEmpty();
      case _ServiceOperationFlavorImpl.PRODUCES:
        return this._produces !== void 0 && !this._produces.isEmpty();
      case _ServiceOperationFlavorImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceOperationFlavorImpl.OPERATION:
        this._operation = void 0;
        return;
      case _ServiceOperationFlavorImpl.CONSUMES:
        if (this._consumes)
          this._consumes.clear();
        return;
      case _ServiceOperationFlavorImpl.PRODUCES:
        if (this._produces)
          this._produces.clear();
        return;
      case _ServiceOperationFlavorImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/RestOperationFlavorImpl.js
var RestOperationFlavorImpl = class _RestOperationFlavorImpl extends ServiceOperationFlavorImpl {
  // Feature ID Constants (eLiterals)
  static METHOD = 4;
  static PATH = 5;
  static RETURN_CODES = 6;
  static PARAMETER_BINDINGS = 7;
  static EXCEPTION_BINDINGS = 8;
  // Private fields
  _method = HttpMethod.GET;
  _path;
  _returnCodes;
  _parameterBindings;
  _exceptionBindings;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.REST_OPERATION_FLAVOR;
  }
  // Getters and Setters
  get method() {
    return this._method;
  }
  set method(value) {
    const oldValue = this._method;
    this._method = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RestOperationFlavorImpl.METHOD),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RestOperationFlavorImpl.METHOD,
        merge: () => false
      });
    }
  }
  get path() {
    return this._path;
  }
  set path(value) {
    const oldValue = this._path;
    this._path = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RestOperationFlavorImpl.PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RestOperationFlavorImpl.PATH,
        merge: () => false
      });
    }
  }
  get returnCodes() {
    if (!this._returnCodes) {
      this._returnCodes = createBasicEList(this, this.eClass().getEStructuralFeature("returnCodes"));
    }
    return this._returnCodes;
  }
  get parameterBindings() {
    if (!this._parameterBindings) {
      this._parameterBindings = createContainmentEList(this, this.eClass().getEStructuralFeature("parameterBindings"));
    }
    return this._parameterBindings;
  }
  get exceptionBindings() {
    if (!this._exceptionBindings) {
      this._exceptionBindings = createContainmentEList(this, this.eClass().getEStructuralFeature("exceptionBindings"));
    }
    return this._exceptionBindings;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestOperationFlavorImpl.METHOD:
        return this.method;
      case _RestOperationFlavorImpl.PATH:
        return this.path;
      case _RestOperationFlavorImpl.RETURN_CODES:
        return this.returnCodes;
      case _RestOperationFlavorImpl.PARAMETER_BINDINGS:
        return this.parameterBindings;
      case _RestOperationFlavorImpl.EXCEPTION_BINDINGS:
        return this.exceptionBindings;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestOperationFlavorImpl.METHOD:
        this.method = newValue;
        super.eSet(feature, newValue);
        break;
      case _RestOperationFlavorImpl.PATH:
        this.path = newValue;
        super.eSet(feature, newValue);
        break;
      case _RestOperationFlavorImpl.RETURN_CODES:
        this.returnCodes.clear();
        this.returnCodes.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _RestOperationFlavorImpl.PARAMETER_BINDINGS:
        this.parameterBindings.clear();
        this.parameterBindings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _RestOperationFlavorImpl.EXCEPTION_BINDINGS:
        this.exceptionBindings.clear();
        this.exceptionBindings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestOperationFlavorImpl.METHOD:
        return this._method !== HttpMethod.GET;
      case _RestOperationFlavorImpl.PATH:
        return this._path !== void 0;
      case _RestOperationFlavorImpl.RETURN_CODES:
        return this._returnCodes !== void 0 && !this._returnCodes.isEmpty();
      case _RestOperationFlavorImpl.PARAMETER_BINDINGS:
        return this._parameterBindings !== void 0 && !this._parameterBindings.isEmpty();
      case _RestOperationFlavorImpl.EXCEPTION_BINDINGS:
        return this._exceptionBindings !== void 0 && !this._exceptionBindings.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestOperationFlavorImpl.METHOD:
        this._method = HttpMethod.GET;
        return;
      case _RestOperationFlavorImpl.PATH:
        this._path = void 0;
        return;
      case _RestOperationFlavorImpl.RETURN_CODES:
        if (this._returnCodes)
          this._returnCodes.clear();
        return;
      case _RestOperationFlavorImpl.PARAMETER_BINDINGS:
        if (this._parameterBindings)
          this._parameterBindings.clear();
        return;
      case _RestOperationFlavorImpl.EXCEPTION_BINDINGS:
        if (this._exceptionBindings)
          this._exceptionBindings.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ParameterBinding.js
var ParameterBinding = {
  BODY: "BODY",
  QUERY: "QUERY",
  HEADER: "HEADER",
  PATH: "PATH"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/RestParameterBindingImpl.js
var RestParameterBindingImpl = class _RestParameterBindingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static PARAMETER = 0;
  static BINDING = 1;
  static WIRE_NAME = 2;
  // Private fields
  _parameter;
  _binding = ParameterBinding.BODY;
  _wireName;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.REST_PARAMETER_BINDING;
  }
  // Getters and Setters
  get parameter() {
    return this._parameter;
  }
  set parameter(value) {
    const oldValue = this._parameter;
    this._parameter = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RestParameterBindingImpl.PARAMETER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RestParameterBindingImpl.PARAMETER,
        merge: () => false
      });
    }
  }
  get binding() {
    return this._binding;
  }
  set binding(value) {
    const oldValue = this._binding;
    this._binding = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RestParameterBindingImpl.BINDING),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RestParameterBindingImpl.BINDING,
        merge: () => false
      });
    }
  }
  get wireName() {
    return this._wireName;
  }
  set wireName(value) {
    const oldValue = this._wireName;
    this._wireName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RestParameterBindingImpl.WIRE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RestParameterBindingImpl.WIRE_NAME,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestParameterBindingImpl.PARAMETER:
        return this.parameter;
      case _RestParameterBindingImpl.BINDING:
        return this.binding;
      case _RestParameterBindingImpl.WIRE_NAME:
        return this.wireName;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestParameterBindingImpl.PARAMETER:
        this.parameter = newValue;
        super.eSet(feature, newValue);
        break;
      case _RestParameterBindingImpl.BINDING:
        this.binding = newValue;
        super.eSet(feature, newValue);
        break;
      case _RestParameterBindingImpl.WIRE_NAME:
        this.wireName = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestParameterBindingImpl.PARAMETER:
        return this._parameter !== void 0;
      case _RestParameterBindingImpl.BINDING:
        return this._binding !== ParameterBinding.BODY;
      case _RestParameterBindingImpl.WIRE_NAME:
        return this._wireName !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestParameterBindingImpl.PARAMETER:
        this._parameter = void 0;
        return;
      case _RestParameterBindingImpl.BINDING:
        this._binding = ParameterBinding.BODY;
        return;
      case _RestParameterBindingImpl.WIRE_NAME:
        this._wireName = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/RestExceptionBindingImpl.js
var RestExceptionBindingImpl = class _RestExceptionBindingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static EXCEPTION = 0;
  static STATUS = 1;
  // Private fields
  _exception;
  _status = 500;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.REST_EXCEPTION_BINDING;
  }
  // Getters and Setters
  get exception() {
    return this._exception;
  }
  set exception(value) {
    const oldValue = this._exception;
    this._exception = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RestExceptionBindingImpl.EXCEPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RestExceptionBindingImpl.EXCEPTION,
        merge: () => false
      });
    }
  }
  get status() {
    return this._status;
  }
  set status(value) {
    const oldValue = this._status;
    this._status = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RestExceptionBindingImpl.STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RestExceptionBindingImpl.STATUS,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestExceptionBindingImpl.EXCEPTION:
        return this.exception;
      case _RestExceptionBindingImpl.STATUS:
        return this.status;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestExceptionBindingImpl.EXCEPTION:
        this.exception = newValue;
        super.eSet(feature, newValue);
        break;
      case _RestExceptionBindingImpl.STATUS:
        this.status = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestExceptionBindingImpl.EXCEPTION:
        return this._exception !== void 0;
      case _RestExceptionBindingImpl.STATUS:
        return this._status !== 500;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RestExceptionBindingImpl.EXCEPTION:
        this._exception = void 0;
        return;
      case _RestExceptionBindingImpl.STATUS:
        this._status = 500;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/MqttOperationFlavorImpl.js
var MqttOperationFlavorImpl = class _MqttOperationFlavorImpl extends ServiceOperationFlavorImpl {
  // Feature ID Constants (eLiterals)
  static REQUEST_TOPIC = 4;
  static RESPONSE_TOPIC = 5;
  static QOS = 6;
  static RETAINED = 7;
  static CORRELATION = 8;
  static RETURN_PATH = 9;
  // Private fields
  _requestTopic;
  _responseTopic;
  _qos = MqttQos.AT_MOST_ONCE;
  _qosIsSet = false;
  _retained;
  _retainedIsSet = false;
  _correlation = true;
  _returnPath;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.MQTT_OPERATION_FLAVOR;
  }
  // Getters and Setters
  get requestTopic() {
    return this._requestTopic;
  }
  set requestTopic(value) {
    const oldValue = this._requestTopic;
    this._requestTopic = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttOperationFlavorImpl.REQUEST_TOPIC),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttOperationFlavorImpl.REQUEST_TOPIC,
        merge: () => false
      });
    }
  }
  get responseTopic() {
    return this._responseTopic;
  }
  set responseTopic(value) {
    const oldValue = this._responseTopic;
    this._responseTopic = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttOperationFlavorImpl.RESPONSE_TOPIC),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttOperationFlavorImpl.RESPONSE_TOPIC,
        merge: () => false
      });
    }
  }
  get qos() {
    return this._qos;
  }
  set qos(value) {
    const oldValue = this._qos;
    this._qos = value;
    this._qosIsSet = true;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttOperationFlavorImpl.QOS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttOperationFlavorImpl.QOS,
        merge: () => false
      });
    }
  }
  get retained() {
    return this._retained;
  }
  set retained(value) {
    const oldValue = this._retained;
    this._retained = value;
    this._retainedIsSet = true;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttOperationFlavorImpl.RETAINED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttOperationFlavorImpl.RETAINED,
        merge: () => false
      });
    }
  }
  get correlation() {
    return this._correlation;
  }
  set correlation(value) {
    const oldValue = this._correlation;
    this._correlation = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttOperationFlavorImpl.CORRELATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttOperationFlavorImpl.CORRELATION,
        merge: () => false
      });
    }
  }
  get returnPath() {
    return this._returnPath;
  }
  set returnPath(value) {
    const oldValue = this._returnPath;
    this._returnPath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_MqttOperationFlavorImpl.RETURN_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _MqttOperationFlavorImpl.RETURN_PATH,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MqttOperationFlavorImpl.REQUEST_TOPIC:
        return this.requestTopic;
      case _MqttOperationFlavorImpl.RESPONSE_TOPIC:
        return this.responseTopic;
      case _MqttOperationFlavorImpl.QOS:
        return this.qos;
      case _MqttOperationFlavorImpl.RETAINED:
        return this.retained;
      case _MqttOperationFlavorImpl.CORRELATION:
        return this.correlation;
      case _MqttOperationFlavorImpl.RETURN_PATH:
        return this.returnPath;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MqttOperationFlavorImpl.REQUEST_TOPIC:
        this.requestTopic = newValue;
        super.eSet(feature, newValue);
        break;
      case _MqttOperationFlavorImpl.RESPONSE_TOPIC:
        this.responseTopic = newValue;
        super.eSet(feature, newValue);
        break;
      case _MqttOperationFlavorImpl.QOS:
        this.qos = newValue;
        super.eSet(feature, newValue);
        break;
      case _MqttOperationFlavorImpl.RETAINED:
        this.retained = newValue;
        super.eSet(feature, newValue);
        break;
      case _MqttOperationFlavorImpl.CORRELATION:
        this.correlation = newValue;
        super.eSet(feature, newValue);
        break;
      case _MqttOperationFlavorImpl.RETURN_PATH:
        this.returnPath = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MqttOperationFlavorImpl.REQUEST_TOPIC:
        return this._requestTopic !== void 0;
      case _MqttOperationFlavorImpl.RESPONSE_TOPIC:
        return this._responseTopic !== void 0;
      case _MqttOperationFlavorImpl.QOS:
        return this._qosIsSet;
      case _MqttOperationFlavorImpl.RETAINED:
        return this._retainedIsSet;
      case _MqttOperationFlavorImpl.CORRELATION:
        return this._correlation !== true;
      case _MqttOperationFlavorImpl.RETURN_PATH:
        return this._returnPath !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MqttOperationFlavorImpl.REQUEST_TOPIC:
        this._requestTopic = void 0;
        return;
      case _MqttOperationFlavorImpl.RESPONSE_TOPIC:
        this._responseTopic = void 0;
        return;
      case _MqttOperationFlavorImpl.QOS:
        this._qos = MqttQos.AT_MOST_ONCE;
        this._qosIsSet = false;
        return;
      case _MqttOperationFlavorImpl.RETAINED:
        this._retained = void 0;
        this._retainedIsSet = false;
        return;
      case _MqttOperationFlavorImpl.CORRELATION:
        this._correlation = true;
        return;
      case _MqttOperationFlavorImpl.RETURN_PATH:
        this._returnPath = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/SecurityRequirementImpl.js
var SecurityRequirementImpl = class _SecurityRequirementImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static AUTHENTICATED = 0;
  static SCOPES = 1;
  // Private fields
  _authenticated;
  _scopes;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SECURITY_REQUIREMENT;
  }
  // Getters and Setters
  get authenticated() {
    return this._authenticated;
  }
  set authenticated(value) {
    const oldValue = this._authenticated;
    this._authenticated = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_SecurityRequirementImpl.AUTHENTICATED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _SecurityRequirementImpl.AUTHENTICATED,
        merge: () => false
      });
    }
  }
  get scopes() {
    if (!this._scopes) {
      this._scopes = createBasicEList(this, this.eClass().getEStructuralFeature("scopes"));
    }
    return this._scopes;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SecurityRequirementImpl.AUTHENTICATED:
        return this.authenticated;
      case _SecurityRequirementImpl.SCOPES:
        return this.scopes;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SecurityRequirementImpl.AUTHENTICATED:
        this.authenticated = newValue;
        super.eSet(feature, newValue);
        break;
      case _SecurityRequirementImpl.SCOPES:
        this.scopes.clear();
        this.scopes.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SecurityRequirementImpl.AUTHENTICATED:
        return this._authenticated !== void 0;
      case _SecurityRequirementImpl.SCOPES:
        return this._scopes !== void 0 && !this._scopes.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SecurityRequirementImpl.AUTHENTICATED:
        this._authenticated = void 0;
        return;
      case _SecurityRequirementImpl.SCOPES:
        if (this._scopes)
          this._scopes.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/SecuritySchemeKind.js
var SecuritySchemeKind = {
  BEARER_TOKEN: "BEARER_TOKEN",
  MUTUAL_TLS: "MUTUAL_TLS",
  CONNECTION: "CONNECTION"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/SecuritySchemeImpl.js
var SecuritySchemeImpl = class _SecuritySchemeImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static KIND = 1;
  static NAME = 0;
  // Private fields
  _kind = SecuritySchemeKind.BEARER_TOKEN;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SECURITY_SCHEME;
  }
  // Getters and Setters
  get kind() {
    return this._kind;
  }
  set kind(value) {
    const oldValue = this._kind;
    this._kind = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_SecuritySchemeImpl.KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _SecuritySchemeImpl.KIND,
        merge: () => false
      });
    }
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SecuritySchemeImpl.KIND:
        return this.kind;
      case _SecuritySchemeImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SecuritySchemeImpl.KIND:
        this.kind = newValue;
        super.eSet(feature, newValue);
        break;
      case _SecuritySchemeImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SecuritySchemeImpl.KIND:
        return this._kind !== SecuritySchemeKind.BEARER_TOKEN;
      case _SecuritySchemeImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SecuritySchemeImpl.KIND:
        this._kind = SecuritySchemeKind.BEARER_TOKEN;
        return;
      case _SecuritySchemeImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/BearerTokenSchemeImpl.js
var BearerTokenSchemeImpl = class _BearerTokenSchemeImpl extends SecuritySchemeImpl {
  // Feature ID Constants (eLiterals)
  static ISSUER = 2;
  static AUDIENCES = 3;
  static JWKS_URI = 4;
  static SCOPE_CLAIM = 5;
  // Private fields
  _issuer = "";
  _audiences;
  _jwksUri;
  _scopeClaim;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.BEARER_TOKEN_SCHEME;
  }
  // Getters and Setters
  get issuer() {
    return this._issuer;
  }
  set issuer(value) {
    const oldValue = this._issuer;
    this._issuer = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_BearerTokenSchemeImpl.ISSUER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _BearerTokenSchemeImpl.ISSUER,
        merge: () => false
      });
    }
  }
  get audiences() {
    if (!this._audiences) {
      this._audiences = createBasicEList(this, this.eClass().getEStructuralFeature("audiences"));
    }
    return this._audiences;
  }
  get jwksUri() {
    return this._jwksUri;
  }
  set jwksUri(value) {
    const oldValue = this._jwksUri;
    this._jwksUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_BearerTokenSchemeImpl.JWKS_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _BearerTokenSchemeImpl.JWKS_URI,
        merge: () => false
      });
    }
  }
  get scopeClaim() {
    return this._scopeClaim;
  }
  set scopeClaim(value) {
    const oldValue = this._scopeClaim;
    this._scopeClaim = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_BearerTokenSchemeImpl.SCOPE_CLAIM),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _BearerTokenSchemeImpl.SCOPE_CLAIM,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _BearerTokenSchemeImpl.ISSUER:
        return this.issuer;
      case _BearerTokenSchemeImpl.AUDIENCES:
        return this.audiences;
      case _BearerTokenSchemeImpl.JWKS_URI:
        return this.jwksUri;
      case _BearerTokenSchemeImpl.SCOPE_CLAIM:
        return this.scopeClaim;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _BearerTokenSchemeImpl.ISSUER:
        this.issuer = newValue;
        super.eSet(feature, newValue);
        break;
      case _BearerTokenSchemeImpl.AUDIENCES:
        this.audiences.clear();
        this.audiences.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _BearerTokenSchemeImpl.JWKS_URI:
        this.jwksUri = newValue;
        super.eSet(feature, newValue);
        break;
      case _BearerTokenSchemeImpl.SCOPE_CLAIM:
        this.scopeClaim = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _BearerTokenSchemeImpl.ISSUER:
        return this._issuer !== "";
      case _BearerTokenSchemeImpl.AUDIENCES:
        return this._audiences !== void 0 && !this._audiences.isEmpty();
      case _BearerTokenSchemeImpl.JWKS_URI:
        return this._jwksUri !== void 0;
      case _BearerTokenSchemeImpl.SCOPE_CLAIM:
        return this._scopeClaim !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _BearerTokenSchemeImpl.ISSUER:
        this._issuer = "";
        return;
      case _BearerTokenSchemeImpl.AUDIENCES:
        if (this._audiences)
          this._audiences.clear();
        return;
      case _BearerTokenSchemeImpl.JWKS_URI:
        this._jwksUri = void 0;
        return;
      case _BearerTokenSchemeImpl.SCOPE_CLAIM:
        this._scopeClaim = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/MutualTlsSchemeImpl.js
var MutualTlsSchemeImpl = class _MutualTlsSchemeImpl extends SecuritySchemeImpl {
  // Feature ID Constants (eLiterals)
  static TRUSTED_ISSUERS = 2;
  // Private fields
  _trustedIssuers;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.MUTUAL_TLS_SCHEME;
  }
  // Getters and Setters
  get trustedIssuers() {
    if (!this._trustedIssuers) {
      this._trustedIssuers = createBasicEList(this, this.eClass().getEStructuralFeature("trustedIssuers"));
    }
    return this._trustedIssuers;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MutualTlsSchemeImpl.TRUSTED_ISSUERS:
        return this.trustedIssuers;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MutualTlsSchemeImpl.TRUSTED_ISSUERS:
        this.trustedIssuers.clear();
        this.trustedIssuers.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MutualTlsSchemeImpl.TRUSTED_ISSUERS:
        return this._trustedIssuers !== void 0 && !this._trustedIssuers.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _MutualTlsSchemeImpl.TRUSTED_ISSUERS:
        if (this._trustedIssuers)
          this._trustedIssuers.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ConnectionSchemeImpl.js
var ConnectionSchemeImpl = class extends SecuritySchemeImpl {
  // Feature ID Constants (eLiterals)
  // Private fields
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.CONNECTION_SCHEME;
  }
  // Getters and Setters
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/PrincipalImpl.js
var PrincipalImpl = class _PrincipalImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SUBJECT = 0;
  static ISSUER = 1;
  static SCOPES = 2;
  // Private fields
  _subject = "";
  _issuer;
  _scopes;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.PRINCIPAL;
  }
  // Getters and Setters
  get subject() {
    return this._subject;
  }
  set subject(value) {
    const oldValue = this._subject;
    this._subject = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_PrincipalImpl.SUBJECT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _PrincipalImpl.SUBJECT,
        merge: () => false
      });
    }
  }
  get issuer() {
    return this._issuer;
  }
  set issuer(value) {
    const oldValue = this._issuer;
    this._issuer = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_PrincipalImpl.ISSUER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _PrincipalImpl.ISSUER,
        merge: () => false
      });
    }
  }
  get scopes() {
    if (!this._scopes) {
      this._scopes = createBasicEList(this, this.eClass().getEStructuralFeature("scopes"));
    }
    return this._scopes;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PrincipalImpl.SUBJECT:
        return this.subject;
      case _PrincipalImpl.ISSUER:
        return this.issuer;
      case _PrincipalImpl.SCOPES:
        return this.scopes;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PrincipalImpl.SUBJECT:
        this.subject = newValue;
        super.eSet(feature, newValue);
        break;
      case _PrincipalImpl.ISSUER:
        this.issuer = newValue;
        super.eSet(feature, newValue);
        break;
      case _PrincipalImpl.SCOPES:
        this.scopes.clear();
        this.scopes.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PrincipalImpl.SUBJECT:
        return this._subject !== "";
      case _PrincipalImpl.ISSUER:
        return this._issuer !== void 0;
      case _PrincipalImpl.SCOPES:
        return this._scopes !== void 0 && !this._scopes.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PrincipalImpl.SUBJECT:
        this._subject = "";
        return;
      case _PrincipalImpl.ISSUER:
        this._issuer = void 0;
        return;
      case _PrincipalImpl.SCOPES:
        if (this._scopes)
          this._scopes.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceReferenceImpl.js
var ServiceReferenceImpl = class _ServiceReferenceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static PROPERTIES = 1;
  static PROVIDER = 2;
  static REGISTRATION = 3;
  // Private fields
  _id = "";
  _properties;
  _provider;
  _registration;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_REFERENCE;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceReferenceImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceReferenceImpl.ID,
        merge: () => false
      });
    }
  }
  get properties() {
    if (!this._properties) {
      this._properties = createContainmentEList(this, this.eClass().getEStructuralFeature("properties"));
    }
    return this._properties;
  }
  get provider() {
    return this._provider;
  }
  set provider(value) {
    const oldValue = this._provider;
    this._provider = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceReferenceImpl.PROVIDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceReferenceImpl.PROVIDER,
        merge: () => false
      });
    }
  }
  get registration() {
    return this._registration;
  }
  set registration(value) {
    const oldValue = this._registration;
    this._registration = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceReferenceImpl.REGISTRATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceReferenceImpl.REGISTRATION,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceReferenceImpl.ID:
        return this.id;
      case _ServiceReferenceImpl.PROPERTIES:
        return this.properties;
      case _ServiceReferenceImpl.PROVIDER:
        return this.provider;
      case _ServiceReferenceImpl.REGISTRATION:
        return this.registration;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceReferenceImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceReferenceImpl.PROPERTIES:
        this.properties.clear();
        this.properties.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceReferenceImpl.PROVIDER:
        this.provider = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceReferenceImpl.REGISTRATION:
        this.registration = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceReferenceImpl.ID:
        return this._id !== "";
      case _ServiceReferenceImpl.PROPERTIES:
        return this._properties !== void 0 && !this._properties.isEmpty();
      case _ServiceReferenceImpl.PROVIDER:
        return this._provider !== void 0;
      case _ServiceReferenceImpl.REGISTRATION:
        return this._registration !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceReferenceImpl.ID:
        this._id = "";
        return;
      case _ServiceReferenceImpl.PROPERTIES:
        if (this._properties)
          this._properties.clear();
        return;
      case _ServiceReferenceImpl.PROVIDER:
        this._provider = void 0;
        return;
      case _ServiceReferenceImpl.REGISTRATION:
        this._registration = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
  getProperty(key) {
    throw new Error("getProperty not implemented");
  }
  getPropertyKeys() {
    throw new Error("getPropertyKeys not implemented");
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceRegistrationImpl.js
var ServiceRegistrationImpl = class _ServiceRegistrationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static REFERENCE = 0;
  static UNREGISTERED = 1;
  static PROVIDER = 2;
  static IMPLEMENTATION = 3;
  static USING_SESSIONS = 4;
  static PUBLISHED_BY = 5;
  static PRINCIPAL = 6;
  static DOMAIN = 7;
  static CONSUMER_COUNT = 8;
  // Private fields
  _reference;
  _unregistered = false;
  _provider;
  _implementation;
  _usingSessions;
  _publishedBy;
  _principal;
  _domain;
  _consumerCount;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_REGISTRATION;
  }
  // Getters and Setters
  get reference() {
    return this._reference;
  }
  set reference(value) {
    const oldValue = this._reference;
    this._reference = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceRegistrationImpl.REFERENCE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceRegistrationImpl.REFERENCE,
        merge: () => false
      });
    }
  }
  get unregistered() {
    return this._unregistered;
  }
  set unregistered(value) {
    const oldValue = this._unregistered;
    this._unregistered = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceRegistrationImpl.UNREGISTERED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceRegistrationImpl.UNREGISTERED,
        merge: () => false
      });
    }
  }
  get provider() {
    return this._provider;
  }
  set provider(value) {
    const oldValue = this._provider;
    this._provider = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceRegistrationImpl.PROVIDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceRegistrationImpl.PROVIDER,
        merge: () => false
      });
    }
  }
  get implementation() {
    return this._implementation;
  }
  set implementation(value) {
    const oldValue = this._implementation;
    this._implementation = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceRegistrationImpl.IMPLEMENTATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceRegistrationImpl.IMPLEMENTATION,
        merge: () => false
      });
    }
  }
  get usingSessions() {
    if (!this._usingSessions) {
      this._usingSessions = createEObjectEList(this, this.eClass().getEStructuralFeature("usingSessions"));
    }
    return this._usingSessions;
  }
  get publishedBy() {
    return this._publishedBy;
  }
  set publishedBy(value) {
    const oldValue = this._publishedBy;
    this._publishedBy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceRegistrationImpl.PUBLISHED_BY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceRegistrationImpl.PUBLISHED_BY,
        merge: () => false
      });
    }
  }
  get principal() {
    return this._principal;
  }
  set principal(value) {
    const oldValue = this._principal;
    this._principal = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceRegistrationImpl.PRINCIPAL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceRegistrationImpl.PRINCIPAL,
        merge: () => false
      });
    }
  }
  get domain() {
    return this._domain;
  }
  set domain(value) {
    const oldValue = this._domain;
    this._domain = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceRegistrationImpl.DOMAIN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceRegistrationImpl.DOMAIN,
        merge: () => false
      });
    }
  }
  get consumerCount() {
    return this._consumerCount;
  }
  set consumerCount(value) {
    const oldValue = this._consumerCount;
    this._consumerCount = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceRegistrationImpl.CONSUMER_COUNT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceRegistrationImpl.CONSUMER_COUNT,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceRegistrationImpl.REFERENCE:
        return this.reference;
      case _ServiceRegistrationImpl.UNREGISTERED:
        return this.unregistered;
      case _ServiceRegistrationImpl.PROVIDER:
        return this.provider;
      case _ServiceRegistrationImpl.IMPLEMENTATION:
        return this.implementation;
      case _ServiceRegistrationImpl.USING_SESSIONS:
        return this.usingSessions;
      case _ServiceRegistrationImpl.PUBLISHED_BY:
        return this.publishedBy;
      case _ServiceRegistrationImpl.PRINCIPAL:
        return this.principal;
      case _ServiceRegistrationImpl.DOMAIN:
        return this.domain;
      case _ServiceRegistrationImpl.CONSUMER_COUNT:
        return this.consumerCount;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceRegistrationImpl.REFERENCE:
        this.reference = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistrationImpl.UNREGISTERED:
        this.unregistered = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistrationImpl.PROVIDER:
        this.provider = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistrationImpl.IMPLEMENTATION:
        this.implementation = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistrationImpl.USING_SESSIONS:
        this.usingSessions.clear();
        this.usingSessions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistrationImpl.PUBLISHED_BY:
        this.publishedBy = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistrationImpl.PRINCIPAL:
        this.principal = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistrationImpl.DOMAIN:
        this.domain = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistrationImpl.CONSUMER_COUNT:
        this.consumerCount = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceRegistrationImpl.REFERENCE:
        return this._reference !== void 0;
      case _ServiceRegistrationImpl.UNREGISTERED:
        return this._unregistered !== false;
      case _ServiceRegistrationImpl.PROVIDER:
        return this._provider !== void 0;
      case _ServiceRegistrationImpl.IMPLEMENTATION:
        return this._implementation !== void 0;
      case _ServiceRegistrationImpl.USING_SESSIONS:
        return this._usingSessions !== void 0 && !this._usingSessions.isEmpty();
      case _ServiceRegistrationImpl.PUBLISHED_BY:
        return this._publishedBy !== void 0;
      case _ServiceRegistrationImpl.PRINCIPAL:
        return this._principal !== void 0;
      case _ServiceRegistrationImpl.DOMAIN:
        return this._domain !== void 0;
      case _ServiceRegistrationImpl.CONSUMER_COUNT:
        return this._consumerCount !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceRegistrationImpl.REFERENCE:
        this._reference = void 0;
        return;
      case _ServiceRegistrationImpl.UNREGISTERED:
        this._unregistered = false;
        return;
      case _ServiceRegistrationImpl.PROVIDER:
        this._provider = void 0;
        return;
      case _ServiceRegistrationImpl.IMPLEMENTATION:
        this._implementation = void 0;
        return;
      case _ServiceRegistrationImpl.USING_SESSIONS:
        if (this._usingSessions)
          this._usingSessions.clear();
        return;
      case _ServiceRegistrationImpl.PUBLISHED_BY:
        this._publishedBy = void 0;
        return;
      case _ServiceRegistrationImpl.PRINCIPAL:
        this._principal = void 0;
        return;
      case _ServiceRegistrationImpl.DOMAIN:
        this._domain = void 0;
        return;
      case _ServiceRegistrationImpl.CONSUMER_COUNT:
        this._consumerCount = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
  unregister() {
    throw new Error("unregister not implemented");
  }
  setProperties(props2) {
    throw new Error("setProperties not implemented");
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ConsumerSessionImpl.js
var ConsumerSessionImpl = class _ConsumerSessionImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static CONSUMER_ID = 0;
  static ORIGIN = 1;
  static PRINCIPAL = 2;
  static DOMAIN = 3;
  static LAST_RENEWAL = 4;
  static CAPABILITIES = 5;
  static ACQUISITIONS = 6;
  // Private fields
  _consumerId = "";
  _origin;
  _principal;
  _domain;
  _lastRenewal;
  _capabilities;
  _acquisitions;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.CONSUMER_SESSION;
  }
  // Getters and Setters
  get consumerId() {
    return this._consumerId;
  }
  set consumerId(value) {
    const oldValue = this._consumerId;
    this._consumerId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ConsumerSessionImpl.CONSUMER_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ConsumerSessionImpl.CONSUMER_ID,
        merge: () => false
      });
    }
  }
  get origin() {
    return this._origin;
  }
  set origin(value) {
    const oldValue = this._origin;
    this._origin = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ConsumerSessionImpl.ORIGIN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ConsumerSessionImpl.ORIGIN,
        merge: () => false
      });
    }
  }
  get principal() {
    return this._principal;
  }
  set principal(value) {
    const oldValue = this._principal;
    this._principal = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ConsumerSessionImpl.PRINCIPAL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ConsumerSessionImpl.PRINCIPAL,
        merge: () => false
      });
    }
  }
  get domain() {
    return this._domain;
  }
  set domain(value) {
    const oldValue = this._domain;
    this._domain = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ConsumerSessionImpl.DOMAIN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ConsumerSessionImpl.DOMAIN,
        merge: () => false
      });
    }
  }
  get lastRenewal() {
    return this._lastRenewal;
  }
  set lastRenewal(value) {
    const oldValue = this._lastRenewal;
    this._lastRenewal = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ConsumerSessionImpl.LAST_RENEWAL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ConsumerSessionImpl.LAST_RENEWAL,
        merge: () => false
      });
    }
  }
  get capabilities() {
    return this._capabilities;
  }
  set capabilities(value) {
    const oldValue = this._capabilities;
    this._capabilities = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ConsumerSessionImpl.CAPABILITIES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ConsumerSessionImpl.CAPABILITIES,
        merge: () => false
      });
    }
  }
  get acquisitions() {
    if (!this._acquisitions) {
      this._acquisitions = createEObjectEList(this, this.eClass().getEStructuralFeature("acquisitions"));
    }
    return this._acquisitions;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ConsumerSessionImpl.CONSUMER_ID:
        return this.consumerId;
      case _ConsumerSessionImpl.ORIGIN:
        return this.origin;
      case _ConsumerSessionImpl.PRINCIPAL:
        return this.principal;
      case _ConsumerSessionImpl.DOMAIN:
        return this.domain;
      case _ConsumerSessionImpl.LAST_RENEWAL:
        return this.lastRenewal;
      case _ConsumerSessionImpl.CAPABILITIES:
        return this.capabilities;
      case _ConsumerSessionImpl.ACQUISITIONS:
        return this.acquisitions;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ConsumerSessionImpl.CONSUMER_ID:
        this.consumerId = newValue;
        super.eSet(feature, newValue);
        break;
      case _ConsumerSessionImpl.ORIGIN:
        this.origin = newValue;
        super.eSet(feature, newValue);
        break;
      case _ConsumerSessionImpl.PRINCIPAL:
        this.principal = newValue;
        super.eSet(feature, newValue);
        break;
      case _ConsumerSessionImpl.DOMAIN:
        this.domain = newValue;
        super.eSet(feature, newValue);
        break;
      case _ConsumerSessionImpl.LAST_RENEWAL:
        this.lastRenewal = newValue;
        super.eSet(feature, newValue);
        break;
      case _ConsumerSessionImpl.CAPABILITIES:
        this.capabilities = newValue;
        super.eSet(feature, newValue);
        break;
      case _ConsumerSessionImpl.ACQUISITIONS:
        this.acquisitions.clear();
        this.acquisitions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ConsumerSessionImpl.CONSUMER_ID:
        return this._consumerId !== "";
      case _ConsumerSessionImpl.ORIGIN:
        return this._origin !== void 0;
      case _ConsumerSessionImpl.PRINCIPAL:
        return this._principal !== void 0;
      case _ConsumerSessionImpl.DOMAIN:
        return this._domain !== void 0;
      case _ConsumerSessionImpl.LAST_RENEWAL:
        return this._lastRenewal !== void 0;
      case _ConsumerSessionImpl.CAPABILITIES:
        return this._capabilities !== void 0;
      case _ConsumerSessionImpl.ACQUISITIONS:
        return this._acquisitions !== void 0 && !this._acquisitions.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ConsumerSessionImpl.CONSUMER_ID:
        this._consumerId = "";
        return;
      case _ConsumerSessionImpl.ORIGIN:
        this._origin = void 0;
        return;
      case _ConsumerSessionImpl.PRINCIPAL:
        this._principal = void 0;
        return;
      case _ConsumerSessionImpl.DOMAIN:
        this._domain = void 0;
        return;
      case _ConsumerSessionImpl.LAST_RENEWAL:
        this._lastRenewal = void 0;
        return;
      case _ConsumerSessionImpl.CAPABILITIES:
        this._capabilities = void 0;
        return;
      case _ConsumerSessionImpl.ACQUISITIONS:
        if (this._acquisitions)
          this._acquisitions.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ComponentState.js
var ComponentState = {
  UNSATISFIED_CONFIGURATION: "UNSATISFIED_CONFIGURATION",
  UNSATISFIED_REFERENCE: "UNSATISFIED_REFERENCE",
  SATISFIED: "SATISFIED",
  ACTIVE: "ACTIVE",
  FAILED_ACTIVATION: "FAILED_ACTIVATION"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ComponentConfigurationImpl.js
var ComponentConfigurationImpl = class _ComponentConfigurationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 1;
  static DESCRIPTION = 2;
  static STATE = 3;
  static PROPERTIES = 4;
  static SATISFIED_REFERENCES = 5;
  static UNSATISFIED_REFERENCES = 6;
  static FAILURE = 7;
  static SERVICE = 8;
  static NAME = 0;
  // Private fields
  _id = "";
  _description;
  _state = ComponentState.UNSATISFIED_CONFIGURATION;
  _properties;
  _satisfiedReferences;
  _unsatisfiedReferences;
  _failure;
  _service;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.COMPONENT_CONFIGURATION;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentConfigurationImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentConfigurationImpl.ID,
        merge: () => false
      });
    }
  }
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentConfigurationImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentConfigurationImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get state() {
    return this._state;
  }
  set state(value) {
    const oldValue = this._state;
    this._state = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentConfigurationImpl.STATE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentConfigurationImpl.STATE,
        merge: () => false
      });
    }
  }
  get properties() {
    if (!this._properties) {
      this._properties = createContainmentEList(this, this.eClass().getEStructuralFeature("properties"));
    }
    return this._properties;
  }
  get satisfiedReferences() {
    if (!this._satisfiedReferences) {
      this._satisfiedReferences = createContainmentEList(this, this.eClass().getEStructuralFeature("satisfiedReferences"));
    }
    return this._satisfiedReferences;
  }
  get unsatisfiedReferences() {
    if (!this._unsatisfiedReferences) {
      this._unsatisfiedReferences = createContainmentEList(this, this.eClass().getEStructuralFeature("unsatisfiedReferences"));
    }
    return this._unsatisfiedReferences;
  }
  get failure() {
    return this._failure;
  }
  set failure(value) {
    const oldValue = this._failure;
    this._failure = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentConfigurationImpl.FAILURE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentConfigurationImpl.FAILURE,
        merge: () => false
      });
    }
  }
  get service() {
    return this._service;
  }
  set service(value) {
    const oldValue = this._service;
    this._service = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ComponentConfigurationImpl.SERVICE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ComponentConfigurationImpl.SERVICE,
        merge: () => false
      });
    }
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentConfigurationImpl.ID:
        return this.id;
      case _ComponentConfigurationImpl.DESCRIPTION:
        return this.description;
      case _ComponentConfigurationImpl.STATE:
        return this.state;
      case _ComponentConfigurationImpl.PROPERTIES:
        return this.properties;
      case _ComponentConfigurationImpl.SATISFIED_REFERENCES:
        return this.satisfiedReferences;
      case _ComponentConfigurationImpl.UNSATISFIED_REFERENCES:
        return this.unsatisfiedReferences;
      case _ComponentConfigurationImpl.FAILURE:
        return this.failure;
      case _ComponentConfigurationImpl.SERVICE:
        return this.service;
      case _ComponentConfigurationImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentConfigurationImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentConfigurationImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentConfigurationImpl.STATE:
        this.state = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentConfigurationImpl.PROPERTIES:
        this.properties.clear();
        this.properties.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentConfigurationImpl.SATISFIED_REFERENCES:
        this.satisfiedReferences.clear();
        this.satisfiedReferences.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentConfigurationImpl.UNSATISFIED_REFERENCES:
        this.unsatisfiedReferences.clear();
        this.unsatisfiedReferences.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ComponentConfigurationImpl.FAILURE:
        this.failure = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentConfigurationImpl.SERVICE:
        this.service = newValue;
        super.eSet(feature, newValue);
        break;
      case _ComponentConfigurationImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentConfigurationImpl.ID:
        return this._id !== "";
      case _ComponentConfigurationImpl.DESCRIPTION:
        return this._description !== void 0;
      case _ComponentConfigurationImpl.STATE:
        return this._state !== ComponentState.UNSATISFIED_CONFIGURATION;
      case _ComponentConfigurationImpl.PROPERTIES:
        return this._properties !== void 0 && !this._properties.isEmpty();
      case _ComponentConfigurationImpl.SATISFIED_REFERENCES:
        return this._satisfiedReferences !== void 0 && !this._satisfiedReferences.isEmpty();
      case _ComponentConfigurationImpl.UNSATISFIED_REFERENCES:
        return this._unsatisfiedReferences !== void 0 && !this._unsatisfiedReferences.isEmpty();
      case _ComponentConfigurationImpl.FAILURE:
        return this._failure !== void 0;
      case _ComponentConfigurationImpl.SERVICE:
        return this._service !== void 0;
      case _ComponentConfigurationImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ComponentConfigurationImpl.ID:
        this._id = "";
        return;
      case _ComponentConfigurationImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case _ComponentConfigurationImpl.STATE:
        this._state = ComponentState.UNSATISFIED_CONFIGURATION;
        return;
      case _ComponentConfigurationImpl.PROPERTIES:
        if (this._properties)
          this._properties.clear();
        return;
      case _ComponentConfigurationImpl.SATISFIED_REFERENCES:
        if (this._satisfiedReferences)
          this._satisfiedReferences.clear();
        return;
      case _ComponentConfigurationImpl.UNSATISFIED_REFERENCES:
        if (this._unsatisfiedReferences)
          this._unsatisfiedReferences.clear();
        return;
      case _ComponentConfigurationImpl.FAILURE:
        this._failure = void 0;
        return;
      case _ComponentConfigurationImpl.SERVICE:
        this._service = void 0;
        return;
      case _ComponentConfigurationImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/SatisfiedReferenceImpl.js
var SatisfiedReferenceImpl = class _SatisfiedReferenceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static TARGET = 1;
  static BOUND_SERVICES = 2;
  // Private fields
  _name = "";
  _target;
  _boundServices;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SATISFIED_REFERENCE;
  }
  // Getters and Setters
  get name() {
    return this._name;
  }
  set name(value) {
    const oldValue = this._name;
    this._name = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_SatisfiedReferenceImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _SatisfiedReferenceImpl.NAME,
        merge: () => false
      });
    }
  }
  get target() {
    return this._target;
  }
  set target(value) {
    const oldValue = this._target;
    this._target = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_SatisfiedReferenceImpl.TARGET),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _SatisfiedReferenceImpl.TARGET,
        merge: () => false
      });
    }
  }
  get boundServices() {
    if (!this._boundServices) {
      this._boundServices = createEObjectEList(this, this.eClass().getEStructuralFeature("boundServices"));
    }
    return this._boundServices;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SatisfiedReferenceImpl.NAME:
        return this.name;
      case _SatisfiedReferenceImpl.TARGET:
        return this.target;
      case _SatisfiedReferenceImpl.BOUND_SERVICES:
        return this.boundServices;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SatisfiedReferenceImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case _SatisfiedReferenceImpl.TARGET:
        this.target = newValue;
        super.eSet(feature, newValue);
        break;
      case _SatisfiedReferenceImpl.BOUND_SERVICES:
        this.boundServices.clear();
        this.boundServices.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SatisfiedReferenceImpl.NAME:
        return this._name !== "";
      case _SatisfiedReferenceImpl.TARGET:
        return this._target !== void 0;
      case _SatisfiedReferenceImpl.BOUND_SERVICES:
        return this._boundServices !== void 0 && !this._boundServices.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _SatisfiedReferenceImpl.NAME:
        this._name = "";
        return;
      case _SatisfiedReferenceImpl.TARGET:
        this._target = void 0;
        return;
      case _SatisfiedReferenceImpl.BOUND_SERVICES:
        if (this._boundServices)
          this._boundServices.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/UnsatisfiedReferenceImpl.js
var UnsatisfiedReferenceImpl = class _UnsatisfiedReferenceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static TARGET = 1;
  static TARGET_SERVICES = 2;
  // Private fields
  _name = "";
  _target;
  _targetServices;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.UNSATISFIED_REFERENCE;
  }
  // Getters and Setters
  get name() {
    return this._name;
  }
  set name(value) {
    const oldValue = this._name;
    this._name = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_UnsatisfiedReferenceImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _UnsatisfiedReferenceImpl.NAME,
        merge: () => false
      });
    }
  }
  get target() {
    return this._target;
  }
  set target(value) {
    const oldValue = this._target;
    this._target = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_UnsatisfiedReferenceImpl.TARGET),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _UnsatisfiedReferenceImpl.TARGET,
        merge: () => false
      });
    }
  }
  get targetServices() {
    if (!this._targetServices) {
      this._targetServices = createEObjectEList(this, this.eClass().getEStructuralFeature("targetServices"));
    }
    return this._targetServices;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _UnsatisfiedReferenceImpl.NAME:
        return this.name;
      case _UnsatisfiedReferenceImpl.TARGET:
        return this.target;
      case _UnsatisfiedReferenceImpl.TARGET_SERVICES:
        return this.targetServices;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _UnsatisfiedReferenceImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case _UnsatisfiedReferenceImpl.TARGET:
        this.target = newValue;
        super.eSet(feature, newValue);
        break;
      case _UnsatisfiedReferenceImpl.TARGET_SERVICES:
        this.targetServices.clear();
        this.targetServices.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _UnsatisfiedReferenceImpl.NAME:
        return this._name !== "";
      case _UnsatisfiedReferenceImpl.TARGET:
        return this._target !== void 0;
      case _UnsatisfiedReferenceImpl.TARGET_SERVICES:
        return this._targetServices !== void 0 && !this._targetServices.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _UnsatisfiedReferenceImpl.NAME:
        this._name = "";
        return;
      case _UnsatisfiedReferenceImpl.TARGET:
        this._target = void 0;
        return;
      case _UnsatisfiedReferenceImpl.TARGET_SERVICES:
        if (this._targetServices)
          this._targetServices.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/DiagnosticSeverity.js
var DiagnosticSeverity = {
  OK: "OK",
  INFO: "INFO",
  WARNING: "WARNING",
  ERROR: "ERROR",
  CANCEL: "CANCEL"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/DiagnosticImpl.js
var DiagnosticImpl = class _DiagnosticImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SEVERITY = 0;
  static MESSAGE = 1;
  static SOURCE = 2;
  static CODE = 3;
  static DATA = 4;
  static CHILDREN = 5;
  // Private fields
  _severity = DiagnosticSeverity.OK;
  _message;
  _source;
  _code = 0;
  _data;
  _children;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.DIAGNOSTIC;
  }
  // Getters and Setters
  get severity() {
    return this._severity;
  }
  set severity(value) {
    const oldValue = this._severity;
    this._severity = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_DiagnosticImpl.SEVERITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _DiagnosticImpl.SEVERITY,
        merge: () => false
      });
    }
  }
  get message() {
    return this._message;
  }
  set message(value) {
    const oldValue = this._message;
    this._message = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_DiagnosticImpl.MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _DiagnosticImpl.MESSAGE,
        merge: () => false
      });
    }
  }
  get source() {
    return this._source;
  }
  set source(value) {
    const oldValue = this._source;
    this._source = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_DiagnosticImpl.SOURCE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _DiagnosticImpl.SOURCE,
        merge: () => false
      });
    }
  }
  get code() {
    return this._code;
  }
  set code(value) {
    const oldValue = this._code;
    this._code = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_DiagnosticImpl.CODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _DiagnosticImpl.CODE,
        merge: () => false
      });
    }
  }
  get data() {
    if (!this._data) {
      this._data = createBasicEList(this, this.eClass().getEStructuralFeature("data"));
    }
    return this._data;
  }
  get children() {
    if (!this._children) {
      this._children = createContainmentEList(this, this.eClass().getEStructuralFeature("children"));
    }
    return this._children;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _DiagnosticImpl.SEVERITY:
        return this.severity;
      case _DiagnosticImpl.MESSAGE:
        return this.message;
      case _DiagnosticImpl.SOURCE:
        return this.source;
      case _DiagnosticImpl.CODE:
        return this.code;
      case _DiagnosticImpl.DATA:
        return this.data;
      case _DiagnosticImpl.CHILDREN:
        return this.children;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _DiagnosticImpl.SEVERITY:
        this.severity = newValue;
        super.eSet(feature, newValue);
        break;
      case _DiagnosticImpl.MESSAGE:
        this.message = newValue;
        super.eSet(feature, newValue);
        break;
      case _DiagnosticImpl.SOURCE:
        this.source = newValue;
        super.eSet(feature, newValue);
        break;
      case _DiagnosticImpl.CODE:
        this.code = newValue;
        super.eSet(feature, newValue);
        break;
      case _DiagnosticImpl.DATA:
        this.data.clear();
        this.data.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _DiagnosticImpl.CHILDREN:
        this.children.clear();
        this.children.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _DiagnosticImpl.SEVERITY:
        return this._severity !== DiagnosticSeverity.OK;
      case _DiagnosticImpl.MESSAGE:
        return this._message !== void 0;
      case _DiagnosticImpl.SOURCE:
        return this._source !== void 0;
      case _DiagnosticImpl.CODE:
        return this._code !== 0;
      case _DiagnosticImpl.DATA:
        return this._data !== void 0 && !this._data.isEmpty();
      case _DiagnosticImpl.CHILDREN:
        return this._children !== void 0 && !this._children.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _DiagnosticImpl.SEVERITY:
        this._severity = DiagnosticSeverity.OK;
        return;
      case _DiagnosticImpl.MESSAGE:
        this._message = void 0;
        return;
      case _DiagnosticImpl.SOURCE:
        this._source = void 0;
        return;
      case _DiagnosticImpl.CODE:
        this._code = 0;
        return;
      case _DiagnosticImpl.DATA:
        if (this._data)
          this._data.clear();
        return;
      case _DiagnosticImpl.CHILDREN:
        if (this._children)
          this._children.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceEventType.js
var ServiceEventType = {
  UNSPECIFIED: "UNSPECIFIED",
  REGISTERED: "REGISTERED",
  MODIFIED: "MODIFIED",
  UNREGISTERING: "UNREGISTERING",
  MODIFIED_ENDMATCH: "MODIFIED_ENDMATCH",
  UPGRADE_AVAILABLE: "UPGRADE_AVAILABLE",
  RETIRED: "RETIRED"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceEventImpl.js
var ServiceEventImpl = class _ServiceEventImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static TYPE = 0;
  static REFERENCE = 1;
  static TIMESTAMP = 2;
  static REASON_CODE = 3;
  // Private fields
  _type = ServiceEventType.UNSPECIFIED;
  _reference;
  _timestamp;
  _reasonCode;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_EVENT;
  }
  // Getters and Setters
  get type() {
    return this._type;
  }
  set type(value) {
    const oldValue = this._type;
    this._type = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceEventImpl.TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceEventImpl.TYPE,
        merge: () => false
      });
    }
  }
  get reference() {
    return this._reference;
  }
  set reference(value) {
    const oldValue = this._reference;
    this._reference = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceEventImpl.REFERENCE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceEventImpl.REFERENCE,
        merge: () => false
      });
    }
  }
  get timestamp() {
    return this._timestamp;
  }
  set timestamp(value) {
    const oldValue = this._timestamp;
    this._timestamp = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceEventImpl.TIMESTAMP),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceEventImpl.TIMESTAMP,
        merge: () => false
      });
    }
  }
  get reasonCode() {
    return this._reasonCode;
  }
  set reasonCode(value) {
    const oldValue = this._reasonCode;
    this._reasonCode = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceEventImpl.REASON_CODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceEventImpl.REASON_CODE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceEventImpl.TYPE:
        return this.type;
      case _ServiceEventImpl.REFERENCE:
        return this.reference;
      case _ServiceEventImpl.TIMESTAMP:
        return this.timestamp;
      case _ServiceEventImpl.REASON_CODE:
        return this.reasonCode;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceEventImpl.TYPE:
        this.type = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceEventImpl.REFERENCE:
        this.reference = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceEventImpl.TIMESTAMP:
        this.timestamp = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceEventImpl.REASON_CODE:
        this.reasonCode = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceEventImpl.TYPE:
        return this._type !== ServiceEventType.UNSPECIFIED;
      case _ServiceEventImpl.REFERENCE:
        return this._reference !== void 0;
      case _ServiceEventImpl.TIMESTAMP:
        return this._timestamp !== void 0;
      case _ServiceEventImpl.REASON_CODE:
        return this._reasonCode !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceEventImpl.TYPE:
        this._type = ServiceEventType.UNSPECIFIED;
        return;
      case _ServiceEventImpl.REFERENCE:
        this._reference = void 0;
        return;
      case _ServiceEventImpl.TIMESTAMP:
        this._timestamp = void 0;
        return;
      case _ServiceEventImpl.REASON_CODE:
        this._reasonCode = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ConnectionState.js
var ConnectionState = {
  CONNECTED: "CONNECTED",
  DEGRADED: "DEGRADED",
  OFFLINE: "OFFLINE"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/RegistryKind.js
var RegistryKind = {
  LOCAL: "LOCAL",
  REMOTE: "REMOTE"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceRegistryImpl.js
var ServiceRegistryImpl = class _ServiceRegistryImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static KIND = 1;
  static PUBLISH_HOOKS = 2;
  static DISCOVERY_HOOKS = 3;
  static DISTRIBUTION_HOOKS = 4;
  static NAME = 0;
  // Private fields
  _kind = RegistryKind.LOCAL;
  _publishHooks;
  _discoveryHooks;
  _distributionHooks;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_REGISTRY;
  }
  // Getters and Setters
  get kind() {
    return this._kind;
  }
  set kind(value) {
    const oldValue = this._kind;
    this._kind = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceRegistryImpl.KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceRegistryImpl.KIND,
        merge: () => false
      });
    }
  }
  get publishHooks() {
    if (!this._publishHooks) {
      this._publishHooks = createEObjectEList(this, this.eClass().getEStructuralFeature("publishHooks"));
    }
    return this._publishHooks;
  }
  get discoveryHooks() {
    if (!this._discoveryHooks) {
      this._discoveryHooks = createEObjectEList(this, this.eClass().getEStructuralFeature("discoveryHooks"));
    }
    return this._discoveryHooks;
  }
  get distributionHooks() {
    if (!this._distributionHooks) {
      this._distributionHooks = createEObjectEList(this, this.eClass().getEStructuralFeature("distributionHooks"));
    }
    return this._distributionHooks;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceRegistryImpl.KIND:
        return this.kind;
      case _ServiceRegistryImpl.PUBLISH_HOOKS:
        return this.publishHooks;
      case _ServiceRegistryImpl.DISCOVERY_HOOKS:
        return this.discoveryHooks;
      case _ServiceRegistryImpl.DISTRIBUTION_HOOKS:
        return this.distributionHooks;
      case _ServiceRegistryImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceRegistryImpl.KIND:
        this.kind = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistryImpl.PUBLISH_HOOKS:
        this.publishHooks.clear();
        this.publishHooks.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistryImpl.DISCOVERY_HOOKS:
        this.discoveryHooks.clear();
        this.discoveryHooks.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistryImpl.DISTRIBUTION_HOOKS:
        this.distributionHooks.clear();
        this.distributionHooks.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ServiceRegistryImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceRegistryImpl.KIND:
        return this._kind !== RegistryKind.LOCAL;
      case _ServiceRegistryImpl.PUBLISH_HOOKS:
        return this._publishHooks !== void 0 && !this._publishHooks.isEmpty();
      case _ServiceRegistryImpl.DISCOVERY_HOOKS:
        return this._discoveryHooks !== void 0 && !this._discoveryHooks.isEmpty();
      case _ServiceRegistryImpl.DISTRIBUTION_HOOKS:
        return this._distributionHooks !== void 0 && !this._distributionHooks.isEmpty();
      case _ServiceRegistryImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceRegistryImpl.KIND:
        this._kind = RegistryKind.LOCAL;
        return;
      case _ServiceRegistryImpl.PUBLISH_HOOKS:
        if (this._publishHooks)
          this._publishHooks.clear();
        return;
      case _ServiceRegistryImpl.DISCOVERY_HOOKS:
        if (this._discoveryHooks)
          this._discoveryHooks.clear();
        return;
      case _ServiceRegistryImpl.DISTRIBUTION_HOOKS:
        if (this._distributionHooks)
          this._distributionHooks.clear();
        return;
      case _ServiceRegistryImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
  getServiceReference(interfaceName) {
    throw new Error("getServiceReference not implemented");
  }
  getServiceReferences(interfaceName, filter, capability) {
    throw new Error("getServiceReferences not implemented");
  }
  getAllServiceReferences(interfaceName, filter, capability) {
    throw new Error("getAllServiceReferences not implemented");
  }
  addServiceListener(listener) {
    throw new Error("addServiceListener not implemented");
  }
  removeServiceListener(listener) {
    throw new Error("removeServiceListener not implemented");
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/LocalServiceRegistryImpl.js
var LocalServiceRegistryImpl = class _LocalServiceRegistryImpl extends ServiceRegistryImpl {
  // Feature ID Constants (eLiterals)
  static REFERENCES = 5;
  static REGISTRATIONS = 6;
  static SESSIONS = 7;
  static CONFIGURATIONS = 8;
  static PROVIDERS = 9;
  static LISTENERS = 10;
  static REMOTE = 11;
  static CONNECTION_STATE = 12;
  // Private fields
  _references;
  _registrations;
  _sessions;
  _configurations;
  _providers;
  _listeners;
  _remote;
  _connectionState = ConnectionState.OFFLINE;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY;
  }
  // Getters and Setters
  get references() {
    if (!this._references) {
      this._references = createContainmentEList(this, this.eClass().getEStructuralFeature("references"));
    }
    return this._references;
  }
  get registrations() {
    if (!this._registrations) {
      this._registrations = createContainmentEList(this, this.eClass().getEStructuralFeature("registrations"));
    }
    return this._registrations;
  }
  get sessions() {
    if (!this._sessions) {
      this._sessions = createContainmentEList(this, this.eClass().getEStructuralFeature("sessions"));
    }
    return this._sessions;
  }
  get configurations() {
    if (!this._configurations) {
      this._configurations = createContainmentEList(this, this.eClass().getEStructuralFeature("configurations"));
    }
    return this._configurations;
  }
  get providers() {
    if (!this._providers) {
      this._providers = createContainmentEList(this, this.eClass().getEStructuralFeature("providers"));
    }
    return this._providers;
  }
  get listeners() {
    if (!this._listeners) {
      this._listeners = createEObjectEList(this, this.eClass().getEStructuralFeature("listeners"));
    }
    return this._listeners;
  }
  get remote() {
    return this._remote;
  }
  set remote(value) {
    const oldValue = this._remote;
    this._remote = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_LocalServiceRegistryImpl.REMOTE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _LocalServiceRegistryImpl.REMOTE,
        merge: () => false
      });
    }
  }
  get connectionState() {
    return this._connectionState;
  }
  set connectionState(value) {
    const oldValue = this._connectionState;
    this._connectionState = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_LocalServiceRegistryImpl.CONNECTION_STATE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _LocalServiceRegistryImpl.CONNECTION_STATE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LocalServiceRegistryImpl.REFERENCES:
        return this.references;
      case _LocalServiceRegistryImpl.REGISTRATIONS:
        return this.registrations;
      case _LocalServiceRegistryImpl.SESSIONS:
        return this.sessions;
      case _LocalServiceRegistryImpl.CONFIGURATIONS:
        return this.configurations;
      case _LocalServiceRegistryImpl.PROVIDERS:
        return this.providers;
      case _LocalServiceRegistryImpl.LISTENERS:
        return this.listeners;
      case _LocalServiceRegistryImpl.REMOTE:
        return this.remote;
      case _LocalServiceRegistryImpl.CONNECTION_STATE:
        return this.connectionState;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LocalServiceRegistryImpl.REFERENCES:
        this.references.clear();
        this.references.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LocalServiceRegistryImpl.REGISTRATIONS:
        this.registrations.clear();
        this.registrations.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LocalServiceRegistryImpl.SESSIONS:
        this.sessions.clear();
        this.sessions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LocalServiceRegistryImpl.CONFIGURATIONS:
        this.configurations.clear();
        this.configurations.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LocalServiceRegistryImpl.PROVIDERS:
        this.providers.clear();
        this.providers.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LocalServiceRegistryImpl.LISTENERS:
        this.listeners.clear();
        this.listeners.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LocalServiceRegistryImpl.REMOTE:
        this.remote = newValue;
        super.eSet(feature, newValue);
        break;
      case _LocalServiceRegistryImpl.CONNECTION_STATE:
        this.connectionState = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LocalServiceRegistryImpl.REFERENCES:
        return this._references !== void 0 && !this._references.isEmpty();
      case _LocalServiceRegistryImpl.REGISTRATIONS:
        return this._registrations !== void 0 && !this._registrations.isEmpty();
      case _LocalServiceRegistryImpl.SESSIONS:
        return this._sessions !== void 0 && !this._sessions.isEmpty();
      case _LocalServiceRegistryImpl.CONFIGURATIONS:
        return this._configurations !== void 0 && !this._configurations.isEmpty();
      case _LocalServiceRegistryImpl.PROVIDERS:
        return this._providers !== void 0 && !this._providers.isEmpty();
      case _LocalServiceRegistryImpl.LISTENERS:
        return this._listeners !== void 0 && !this._listeners.isEmpty();
      case _LocalServiceRegistryImpl.REMOTE:
        return this._remote !== void 0;
      case _LocalServiceRegistryImpl.CONNECTION_STATE:
        return this._connectionState !== ConnectionState.OFFLINE;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LocalServiceRegistryImpl.REFERENCES:
        if (this._references)
          this._references.clear();
        return;
      case _LocalServiceRegistryImpl.REGISTRATIONS:
        if (this._registrations)
          this._registrations.clear();
        return;
      case _LocalServiceRegistryImpl.SESSIONS:
        if (this._sessions)
          this._sessions.clear();
        return;
      case _LocalServiceRegistryImpl.CONFIGURATIONS:
        if (this._configurations)
          this._configurations.clear();
        return;
      case _LocalServiceRegistryImpl.PROVIDERS:
        if (this._providers)
          this._providers.clear();
        return;
      case _LocalServiceRegistryImpl.LISTENERS:
        if (this._listeners)
          this._listeners.clear();
        return;
      case _LocalServiceRegistryImpl.REMOTE:
        this._remote = void 0;
        return;
      case _LocalServiceRegistryImpl.CONNECTION_STATE:
        this._connectionState = ConnectionState.OFFLINE;
        return;
      default:
        super.eUnset(feature);
    }
  }
  registerService(provider, implementation, props2) {
    throw new Error("registerService not implemented");
  }
  fireServiceEvent(event) {
    throw new Error("fireServiceEvent not implemented");
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/RemoteServiceRegistryImpl.js
var RemoteServiceRegistryImpl = class _RemoteServiceRegistryImpl extends ServiceRegistryImpl {
  // Feature ID Constants (eLiterals)
  static ENDPOINT = 5;
  static CATALOG = 6;
  static IMPLEMENTATIONS = 7;
  static PROVIDERS = 8;
  // Private fields
  _endpoint;
  _catalog;
  _implementations;
  _providers;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY;
  }
  // Getters and Setters
  get endpoint() {
    return this._endpoint;
  }
  set endpoint(value) {
    const oldValue = this._endpoint;
    this._endpoint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RemoteServiceRegistryImpl.ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RemoteServiceRegistryImpl.ENDPOINT,
        merge: () => false
      });
    }
  }
  get catalog() {
    if (!this._catalog) {
      this._catalog = createContainmentEList(this, this.eClass().getEStructuralFeature("catalog"));
    }
    return this._catalog;
  }
  get implementations() {
    if (!this._implementations) {
      this._implementations = createEObjectEList(this, this.eClass().getEStructuralFeature("implementations"));
    }
    return this._implementations;
  }
  get providers() {
    if (!this._providers) {
      this._providers = createEObjectEList(this, this.eClass().getEStructuralFeature("providers"));
    }
    return this._providers;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RemoteServiceRegistryImpl.ENDPOINT:
        return this.endpoint;
      case _RemoteServiceRegistryImpl.CATALOG:
        return this.catalog;
      case _RemoteServiceRegistryImpl.IMPLEMENTATIONS:
        return this.implementations;
      case _RemoteServiceRegistryImpl.PROVIDERS:
        return this.providers;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RemoteServiceRegistryImpl.ENDPOINT:
        this.endpoint = newValue;
        super.eSet(feature, newValue);
        break;
      case _RemoteServiceRegistryImpl.CATALOG:
        this.catalog.clear();
        this.catalog.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _RemoteServiceRegistryImpl.IMPLEMENTATIONS:
        this.implementations.clear();
        this.implementations.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _RemoteServiceRegistryImpl.PROVIDERS:
        this.providers.clear();
        this.providers.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RemoteServiceRegistryImpl.ENDPOINT:
        return this._endpoint !== void 0;
      case _RemoteServiceRegistryImpl.CATALOG:
        return this._catalog !== void 0 && !this._catalog.isEmpty();
      case _RemoteServiceRegistryImpl.IMPLEMENTATIONS:
        return this._implementations !== void 0 && !this._implementations.isEmpty();
      case _RemoteServiceRegistryImpl.PROVIDERS:
        return this._providers !== void 0 && !this._providers.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RemoteServiceRegistryImpl.ENDPOINT:
        this._endpoint = void 0;
        return;
      case _RemoteServiceRegistryImpl.CATALOG:
        if (this._catalog)
          this._catalog.clear();
        return;
      case _RemoteServiceRegistryImpl.IMPLEMENTATIONS:
        if (this._implementations)
          this._implementations.clear();
        return;
      case _RemoteServiceRegistryImpl.PROVIDERS:
        if (this._providers)
          this._providers.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
  publishImplementation(provider, implementation) {
    throw new Error("publishImplementation not implemented");
  }
  withdrawImplementation(provider, implementation) {
    throw new Error("withdrawImplementation not implemented");
  }
  addCatalogEntry(serviceInterface, requestor) {
    throw new Error("addCatalogEntry not implemented");
  }
  deprecateCatalogEntry(serviceInterface, requestor) {
    throw new Error("deprecateCatalogEntry not implemented");
  }
  removeCatalogEntry(serviceInterface, requestor) {
    throw new Error("removeCatalogEntry not implemented");
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/CapabilityImpl.js
var CapabilityImpl = class _CapabilityImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAMESPACE = 0;
  static ATTRIBUTES = 1;
  // Private fields
  _namespace = "";
  _attributes;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.CAPABILITY;
  }
  // Getters and Setters
  get namespace() {
    return this._namespace;
  }
  set namespace(value) {
    const oldValue = this._namespace;
    this._namespace = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_CapabilityImpl.NAMESPACE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _CapabilityImpl.NAMESPACE,
        merge: () => false
      });
    }
  }
  get attributes() {
    if (!this._attributes) {
      this._attributes = createContainmentEList(this, this.eClass().getEStructuralFeature("attributes"));
    }
    return this._attributes;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _CapabilityImpl.NAMESPACE:
        return this.namespace;
      case _CapabilityImpl.ATTRIBUTES:
        return this.attributes;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _CapabilityImpl.NAMESPACE:
        this.namespace = newValue;
        super.eSet(feature, newValue);
        break;
      case _CapabilityImpl.ATTRIBUTES:
        this.attributes.clear();
        this.attributes.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _CapabilityImpl.NAMESPACE:
        return this._namespace !== "";
      case _CapabilityImpl.ATTRIBUTES:
        return this._attributes !== void 0 && !this._attributes.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _CapabilityImpl.NAMESPACE:
        this._namespace = "";
        return;
      case _CapabilityImpl.ATTRIBUTES:
        if (this._attributes)
          this._attributes.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/RequirementImpl.js
var RequirementImpl = class _RequirementImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAMESPACE = 0;
  static FILTER = 1;
  static OPTIONAL = 2;
  // Private fields
  _namespace = "";
  _filter;
  _optional;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.REQUIREMENT;
  }
  // Getters and Setters
  get namespace() {
    return this._namespace;
  }
  set namespace(value) {
    const oldValue = this._namespace;
    this._namespace = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RequirementImpl.NAMESPACE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RequirementImpl.NAMESPACE,
        merge: () => false
      });
    }
  }
  get filter() {
    return this._filter;
  }
  set filter(value) {
    const oldValue = this._filter;
    this._filter = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RequirementImpl.FILTER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RequirementImpl.FILTER,
        merge: () => false
      });
    }
  }
  get optional() {
    return this._optional;
  }
  set optional(value) {
    const oldValue = this._optional;
    this._optional = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_RequirementImpl.OPTIONAL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _RequirementImpl.OPTIONAL,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RequirementImpl.NAMESPACE:
        return this.namespace;
      case _RequirementImpl.FILTER:
        return this.filter;
      case _RequirementImpl.OPTIONAL:
        return this.optional;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RequirementImpl.NAMESPACE:
        this.namespace = newValue;
        super.eSet(feature, newValue);
        break;
      case _RequirementImpl.FILTER:
        this.filter = newValue;
        super.eSet(feature, newValue);
        break;
      case _RequirementImpl.OPTIONAL:
        this.optional = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RequirementImpl.NAMESPACE:
        return this._namespace !== "";
      case _RequirementImpl.FILTER:
        return this._filter !== void 0;
      case _RequirementImpl.OPTIONAL:
        return this._optional !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _RequirementImpl.NAMESPACE:
        this._namespace = "";
        return;
      case _RequirementImpl.FILTER:
        this._filter = void 0;
        return;
      case _RequirementImpl.OPTIONAL:
        this._optional = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ConsumerCapabilityImpl.js
var ConsumerCapabilityImpl = class _ConsumerCapabilityImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static CONSUMER_ID = 0;
  static SUPPORTED_FLAVORS = 1;
  static PROPERTIES = 2;
  static REQUIREMENTS = 3;
  // Private fields
  _consumerId;
  _supportedFlavors;
  _properties;
  _requirements;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.CONSUMER_CAPABILITY;
  }
  // Getters and Setters
  get consumerId() {
    return this._consumerId;
  }
  set consumerId(value) {
    const oldValue = this._consumerId;
    this._consumerId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ConsumerCapabilityImpl.CONSUMER_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ConsumerCapabilityImpl.CONSUMER_ID,
        merge: () => false
      });
    }
  }
  get supportedFlavors() {
    if (!this._supportedFlavors) {
      this._supportedFlavors = createBasicEList(this, this.eClass().getEStructuralFeature("supportedFlavors"));
    }
    return this._supportedFlavors;
  }
  get properties() {
    if (!this._properties) {
      this._properties = createContainmentEList(this, this.eClass().getEStructuralFeature("properties"));
    }
    return this._properties;
  }
  get requirements() {
    if (!this._requirements) {
      this._requirements = createContainmentEList(this, this.eClass().getEStructuralFeature("requirements"));
    }
    return this._requirements;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ConsumerCapabilityImpl.CONSUMER_ID:
        return this.consumerId;
      case _ConsumerCapabilityImpl.SUPPORTED_FLAVORS:
        return this.supportedFlavors;
      case _ConsumerCapabilityImpl.PROPERTIES:
        return this.properties;
      case _ConsumerCapabilityImpl.REQUIREMENTS:
        return this.requirements;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ConsumerCapabilityImpl.CONSUMER_ID:
        this.consumerId = newValue;
        super.eSet(feature, newValue);
        break;
      case _ConsumerCapabilityImpl.SUPPORTED_FLAVORS:
        this.supportedFlavors.clear();
        this.supportedFlavors.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ConsumerCapabilityImpl.PROPERTIES:
        this.properties.clear();
        this.properties.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _ConsumerCapabilityImpl.REQUIREMENTS:
        this.requirements.clear();
        this.requirements.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ConsumerCapabilityImpl.CONSUMER_ID:
        return this._consumerId !== void 0;
      case _ConsumerCapabilityImpl.SUPPORTED_FLAVORS:
        return this._supportedFlavors !== void 0 && !this._supportedFlavors.isEmpty();
      case _ConsumerCapabilityImpl.PROPERTIES:
        return this._properties !== void 0 && !this._properties.isEmpty();
      case _ConsumerCapabilityImpl.REQUIREMENTS:
        return this._requirements !== void 0 && !this._requirements.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ConsumerCapabilityImpl.CONSUMER_ID:
        this._consumerId = void 0;
        return;
      case _ConsumerCapabilityImpl.SUPPORTED_FLAVORS:
        if (this._supportedFlavors)
          this._supportedFlavors.clear();
        return;
      case _ConsumerCapabilityImpl.PROPERTIES:
        if (this._properties)
          this._properties.clear();
        return;
      case _ConsumerCapabilityImpl.REQUIREMENTS:
        if (this._requirements)
          this._requirements.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/TypeMappingImpl.js
var TypeMappingImpl = class _TypeMappingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NEUTRAL_TYPE = 0;
  static TARGET = 1;
  static GENERATED = 2;
  // Private fields
  _neutralType = "";
  _target = "";
  _generated = false;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.TYPE_MAPPING;
  }
  // Getters and Setters
  get neutralType() {
    return this._neutralType;
  }
  set neutralType(value) {
    const oldValue = this._neutralType;
    this._neutralType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_TypeMappingImpl.NEUTRAL_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _TypeMappingImpl.NEUTRAL_TYPE,
        merge: () => false
      });
    }
  }
  get target() {
    return this._target;
  }
  set target(value) {
    const oldValue = this._target;
    this._target = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_TypeMappingImpl.TARGET),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _TypeMappingImpl.TARGET,
        merge: () => false
      });
    }
  }
  get generated() {
    return this._generated;
  }
  set generated(value) {
    const oldValue = this._generated;
    this._generated = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_TypeMappingImpl.GENERATED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _TypeMappingImpl.GENERATED,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _TypeMappingImpl.NEUTRAL_TYPE:
        return this.neutralType;
      case _TypeMappingImpl.TARGET:
        return this.target;
      case _TypeMappingImpl.GENERATED:
        return this.generated;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _TypeMappingImpl.NEUTRAL_TYPE:
        this.neutralType = newValue;
        super.eSet(feature, newValue);
        break;
      case _TypeMappingImpl.TARGET:
        this.target = newValue;
        super.eSet(feature, newValue);
        break;
      case _TypeMappingImpl.GENERATED:
        this.generated = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _TypeMappingImpl.NEUTRAL_TYPE:
        return this._neutralType !== "";
      case _TypeMappingImpl.TARGET:
        return this._target !== "";
      case _TypeMappingImpl.GENERATED:
        return this._generated !== false;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _TypeMappingImpl.NEUTRAL_TYPE:
        this._neutralType = "";
        return;
      case _TypeMappingImpl.TARGET:
        this._target = "";
        return;
      case _TypeMappingImpl.GENERATED:
        this._generated = false;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/PackageMappingImpl.js
var PackageMappingImpl = class _PackageMappingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NS_U_R_I = 0;
  static TARGET = 1;
  // Private fields
  _nsURI = "";
  _target = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.PACKAGE_MAPPING;
  }
  // Getters and Setters
  get nsURI() {
    return this._nsURI;
  }
  set nsURI(value) {
    const oldValue = this._nsURI;
    this._nsURI = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_PackageMappingImpl.NS_U_R_I),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _PackageMappingImpl.NS_U_R_I,
        merge: () => false
      });
    }
  }
  get target() {
    return this._target;
  }
  set target(value) {
    const oldValue = this._target;
    this._target = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_PackageMappingImpl.TARGET),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _PackageMappingImpl.TARGET,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PackageMappingImpl.NS_U_R_I:
        return this.nsURI;
      case _PackageMappingImpl.TARGET:
        return this.target;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PackageMappingImpl.NS_U_R_I:
        this.nsURI = newValue;
        super.eSet(feature, newValue);
        break;
      case _PackageMappingImpl.TARGET:
        this.target = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PackageMappingImpl.NS_U_R_I:
        return this._nsURI !== "";
      case _PackageMappingImpl.TARGET:
        return this._target !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _PackageMappingImpl.NS_U_R_I:
        this._nsURI = "";
        return;
      case _PackageMappingImpl.TARGET:
        this._target = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ApiType.js
var ApiType = {
  PROVIDER: "PROVIDER",
  CONSUMER: "CONSUMER",
  NONE: "NONE"
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/LanguageBindingImpl.js
var LanguageBindingImpl = class _LanguageBindingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SERVICE_INTERFACES = 1;
  static TARGET_PACKAGE = 2;
  static FILE_HEADER = 3;
  static TYPE_MAPPINGS = 4;
  static PACKAGE_MAPPINGS = 5;
  static NAME = 0;
  // Private fields
  _serviceInterfaces;
  _targetPackage = "";
  _fileHeader;
  _typeMappings;
  _packageMappings;
  _name = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.LANGUAGE_BINDING;
  }
  // Getters and Setters
  get serviceInterfaces() {
    if (!this._serviceInterfaces) {
      this._serviceInterfaces = createEObjectEList(this, this.eClass().getEStructuralFeature("serviceInterfaces"));
    }
    return this._serviceInterfaces;
  }
  get targetPackage() {
    return this._targetPackage;
  }
  set targetPackage(value) {
    const oldValue = this._targetPackage;
    this._targetPackage = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_LanguageBindingImpl.TARGET_PACKAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _LanguageBindingImpl.TARGET_PACKAGE,
        merge: () => false
      });
    }
  }
  get fileHeader() {
    if (!this._fileHeader) {
      this._fileHeader = createBasicEList(this, this.eClass().getEStructuralFeature("fileHeader"));
    }
    return this._fileHeader;
  }
  get typeMappings() {
    if (!this._typeMappings) {
      this._typeMappings = createContainmentEList(this, this.eClass().getEStructuralFeature("typeMappings"));
    }
    return this._typeMappings;
  }
  get packageMappings() {
    if (!this._packageMappings) {
      this._packageMappings = createContainmentEList(this, this.eClass().getEStructuralFeature("packageMappings"));
    }
    return this._packageMappings;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LanguageBindingImpl.SERVICE_INTERFACES:
        return this.serviceInterfaces;
      case _LanguageBindingImpl.TARGET_PACKAGE:
        return this.targetPackage;
      case _LanguageBindingImpl.FILE_HEADER:
        return this.fileHeader;
      case _LanguageBindingImpl.TYPE_MAPPINGS:
        return this.typeMappings;
      case _LanguageBindingImpl.PACKAGE_MAPPINGS:
        return this.packageMappings;
      case _LanguageBindingImpl.NAME:
        return this.name;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LanguageBindingImpl.SERVICE_INTERFACES:
        this.serviceInterfaces.clear();
        this.serviceInterfaces.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LanguageBindingImpl.TARGET_PACKAGE:
        this.targetPackage = newValue;
        super.eSet(feature, newValue);
        break;
      case _LanguageBindingImpl.FILE_HEADER:
        this.fileHeader.clear();
        this.fileHeader.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LanguageBindingImpl.TYPE_MAPPINGS:
        this.typeMappings.clear();
        this.typeMappings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LanguageBindingImpl.PACKAGE_MAPPINGS:
        this.packageMappings.clear();
        this.packageMappings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case _LanguageBindingImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LanguageBindingImpl.SERVICE_INTERFACES:
        return this._serviceInterfaces !== void 0 && !this._serviceInterfaces.isEmpty();
      case _LanguageBindingImpl.TARGET_PACKAGE:
        return this._targetPackage !== "";
      case _LanguageBindingImpl.FILE_HEADER:
        return this._fileHeader !== void 0 && !this._fileHeader.isEmpty();
      case _LanguageBindingImpl.TYPE_MAPPINGS:
        return this._typeMappings !== void 0 && !this._typeMappings.isEmpty();
      case _LanguageBindingImpl.PACKAGE_MAPPINGS:
        return this._packageMappings !== void 0 && !this._packageMappings.isEmpty();
      case _LanguageBindingImpl.NAME:
        return this._name !== "";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _LanguageBindingImpl.SERVICE_INTERFACES:
        if (this._serviceInterfaces)
          this._serviceInterfaces.clear();
        return;
      case _LanguageBindingImpl.TARGET_PACKAGE:
        this._targetPackage = "";
        return;
      case _LanguageBindingImpl.FILE_HEADER:
        if (this._fileHeader)
          this._fileHeader.clear();
        return;
      case _LanguageBindingImpl.TYPE_MAPPINGS:
        if (this._typeMappings)
          this._typeMappings.clear();
        return;
      case _LanguageBindingImpl.PACKAGE_MAPPINGS:
        if (this._packageMappings)
          this._packageMappings.clear();
        return;
      case _LanguageBindingImpl.NAME:
        this._name = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/JavaBindingImpl.js
var JavaBindingImpl = class _JavaBindingImpl extends LanguageBindingImpl {
  // Feature ID Constants (eLiterals)
  static API_TYPE = 6;
  // Private fields
  _apiType = ApiType.PROVIDER;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.JAVA_BINDING;
  }
  // Getters and Setters
  get apiType() {
    return this._apiType;
  }
  set apiType(value) {
    const oldValue = this._apiType;
    this._apiType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_JavaBindingImpl.API_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _JavaBindingImpl.API_TYPE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _JavaBindingImpl.API_TYPE:
        return this.apiType;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _JavaBindingImpl.API_TYPE:
        this.apiType = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _JavaBindingImpl.API_TYPE:
        return this._apiType !== ApiType.PROVIDER;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _JavaBindingImpl.API_TYPE:
        this._apiType = ApiType.PROVIDER;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/TypeScriptBindingImpl.js
var TypeScriptBindingImpl = class extends LanguageBindingImpl {
  // Feature ID Constants (eLiterals)
  // Private fields
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.TYPE_SCRIPT_BINDING;
  }
  // Getters and Setters
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/PythonBindingImpl.js
var PythonBindingImpl = class extends LanguageBindingImpl {
  // Feature ID Constants (eLiterals)
  // Private fields
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.PYTHON_BINDING;
  }
  // Getters and Setters
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ArgumentImpl.js
var ArgumentImpl = class _ArgumentImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static PARAMETER = 0;
  static VALUE = 1;
  // Private fields
  _parameter;
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.ARGUMENT;
  }
  // Getters and Setters
  get parameter() {
    return this._parameter;
  }
  set parameter(value) {
    const oldValue = this._parameter;
    this._parameter = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ArgumentImpl.PARAMETER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ArgumentImpl.PARAMETER,
        merge: () => false
      });
    }
  }
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ArgumentImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ArgumentImpl.VALUE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ArgumentImpl.PARAMETER:
        return this.parameter;
      case _ArgumentImpl.VALUE:
        return this.value;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ArgumentImpl.PARAMETER:
        this.parameter = newValue;
        super.eSet(feature, newValue);
        break;
      case _ArgumentImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ArgumentImpl.PARAMETER:
        return this._parameter !== void 0;
      case _ArgumentImpl.VALUE:
        return this._value !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ArgumentImpl.PARAMETER:
        this._parameter = void 0;
        return;
      case _ArgumentImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceInvocationImpl.js
var ServiceInvocationImpl = class _ServiceInvocationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static OPERATION = 0;
  static ARGUMENTS = 1;
  // Private fields
  _operation;
  _arguments;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_INVOCATION;
  }
  // Getters and Setters
  get operation() {
    return this._operation;
  }
  set operation(value) {
    const oldValue = this._operation;
    this._operation = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInvocationImpl.OPERATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInvocationImpl.OPERATION,
        merge: () => false
      });
    }
  }
  get arguments() {
    if (!this._arguments) {
      this._arguments = createContainmentEList(this, this.eClass().getEStructuralFeature("arguments"));
    }
    return this._arguments;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInvocationImpl.OPERATION:
        return this.operation;
      case _ServiceInvocationImpl.ARGUMENTS:
        return this.arguments;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInvocationImpl.OPERATION:
        this.operation = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInvocationImpl.ARGUMENTS:
        this.arguments.clear();
        this.arguments.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInvocationImpl.OPERATION:
        return this._operation !== void 0;
      case _ServiceInvocationImpl.ARGUMENTS:
        return this._arguments !== void 0 && !this._arguments.isEmpty();
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInvocationImpl.OPERATION:
        this._operation = void 0;
        return;
      case _ServiceInvocationImpl.ARGUMENTS:
        if (this._arguments)
          this._arguments.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/ServiceInvocationResultImpl.js
var ServiceInvocationResultImpl = class _ServiceInvocationResultImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static VALUE = 0;
  static DIAGNOSTIC = 1;
  // Private fields
  _value;
  _diagnostic;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return DDSRPackage.Literals.SERVICE_INVOCATION_RESULT;
  }
  // Getters and Setters
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInvocationResultImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInvocationResultImpl.VALUE,
        merge: () => false
      });
    }
  }
  get diagnostic() {
    return this._diagnostic;
  }
  set diagnostic(value) {
    const oldValue = this._diagnostic;
    this._diagnostic = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(_ServiceInvocationResultImpl.DIAGNOSTIC),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => _ServiceInvocationResultImpl.DIAGNOSTIC,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInvocationResultImpl.VALUE:
        return this.value;
      case _ServiceInvocationResultImpl.DIAGNOSTIC:
        return this.diagnostic;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInvocationResultImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
      case _ServiceInvocationResultImpl.DIAGNOSTIC:
        this.diagnostic = newValue;
        super.eSet(feature, newValue);
        break;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInvocationResultImpl.VALUE:
        return this._value !== void 0;
      case _ServiceInvocationResultImpl.DIAGNOSTIC:
        return this._diagnostic !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case _ServiceInvocationResultImpl.VALUE:
        this._value = void 0;
        return;
      case _ServiceInvocationResultImpl.DIAGNOSTIC:
        this._diagnostic = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/DDSRFactory.js
var DDSRFactory = class _DDSRFactory extends BasicEFactory {
  // Lazy singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new _DDSRFactory();
    }
    return this._instance;
  }
  constructor() {
    super();
    this.setEPackage(DDSRPackage.eINSTANCE);
  }
  /**
   * Create a new StringProperty instance
   */
  createStringProperty() {
    return new StringPropertyImpl();
  }
  /**
   * Create a new IntProperty instance
   */
  createIntProperty() {
    return new IntPropertyImpl();
  }
  /**
   * Create a new LongProperty instance
   */
  createLongProperty() {
    return new LongPropertyImpl();
  }
  /**
   * Create a new DoubleProperty instance
   */
  createDoubleProperty() {
    return new DoublePropertyImpl();
  }
  /**
   * Create a new FloatProperty instance
   */
  createFloatProperty() {
    return new FloatPropertyImpl();
  }
  /**
   * Create a new ShortProperty instance
   */
  createShortProperty() {
    return new ShortPropertyImpl();
  }
  /**
   * Create a new BoolProperty instance
   */
  createBoolProperty() {
    return new BoolPropertyImpl();
  }
  /**
   * Create a new StringListProperty instance
   */
  createStringListProperty() {
    return new StringListPropertyImpl();
  }
  /**
   * Create a new EObjectProperty instance
   */
  createEObjectProperty() {
    return new EObjectPropertyImpl();
  }
  /**
   * Create a new ServiceOperation instance
   */
  createServiceOperation() {
    return new ServiceOperationImpl();
  }
  /**
   * Create a new Parameter instance
   */
  createParameter() {
    return new ParameterImpl();
  }
  /**
   * Create a new RequiredConstraint instance
   */
  createRequiredConstraint() {
    return new RequiredConstraintImpl();
  }
  /**
   * Create a new NumericRangeConstraint instance
   */
  createNumericRangeConstraint() {
    return new NumericRangeConstraintImpl();
  }
  /**
   * Create a new StringPatternConstraint instance
   */
  createStringPatternConstraint() {
    return new StringPatternConstraintImpl();
  }
  /**
   * Create a new EnumerationConstraint instance
   */
  createEnumerationConstraint() {
    return new EnumerationConstraintImpl();
  }
  /**
   * Create a new ExpressionConstraint instance
   */
  createExpressionConstraint() {
    return new ExpressionConstraintImpl();
  }
  /**
   * Create a new Invariant instance
   */
  createInvariant() {
    return new InvariantImpl();
  }
  /**
   * Create a new CollectionSizeConstraint instance
   */
  createCollectionSizeConstraint() {
    return new CollectionSizeConstraintImpl();
  }
  /**
   * Create a new ServiceException instance
   */
  createServiceException() {
    return new ServiceExceptionImpl();
  }
  /**
   * Create a new ServiceInterface instance
   */
  createServiceInterface() {
    return new ServiceInterfaceImpl();
  }
  /**
   * Create a new LifecycleHook instance
   */
  createLifecycleHook() {
    return new LifecycleHookImpl();
  }
  /**
   * Create a new ReferenceBinding instance
   */
  createReferenceBinding() {
    return new ReferenceBindingImpl();
  }
  /**
   * Create a new ComponentReference instance
   */
  createComponentReference() {
    return new ComponentReferenceImpl();
  }
  /**
   * Create a new ComponentDescription instance
   */
  createComponentDescription() {
    return new ComponentDescriptionImpl();
  }
  /**
   * Create a new ServiceProvider instance
   */
  createServiceProvider() {
    return new ServiceProviderImpl();
  }
  /**
   * Create a new ServiceImplementation instance
   */
  createServiceImplementation() {
    return new ServiceImplementationImpl();
  }
  /**
   * Create a new RestFlavor instance
   */
  createRestFlavor() {
    return new RestFlavorImpl();
  }
  /**
   * Create a new MqttFlavor instance
   */
  createMqttFlavor() {
    return new MqttFlavorImpl();
  }
  /**
   * Create a new RestOperationFlavor instance
   */
  createRestOperationFlavor() {
    return new RestOperationFlavorImpl();
  }
  /**
   * Create a new RestParameterBinding instance
   */
  createRestParameterBinding() {
    return new RestParameterBindingImpl();
  }
  /**
   * Create a new RestExceptionBinding instance
   */
  createRestExceptionBinding() {
    return new RestExceptionBindingImpl();
  }
  /**
   * Create a new MqttOperationFlavor instance
   */
  createMqttOperationFlavor() {
    return new MqttOperationFlavorImpl();
  }
  /**
   * Create a new SecurityRequirement instance
   */
  createSecurityRequirement() {
    return new SecurityRequirementImpl();
  }
  /**
   * Create a new BearerTokenScheme instance
   */
  createBearerTokenScheme() {
    return new BearerTokenSchemeImpl();
  }
  /**
   * Create a new MutualTlsScheme instance
   */
  createMutualTlsScheme() {
    return new MutualTlsSchemeImpl();
  }
  /**
   * Create a new ConnectionScheme instance
   */
  createConnectionScheme() {
    return new ConnectionSchemeImpl();
  }
  /**
   * Create a new Principal instance
   */
  createPrincipal() {
    return new PrincipalImpl();
  }
  /**
   * Create a new ServiceReference instance
   */
  createServiceReference() {
    return new ServiceReferenceImpl();
  }
  /**
   * Create a new ServiceRegistration instance
   */
  createServiceRegistration() {
    return new ServiceRegistrationImpl();
  }
  /**
   * Create a new ConsumerSession instance
   */
  createConsumerSession() {
    return new ConsumerSessionImpl();
  }
  /**
   * Create a new ComponentConfiguration instance
   */
  createComponentConfiguration() {
    return new ComponentConfigurationImpl();
  }
  /**
   * Create a new SatisfiedReference instance
   */
  createSatisfiedReference() {
    return new SatisfiedReferenceImpl();
  }
  /**
   * Create a new UnsatisfiedReference instance
   */
  createUnsatisfiedReference() {
    return new UnsatisfiedReferenceImpl();
  }
  /**
   * Create a new Diagnostic instance
   */
  createDiagnostic() {
    return new DiagnosticImpl();
  }
  /**
   * Create a new ServiceEvent instance
   */
  createServiceEvent() {
    return new ServiceEventImpl();
  }
  /**
   * Create a new LocalServiceRegistry instance
   */
  createLocalServiceRegistry() {
    return new LocalServiceRegistryImpl();
  }
  /**
   * Create a new RemoteServiceRegistry instance
   */
  createRemoteServiceRegistry() {
    return new RemoteServiceRegistryImpl();
  }
  /**
   * Create a new Capability instance
   */
  createCapability() {
    return new CapabilityImpl();
  }
  /**
   * Create a new Requirement instance
   */
  createRequirement() {
    return new RequirementImpl();
  }
  /**
   * Create a new ConsumerCapability instance
   */
  createConsumerCapability() {
    return new ConsumerCapabilityImpl();
  }
  /**
   * Create a new TypeMapping instance
   */
  createTypeMapping() {
    return new TypeMappingImpl();
  }
  /**
   * Create a new PackageMapping instance
   */
  createPackageMapping() {
    return new PackageMappingImpl();
  }
  /**
   * Create a new JavaBinding instance
   */
  createJavaBinding() {
    return new JavaBindingImpl();
  }
  /**
   * Create a new TypeScriptBinding instance
   */
  createTypeScriptBinding() {
    return new TypeScriptBindingImpl();
  }
  /**
   * Create a new PythonBinding instance
   */
  createPythonBinding() {
    return new PythonBindingImpl();
  }
  /**
   * Create a new Argument instance
   */
  createArgument() {
    return new ArgumentImpl();
  }
  /**
   * Create a new ServiceInvocation instance
   */
  createServiceInvocation() {
    return new ServiceInvocationImpl();
  }
  /**
   * Create a new ServiceInvocationResult instance
   */
  createServiceInvocationResult() {
    return new ServiceInvocationResultImpl();
  }
  /**
   * Create an instance of the given class
   */
  create(eClass) {
    switch (eClass.getName()) {
      case "StringProperty":
        return this.createStringProperty();
      case "IntProperty":
        return this.createIntProperty();
      case "LongProperty":
        return this.createLongProperty();
      case "DoubleProperty":
        return this.createDoubleProperty();
      case "FloatProperty":
        return this.createFloatProperty();
      case "ShortProperty":
        return this.createShortProperty();
      case "BoolProperty":
        return this.createBoolProperty();
      case "StringListProperty":
        return this.createStringListProperty();
      case "EObjectProperty":
        return this.createEObjectProperty();
      case "ServiceOperation":
        return this.createServiceOperation();
      case "Parameter":
        return this.createParameter();
      case "RequiredConstraint":
        return this.createRequiredConstraint();
      case "NumericRangeConstraint":
        return this.createNumericRangeConstraint();
      case "StringPatternConstraint":
        return this.createStringPatternConstraint();
      case "EnumerationConstraint":
        return this.createEnumerationConstraint();
      case "ExpressionConstraint":
        return this.createExpressionConstraint();
      case "Invariant":
        return this.createInvariant();
      case "CollectionSizeConstraint":
        return this.createCollectionSizeConstraint();
      case "ServiceException":
        return this.createServiceException();
      case "ServiceInterface":
        return this.createServiceInterface();
      case "LifecycleHook":
        return this.createLifecycleHook();
      case "ReferenceBinding":
        return this.createReferenceBinding();
      case "ComponentReference":
        return this.createComponentReference();
      case "ComponentDescription":
        return this.createComponentDescription();
      case "ServiceProvider":
        return this.createServiceProvider();
      case "ServiceImplementation":
        return this.createServiceImplementation();
      case "RestFlavor":
        return this.createRestFlavor();
      case "MqttFlavor":
        return this.createMqttFlavor();
      case "RestOperationFlavor":
        return this.createRestOperationFlavor();
      case "RestParameterBinding":
        return this.createRestParameterBinding();
      case "RestExceptionBinding":
        return this.createRestExceptionBinding();
      case "MqttOperationFlavor":
        return this.createMqttOperationFlavor();
      case "SecurityRequirement":
        return this.createSecurityRequirement();
      case "BearerTokenScheme":
        return this.createBearerTokenScheme();
      case "MutualTlsScheme":
        return this.createMutualTlsScheme();
      case "ConnectionScheme":
        return this.createConnectionScheme();
      case "Principal":
        return this.createPrincipal();
      case "ServiceReference":
        return this.createServiceReference();
      case "ServiceRegistration":
        return this.createServiceRegistration();
      case "ConsumerSession":
        return this.createConsumerSession();
      case "ComponentConfiguration":
        return this.createComponentConfiguration();
      case "SatisfiedReference":
        return this.createSatisfiedReference();
      case "UnsatisfiedReference":
        return this.createUnsatisfiedReference();
      case "Diagnostic":
        return this.createDiagnostic();
      case "ServiceEvent":
        return this.createServiceEvent();
      case "LocalServiceRegistry":
        return this.createLocalServiceRegistry();
      case "RemoteServiceRegistry":
        return this.createRemoteServiceRegistry();
      case "Capability":
        return this.createCapability();
      case "Requirement":
        return this.createRequirement();
      case "ConsumerCapability":
        return this.createConsumerCapability();
      case "TypeMapping":
        return this.createTypeMapping();
      case "PackageMapping":
        return this.createPackageMapping();
      case "JavaBinding":
        return this.createJavaBinding();
      case "TypeScriptBinding":
        return this.createTypeScriptBinding();
      case "PythonBinding":
        return this.createPythonBinding();
      case "Argument":
        return this.createArgument();
      case "ServiceInvocation":
        return this.createServiceInvocation();
      case "ServiceInvocationResult":
        return this.createServiceInvocationResult();
      default:
        throw new Error(`Unknown class: ${eClass.getName()}`);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-model/dist/org/gecko/ddsr/model/DDSRPackage.js
var DDSRPackage = class _DDSRPackage extends BasicEPackage {
  static eNAME = "services";
  static eNS_URI = "http://eclipse.org/fennec/services/1.0";
  static eNS_PREFIX = "services";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new _DDSRPackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    NAMED_ELEMENT: null,
    NAMED_ELEMENT__NAME: null,
    VERSIONED_ELEMENT: null,
    VERSIONED_ELEMENT__VERSION: null,
    PROPERTY: null,
    STRING_PROPERTY: null,
    STRING_PROPERTY__VALUE: null,
    INT_PROPERTY: null,
    INT_PROPERTY__VALUE: null,
    LONG_PROPERTY: null,
    LONG_PROPERTY__VALUE: null,
    DOUBLE_PROPERTY: null,
    DOUBLE_PROPERTY__VALUE: null,
    FLOAT_PROPERTY: null,
    FLOAT_PROPERTY__VALUE: null,
    SHORT_PROPERTY: null,
    SHORT_PROPERTY__VALUE: null,
    BOOL_PROPERTY: null,
    BOOL_PROPERTY__VALUE: null,
    STRING_LIST_PROPERTY: null,
    STRING_LIST_PROPERTY__VALUE: null,
    E_OBJECT_PROPERTY: null,
    E_OBJECT_PROPERTY__VALUE: null,
    SERVICE_OPERATION: null,
    SERVICE_OPERATION__DESCRIPTION: null,
    SERVICE_OPERATION__PARAMETERS: null,
    SERVICE_OPERATION__RETURN_VALUE: null,
    SERVICE_OPERATION__EXCEPTIONS: null,
    SERVICE_OPERATION__PRECONDITIONS: null,
    SERVICE_OPERATION__POSTCONDITIONS: null,
    SERVICE_OPERATION__SECURITY: null,
    PARAMETER: null,
    PARAMETER__INDEX: null,
    PARAMETER__TYPE: null,
    PARAMETER__E_TYPE: null,
    PARAMETER__LOWER_BOUND: null,
    PARAMETER__UPPER_BOUND: null,
    PARAMETER__OPTIONAL: null,
    PARAMETER__DEFAULT_VALUE: null,
    PARAMETER__DESCRIPTION: null,
    PARAMETER__CONSTRAINTS: null,
    PARAMETER_CONSTRAINT: null,
    REQUIRED_CONSTRAINT: null,
    NUMERIC_RANGE_CONSTRAINT: null,
    NUMERIC_RANGE_CONSTRAINT__MIN: null,
    NUMERIC_RANGE_CONSTRAINT__MAX: null,
    NUMERIC_RANGE_CONSTRAINT__INCLUSIVE_MIN: null,
    NUMERIC_RANGE_CONSTRAINT__INCLUSIVE_MAX: null,
    STRING_PATTERN_CONSTRAINT: null,
    STRING_PATTERN_CONSTRAINT__PATTERN: null,
    STRING_PATTERN_CONSTRAINT__MIN_LENGTH: null,
    STRING_PATTERN_CONSTRAINT__MAX_LENGTH: null,
    ENUMERATION_CONSTRAINT: null,
    ENUMERATION_CONSTRAINT__ALLOWED_VALUES: null,
    EXPRESSION_CONSTRAINT: null,
    EXPRESSION_CONSTRAINT__LANGUAGE: null,
    EXPRESSION_CONSTRAINT__EXPRESSION: null,
    EXPRESSION_CONSTRAINT__MESSAGE: null,
    INVARIANT: null,
    INVARIANT__LANGUAGE: null,
    INVARIANT__EXPRESSION: null,
    INVARIANT__MESSAGE: null,
    COLLECTION_SIZE_CONSTRAINT: null,
    COLLECTION_SIZE_CONSTRAINT__MIN_SIZE: null,
    COLLECTION_SIZE_CONSTRAINT__MAX_SIZE: null,
    SERVICE_EXCEPTION: null,
    SERVICE_EXCEPTION__DESCRIPTION: null,
    SERVICE_EXCEPTION__TYPE: null,
    SERVICE_EXCEPTION__PROPERTIES: null,
    SERVICE_INTERFACE: null,
    SERVICE_INTERFACE__DESCRIPTION: null,
    SERVICE_INTERFACE__OPERATIONS: null,
    SERVICE_INTERFACE__EXCEPTIONS: null,
    SERVICE_INTERFACE__INVARIANTS: null,
    SERVICE_INTERFACE__STATUS: null,
    SERVICE_INTERFACE__DEPRECATION_REASON: null,
    SERVICE_INTERFACE__ADDED_BY: null,
    SERVICE_INTERFACE__DEPRECATED_BY: null,
    SERVICE_INTERFACE__REPLACED_BY: null,
    SERVICE_INTERFACE__UPDATE_POLICY: null,
    SERVICE_INTERFACE__SECURITY: null,
    LIFECYCLE_HOOK: null,
    LIFECYCLE_HOOK__KIND: null,
    LIFECYCLE_HOOK__PARAMETER: null,
    REFERENCE_BINDING: null,
    REFERENCE_BINDING__KIND: null,
    REFERENCE_BINDING__FIELD_OPTION: null,
    COMPONENT_REFERENCE: null,
    COMPONENT_REFERENCE__INTERFACE_NAME: null,
    COMPONENT_REFERENCE__CARDINALITY: null,
    COMPONENT_REFERENCE__POLICY: null,
    COMPONENT_REFERENCE__POLICY_OPTION: null,
    COMPONENT_REFERENCE__TARGET: null,
    COMPONENT_REFERENCE__SCOPE: null,
    COMPONENT_REFERENCE__COLLECTION_TYPE: null,
    COMPONENT_REFERENCE__PARAMETER: null,
    COMPONENT_REFERENCE__BINDINGS: null,
    COMPONENT_DESCRIPTION: null,
    COMPONENT_DESCRIPTION__FACTORY: null,
    COMPONENT_DESCRIPTION__SCOPE: null,
    COMPONENT_DESCRIPTION__IMPLEMENTATION_ID: null,
    COMPONENT_DESCRIPTION__DEFAULT_ENABLED: null,
    COMPONENT_DESCRIPTION__IMMEDIATE: null,
    COMPONENT_DESCRIPTION__CONFIGURATION_POLICY: null,
    COMPONENT_DESCRIPTION__CONFIGURATION_PID: null,
    COMPONENT_DESCRIPTION__SERVICE_INTERFACES: null,
    COMPONENT_DESCRIPTION__PROPERTIES: null,
    COMPONENT_DESCRIPTION__FACTORY_PROPERTIES: null,
    COMPONENT_DESCRIPTION__REFERENCES: null,
    COMPONENT_DESCRIPTION__LIFECYCLE_HOOKS: null,
    COMPONENT_DESCRIPTION__PROVIDER: null,
    SERVICE_PROVIDER: null,
    SERVICE_PROVIDER__SYMBOLIC_NAME: null,
    SERVICE_PROVIDER__DESCRIPTIONS: null,
    SERVICE_PROVIDER__IMPLEMENTATIONS: null,
    SERVICE_IMPLEMENTATION: null,
    SERVICE_IMPLEMENTATION__DESCRIPTION: null,
    SERVICE_IMPLEMENTATION__IMPLEMENTATION_ID: null,
    SERVICE_IMPLEMENTATION__SERVICE_INTERFACES: null,
    SERVICE_IMPLEMENTATION__FLAVORS: null,
    SERVICE_IMPLEMENTATION__PROPERTIES: null,
    SERVICE_IMPLEMENTATION__COMPONENT_DESCRIPTION: null,
    SERVICE_IMPLEMENTATION__UPDATE_POLICY: null,
    SERVICE_IMPLEMENTATION__REPLACES: null,
    SERVICE_IMPLEMENTATION__CUTOVER_GRACE_MILLIS: null,
    SERVICE_IMPLEMENTATION__CAPABILITIES: null,
    SERVICE_FLAVOR: null,
    SERVICE_FLAVOR__KIND: null,
    SERVICE_FLAVOR__OPERATION_FLAVORS: null,
    SERVICE_FLAVOR__CAPABILITIES: null,
    SERVICE_FLAVOR__SECURITY_SCHEMES: null,
    REST_FLAVOR: null,
    REST_FLAVOR__HOST: null,
    REST_FLAVOR__BASE_PATH: null,
    REST_FLAVOR__CONTENT_TYPES: null,
    MQTT_FLAVOR: null,
    MQTT_FLAVOR__BROKERS: null,
    MQTT_FLAVOR__REQUEST_TOPIC: null,
    MQTT_FLAVOR__RESPONSE_TOPIC: null,
    MQTT_FLAVOR__DEFAULT_QOS: null,
    MQTT_FLAVOR__DEFAULT_RETAINED: null,
    SERVICE_OPERATION_FLAVOR: null,
    SERVICE_OPERATION_FLAVOR__OPERATION: null,
    SERVICE_OPERATION_FLAVOR__CONSUMES: null,
    SERVICE_OPERATION_FLAVOR__PRODUCES: null,
    REST_OPERATION_FLAVOR: null,
    REST_OPERATION_FLAVOR__METHOD: null,
    REST_OPERATION_FLAVOR__PATH: null,
    REST_OPERATION_FLAVOR__RETURN_CODES: null,
    REST_OPERATION_FLAVOR__PARAMETER_BINDINGS: null,
    REST_OPERATION_FLAVOR__EXCEPTION_BINDINGS: null,
    REST_PARAMETER_BINDING: null,
    REST_PARAMETER_BINDING__PARAMETER: null,
    REST_PARAMETER_BINDING__BINDING: null,
    REST_PARAMETER_BINDING__WIRE_NAME: null,
    REST_EXCEPTION_BINDING: null,
    REST_EXCEPTION_BINDING__EXCEPTION: null,
    REST_EXCEPTION_BINDING__STATUS: null,
    MQTT_OPERATION_FLAVOR: null,
    MQTT_OPERATION_FLAVOR__REQUEST_TOPIC: null,
    MQTT_OPERATION_FLAVOR__RESPONSE_TOPIC: null,
    MQTT_OPERATION_FLAVOR__QOS: null,
    MQTT_OPERATION_FLAVOR__RETAINED: null,
    MQTT_OPERATION_FLAVOR__CORRELATION: null,
    MQTT_OPERATION_FLAVOR__RETURN_PATH: null,
    SECURITY_REQUIREMENT: null,
    SECURITY_REQUIREMENT__AUTHENTICATED: null,
    SECURITY_REQUIREMENT__SCOPES: null,
    SECURITY_SCHEME: null,
    SECURITY_SCHEME__KIND: null,
    BEARER_TOKEN_SCHEME: null,
    BEARER_TOKEN_SCHEME__ISSUER: null,
    BEARER_TOKEN_SCHEME__AUDIENCES: null,
    BEARER_TOKEN_SCHEME__JWKS_URI: null,
    BEARER_TOKEN_SCHEME__SCOPE_CLAIM: null,
    MUTUAL_TLS_SCHEME: null,
    MUTUAL_TLS_SCHEME__TRUSTED_ISSUERS: null,
    CONNECTION_SCHEME: null,
    PRINCIPAL: null,
    PRINCIPAL__SUBJECT: null,
    PRINCIPAL__ISSUER: null,
    PRINCIPAL__SCOPES: null,
    SERVICE_REFERENCE: null,
    SERVICE_REFERENCE__ID: null,
    SERVICE_REFERENCE__PROPERTIES: null,
    SERVICE_REFERENCE__PROVIDER: null,
    SERVICE_REFERENCE__REGISTRATION: null,
    SERVICE_REGISTRATION: null,
    SERVICE_REGISTRATION__REFERENCE: null,
    SERVICE_REGISTRATION__UNREGISTERED: null,
    SERVICE_REGISTRATION__PROVIDER: null,
    SERVICE_REGISTRATION__IMPLEMENTATION: null,
    SERVICE_REGISTRATION__USING_SESSIONS: null,
    SERVICE_REGISTRATION__PUBLISHED_BY: null,
    SERVICE_REGISTRATION__PRINCIPAL: null,
    SERVICE_REGISTRATION__DOMAIN: null,
    SERVICE_REGISTRATION__CONSUMER_COUNT: null,
    CONSUMER_SESSION: null,
    CONSUMER_SESSION__CONSUMER_ID: null,
    CONSUMER_SESSION__ORIGIN: null,
    CONSUMER_SESSION__PRINCIPAL: null,
    CONSUMER_SESSION__DOMAIN: null,
    CONSUMER_SESSION__LAST_RENEWAL: null,
    CONSUMER_SESSION__CAPABILITIES: null,
    CONSUMER_SESSION__ACQUISITIONS: null,
    COMPONENT_CONFIGURATION: null,
    COMPONENT_CONFIGURATION__ID: null,
    COMPONENT_CONFIGURATION__DESCRIPTION: null,
    COMPONENT_CONFIGURATION__STATE: null,
    COMPONENT_CONFIGURATION__PROPERTIES: null,
    COMPONENT_CONFIGURATION__SATISFIED_REFERENCES: null,
    COMPONENT_CONFIGURATION__UNSATISFIED_REFERENCES: null,
    COMPONENT_CONFIGURATION__FAILURE: null,
    COMPONENT_CONFIGURATION__SERVICE: null,
    SATISFIED_REFERENCE: null,
    SATISFIED_REFERENCE__NAME: null,
    SATISFIED_REFERENCE__TARGET: null,
    SATISFIED_REFERENCE__BOUND_SERVICES: null,
    UNSATISFIED_REFERENCE: null,
    UNSATISFIED_REFERENCE__NAME: null,
    UNSATISFIED_REFERENCE__TARGET: null,
    UNSATISFIED_REFERENCE__TARGET_SERVICES: null,
    DIAGNOSTIC: null,
    DIAGNOSTIC__SEVERITY: null,
    DIAGNOSTIC__MESSAGE: null,
    DIAGNOSTIC__SOURCE: null,
    DIAGNOSTIC__CODE: null,
    DIAGNOSTIC__DATA: null,
    DIAGNOSTIC__CHILDREN: null,
    SERVICE_EVENT: null,
    SERVICE_EVENT__TYPE: null,
    SERVICE_EVENT__REFERENCE: null,
    SERVICE_EVENT__TIMESTAMP: null,
    SERVICE_EVENT__REASON_CODE: null,
    SERVICE_LISTENER: null,
    SERVICE_LISTENER__FILTER: null,
    SERVICE_REGISTRY: null,
    SERVICE_REGISTRY__KIND: null,
    SERVICE_REGISTRY__PUBLISH_HOOKS: null,
    SERVICE_REGISTRY__DISCOVERY_HOOKS: null,
    SERVICE_REGISTRY__DISTRIBUTION_HOOKS: null,
    LOCAL_SERVICE_REGISTRY: null,
    LOCAL_SERVICE_REGISTRY__REFERENCES: null,
    LOCAL_SERVICE_REGISTRY__REGISTRATIONS: null,
    LOCAL_SERVICE_REGISTRY__SESSIONS: null,
    LOCAL_SERVICE_REGISTRY__CONFIGURATIONS: null,
    LOCAL_SERVICE_REGISTRY__PROVIDERS: null,
    LOCAL_SERVICE_REGISTRY__LISTENERS: null,
    LOCAL_SERVICE_REGISTRY__REMOTE: null,
    LOCAL_SERVICE_REGISTRY__CONNECTION_STATE: null,
    REMOTE_SERVICE_REGISTRY: null,
    REMOTE_SERVICE_REGISTRY__ENDPOINT: null,
    REMOTE_SERVICE_REGISTRY__CATALOG: null,
    REMOTE_SERVICE_REGISTRY__IMPLEMENTATIONS: null,
    REMOTE_SERVICE_REGISTRY__PROVIDERS: null,
    CAPABILITY: null,
    CAPABILITY__NAMESPACE: null,
    CAPABILITY__ATTRIBUTES: null,
    REQUIREMENT: null,
    REQUIREMENT__NAMESPACE: null,
    REQUIREMENT__FILTER: null,
    REQUIREMENT__OPTIONAL: null,
    CONSUMER_CAPABILITY: null,
    CONSUMER_CAPABILITY__CONSUMER_ID: null,
    CONSUMER_CAPABILITY__SUPPORTED_FLAVORS: null,
    CONSUMER_CAPABILITY__PROPERTIES: null,
    CONSUMER_CAPABILITY__REQUIREMENTS: null,
    PUBLISH_HOOK: null,
    DISCOVERY_HOOK: null,
    DISTRIBUTION_HOOK: null,
    LANGUAGE_BINDING: null,
    LANGUAGE_BINDING__SERVICE_INTERFACES: null,
    LANGUAGE_BINDING__TARGET_PACKAGE: null,
    LANGUAGE_BINDING__FILE_HEADER: null,
    LANGUAGE_BINDING__TYPE_MAPPINGS: null,
    LANGUAGE_BINDING__PACKAGE_MAPPINGS: null,
    TYPE_MAPPING: null,
    TYPE_MAPPING__NEUTRAL_TYPE: null,
    TYPE_MAPPING__TARGET: null,
    TYPE_MAPPING__GENERATED: null,
    PACKAGE_MAPPING: null,
    PACKAGE_MAPPING__NS_U_R_I: null,
    PACKAGE_MAPPING__TARGET: null,
    JAVA_BINDING: null,
    JAVA_BINDING__API_TYPE: null,
    TYPE_SCRIPT_BINDING: null,
    PYTHON_BINDING: null,
    ARGUMENT: null,
    ARGUMENT__PARAMETER: null,
    ARGUMENT__VALUE: null,
    SERVICE_INVOCATION: null,
    SERVICE_INVOCATION__OPERATION: null,
    SERVICE_INVOCATION__ARGUMENTS: null,
    SERVICE_INVOCATION_RESULT: null,
    SERVICE_INVOCATION_RESULT__VALUE: null,
    SERVICE_INVOCATION_RESULT__DIAGNOSTIC: null
  };
  constructor() {
    super();
    this.setName(_DDSRPackage.eNAME);
    this.setNsURI(_DDSRPackage.eNS_URI);
    this.setNsPrefix(_DDSRPackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    EPackageRegistry.INSTANCE.set(_DDSRPackage.eNS_URI, this);
    this.setEFactoryInstance(DDSRFactory.eINSTANCE);
    const namedElementClass = new BasicEClass();
    namedElementClass.setName("NamedElement");
    namedElementClass.setAbstract(true);
    namedElementClass.setInterface(true);
    this.getEClassifiers().push(namedElementClass);
    namedElementClass.setEPackage(this);
    _DDSRPackage.Literals.NAMED_ELEMENT = namedElementClass;
    const namedElement_name = new BasicEAttribute();
    namedElement_name.setName("name");
    namedElement_name.setLowerBound(1);
    namedElement_name.setUpperBound(1);
    namedElementClass.getEStructuralFeatures().push(namedElement_name);
    _DDSRPackage.Literals.NAMED_ELEMENT__NAME = namedElement_name;
    const versionedElementClass = new BasicEClass();
    versionedElementClass.setName("VersionedElement");
    versionedElementClass.setAbstract(true);
    versionedElementClass.setInterface(true);
    this.getEClassifiers().push(versionedElementClass);
    versionedElementClass.setEPackage(this);
    _DDSRPackage.Literals.VERSIONED_ELEMENT = versionedElementClass;
    const versionedElement_version = new BasicEAttribute();
    versionedElement_version.setName("version");
    versionedElement_version.setLowerBound(0);
    versionedElement_version.setUpperBound(1);
    versionedElementClass.getEStructuralFeatures().push(versionedElement_version);
    _DDSRPackage.Literals.VERSIONED_ELEMENT__VERSION = versionedElement_version;
    const propertyClass = new BasicEClass();
    propertyClass.setName("Property");
    propertyClass.setAbstract(true);
    propertyClass.setInterface(false);
    this.getEClassifiers().push(propertyClass);
    propertyClass.setEPackage(this);
    _DDSRPackage.Literals.PROPERTY = propertyClass;
    const stringPropertyClass = new BasicEClass();
    stringPropertyClass.setName("StringProperty");
    stringPropertyClass.setAbstract(false);
    stringPropertyClass.setInterface(false);
    this.getEClassifiers().push(stringPropertyClass);
    stringPropertyClass.setEPackage(this);
    _DDSRPackage.Literals.STRING_PROPERTY = stringPropertyClass;
    const stringProperty_value = new BasicEAttribute();
    stringProperty_value.setName("value");
    stringProperty_value.setLowerBound(0);
    stringProperty_value.setUpperBound(1);
    stringPropertyClass.getEStructuralFeatures().push(stringProperty_value);
    _DDSRPackage.Literals.STRING_PROPERTY__VALUE = stringProperty_value;
    const intPropertyClass = new BasicEClass();
    intPropertyClass.setName("IntProperty");
    intPropertyClass.setAbstract(false);
    intPropertyClass.setInterface(false);
    this.getEClassifiers().push(intPropertyClass);
    intPropertyClass.setEPackage(this);
    _DDSRPackage.Literals.INT_PROPERTY = intPropertyClass;
    const intProperty_value = new BasicEAttribute();
    intProperty_value.setName("value");
    intProperty_value.setLowerBound(0);
    intProperty_value.setUpperBound(1);
    intPropertyClass.getEStructuralFeatures().push(intProperty_value);
    _DDSRPackage.Literals.INT_PROPERTY__VALUE = intProperty_value;
    const longPropertyClass = new BasicEClass();
    longPropertyClass.setName("LongProperty");
    longPropertyClass.setAbstract(false);
    longPropertyClass.setInterface(false);
    this.getEClassifiers().push(longPropertyClass);
    longPropertyClass.setEPackage(this);
    _DDSRPackage.Literals.LONG_PROPERTY = longPropertyClass;
    const longProperty_value = new BasicEAttribute();
    longProperty_value.setName("value");
    longProperty_value.setLowerBound(0);
    longProperty_value.setUpperBound(1);
    longPropertyClass.getEStructuralFeatures().push(longProperty_value);
    _DDSRPackage.Literals.LONG_PROPERTY__VALUE = longProperty_value;
    const doublePropertyClass = new BasicEClass();
    doublePropertyClass.setName("DoubleProperty");
    doublePropertyClass.setAbstract(false);
    doublePropertyClass.setInterface(false);
    this.getEClassifiers().push(doublePropertyClass);
    doublePropertyClass.setEPackage(this);
    _DDSRPackage.Literals.DOUBLE_PROPERTY = doublePropertyClass;
    const doubleProperty_value = new BasicEAttribute();
    doubleProperty_value.setName("value");
    doubleProperty_value.setLowerBound(0);
    doubleProperty_value.setUpperBound(1);
    doublePropertyClass.getEStructuralFeatures().push(doubleProperty_value);
    _DDSRPackage.Literals.DOUBLE_PROPERTY__VALUE = doubleProperty_value;
    const floatPropertyClass = new BasicEClass();
    floatPropertyClass.setName("FloatProperty");
    floatPropertyClass.setAbstract(false);
    floatPropertyClass.setInterface(false);
    this.getEClassifiers().push(floatPropertyClass);
    floatPropertyClass.setEPackage(this);
    _DDSRPackage.Literals.FLOAT_PROPERTY = floatPropertyClass;
    const floatProperty_value = new BasicEAttribute();
    floatProperty_value.setName("value");
    floatProperty_value.setLowerBound(0);
    floatProperty_value.setUpperBound(1);
    floatPropertyClass.getEStructuralFeatures().push(floatProperty_value);
    _DDSRPackage.Literals.FLOAT_PROPERTY__VALUE = floatProperty_value;
    const shortPropertyClass = new BasicEClass();
    shortPropertyClass.setName("ShortProperty");
    shortPropertyClass.setAbstract(false);
    shortPropertyClass.setInterface(false);
    this.getEClassifiers().push(shortPropertyClass);
    shortPropertyClass.setEPackage(this);
    _DDSRPackage.Literals.SHORT_PROPERTY = shortPropertyClass;
    const shortProperty_value = new BasicEAttribute();
    shortProperty_value.setName("value");
    shortProperty_value.setLowerBound(0);
    shortProperty_value.setUpperBound(1);
    shortPropertyClass.getEStructuralFeatures().push(shortProperty_value);
    _DDSRPackage.Literals.SHORT_PROPERTY__VALUE = shortProperty_value;
    const boolPropertyClass = new BasicEClass();
    boolPropertyClass.setName("BoolProperty");
    boolPropertyClass.setAbstract(false);
    boolPropertyClass.setInterface(false);
    this.getEClassifiers().push(boolPropertyClass);
    boolPropertyClass.setEPackage(this);
    _DDSRPackage.Literals.BOOL_PROPERTY = boolPropertyClass;
    const boolProperty_value = new BasicEAttribute();
    boolProperty_value.setName("value");
    boolProperty_value.setLowerBound(0);
    boolProperty_value.setUpperBound(1);
    boolPropertyClass.getEStructuralFeatures().push(boolProperty_value);
    _DDSRPackage.Literals.BOOL_PROPERTY__VALUE = boolProperty_value;
    const stringListPropertyClass = new BasicEClass();
    stringListPropertyClass.setName("StringListProperty");
    stringListPropertyClass.setAbstract(false);
    stringListPropertyClass.setInterface(false);
    this.getEClassifiers().push(stringListPropertyClass);
    stringListPropertyClass.setEPackage(this);
    _DDSRPackage.Literals.STRING_LIST_PROPERTY = stringListPropertyClass;
    const stringListProperty_value = new BasicEAttribute();
    stringListProperty_value.setName("value");
    stringListProperty_value.setLowerBound(0);
    stringListProperty_value.setUpperBound(-1);
    stringListPropertyClass.getEStructuralFeatures().push(stringListProperty_value);
    _DDSRPackage.Literals.STRING_LIST_PROPERTY__VALUE = stringListProperty_value;
    const eObjectPropertyClass = new BasicEClass();
    eObjectPropertyClass.setName("EObjectProperty");
    eObjectPropertyClass.setAbstract(false);
    eObjectPropertyClass.setInterface(false);
    this.getEClassifiers().push(eObjectPropertyClass);
    eObjectPropertyClass.setEPackage(this);
    _DDSRPackage.Literals.E_OBJECT_PROPERTY = eObjectPropertyClass;
    const eObjectProperty_value = new BasicEReference();
    eObjectProperty_value.setContainment(true);
    eObjectProperty_value.setName("value");
    eObjectProperty_value.setLowerBound(0);
    eObjectProperty_value.setUpperBound(1);
    eObjectPropertyClass.getEStructuralFeatures().push(eObjectProperty_value);
    _DDSRPackage.Literals.E_OBJECT_PROPERTY__VALUE = eObjectProperty_value;
    const serviceOperationClass = new BasicEClass();
    serviceOperationClass.setName("ServiceOperation");
    serviceOperationClass.setAbstract(false);
    serviceOperationClass.setInterface(false);
    this.getEClassifiers().push(serviceOperationClass);
    serviceOperationClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_OPERATION = serviceOperationClass;
    const serviceOperation_description = new BasicEAttribute();
    serviceOperation_description.setName("description");
    serviceOperation_description.setLowerBound(0);
    serviceOperation_description.setUpperBound(1);
    serviceOperationClass.getEStructuralFeatures().push(serviceOperation_description);
    _DDSRPackage.Literals.SERVICE_OPERATION__DESCRIPTION = serviceOperation_description;
    const serviceOperation_parameters = new BasicEReference();
    serviceOperation_parameters.setContainment(true);
    serviceOperation_parameters.setName("parameters");
    serviceOperation_parameters.setLowerBound(0);
    serviceOperation_parameters.setUpperBound(-1);
    serviceOperationClass.getEStructuralFeatures().push(serviceOperation_parameters);
    _DDSRPackage.Literals.SERVICE_OPERATION__PARAMETERS = serviceOperation_parameters;
    const serviceOperation_returnValue = new BasicEReference();
    serviceOperation_returnValue.setContainment(true);
    serviceOperation_returnValue.setName("returnValue");
    serviceOperation_returnValue.setLowerBound(0);
    serviceOperation_returnValue.setUpperBound(1);
    serviceOperationClass.getEStructuralFeatures().push(serviceOperation_returnValue);
    _DDSRPackage.Literals.SERVICE_OPERATION__RETURN_VALUE = serviceOperation_returnValue;
    const serviceOperation_exceptions = new BasicEReference();
    serviceOperation_exceptions.setContainment(false);
    serviceOperation_exceptions.setName("exceptions");
    serviceOperation_exceptions.setLowerBound(0);
    serviceOperation_exceptions.setUpperBound(-1);
    serviceOperationClass.getEStructuralFeatures().push(serviceOperation_exceptions);
    _DDSRPackage.Literals.SERVICE_OPERATION__EXCEPTIONS = serviceOperation_exceptions;
    const serviceOperation_preconditions = new BasicEReference();
    serviceOperation_preconditions.setContainment(true);
    serviceOperation_preconditions.setName("preconditions");
    serviceOperation_preconditions.setLowerBound(0);
    serviceOperation_preconditions.setUpperBound(-1);
    serviceOperationClass.getEStructuralFeatures().push(serviceOperation_preconditions);
    _DDSRPackage.Literals.SERVICE_OPERATION__PRECONDITIONS = serviceOperation_preconditions;
    const serviceOperation_postconditions = new BasicEReference();
    serviceOperation_postconditions.setContainment(true);
    serviceOperation_postconditions.setName("postconditions");
    serviceOperation_postconditions.setLowerBound(0);
    serviceOperation_postconditions.setUpperBound(-1);
    serviceOperationClass.getEStructuralFeatures().push(serviceOperation_postconditions);
    _DDSRPackage.Literals.SERVICE_OPERATION__POSTCONDITIONS = serviceOperation_postconditions;
    const serviceOperation_security = new BasicEReference();
    serviceOperation_security.setContainment(true);
    serviceOperation_security.setName("security");
    serviceOperation_security.setLowerBound(0);
    serviceOperation_security.setUpperBound(1);
    serviceOperationClass.getEStructuralFeatures().push(serviceOperation_security);
    _DDSRPackage.Literals.SERVICE_OPERATION__SECURITY = serviceOperation_security;
    const parameterClass = new BasicEClass();
    parameterClass.setName("Parameter");
    parameterClass.setAbstract(false);
    parameterClass.setInterface(false);
    this.getEClassifiers().push(parameterClass);
    parameterClass.setEPackage(this);
    _DDSRPackage.Literals.PARAMETER = parameterClass;
    const parameter_index = new BasicEAttribute();
    parameter_index.setName("index");
    parameter_index.setLowerBound(1);
    parameter_index.setUpperBound(1);
    parameterClass.getEStructuralFeatures().push(parameter_index);
    _DDSRPackage.Literals.PARAMETER__INDEX = parameter_index;
    const parameter_type = new BasicEAttribute();
    parameter_type.setName("type");
    parameter_type.setLowerBound(0);
    parameter_type.setUpperBound(1);
    parameterClass.getEStructuralFeatures().push(parameter_type);
    _DDSRPackage.Literals.PARAMETER__TYPE = parameter_type;
    const parameter_eType = new BasicEReference();
    parameter_eType.setContainment(false);
    parameter_eType.setName("eType");
    parameter_eType.setLowerBound(0);
    parameter_eType.setUpperBound(1);
    parameterClass.getEStructuralFeatures().push(parameter_eType);
    _DDSRPackage.Literals.PARAMETER__E_TYPE = parameter_eType;
    const parameter_lowerBound = new BasicEAttribute();
    parameter_lowerBound.setName("lowerBound");
    parameter_lowerBound.setLowerBound(0);
    parameter_lowerBound.setUpperBound(1);
    parameterClass.getEStructuralFeatures().push(parameter_lowerBound);
    _DDSRPackage.Literals.PARAMETER__LOWER_BOUND = parameter_lowerBound;
    const parameter_upperBound = new BasicEAttribute();
    parameter_upperBound.setName("upperBound");
    parameter_upperBound.setLowerBound(0);
    parameter_upperBound.setUpperBound(1);
    parameterClass.getEStructuralFeatures().push(parameter_upperBound);
    _DDSRPackage.Literals.PARAMETER__UPPER_BOUND = parameter_upperBound;
    const parameter_optional = new BasicEAttribute();
    parameter_optional.setName("optional");
    parameter_optional.setLowerBound(1);
    parameter_optional.setUpperBound(1);
    parameterClass.getEStructuralFeatures().push(parameter_optional);
    _DDSRPackage.Literals.PARAMETER__OPTIONAL = parameter_optional;
    const parameter_defaultValue = new BasicEAttribute();
    parameter_defaultValue.setName("defaultValue");
    parameter_defaultValue.setLowerBound(0);
    parameter_defaultValue.setUpperBound(1);
    parameterClass.getEStructuralFeatures().push(parameter_defaultValue);
    _DDSRPackage.Literals.PARAMETER__DEFAULT_VALUE = parameter_defaultValue;
    const parameter_description = new BasicEAttribute();
    parameter_description.setName("description");
    parameter_description.setLowerBound(0);
    parameter_description.setUpperBound(1);
    parameterClass.getEStructuralFeatures().push(parameter_description);
    _DDSRPackage.Literals.PARAMETER__DESCRIPTION = parameter_description;
    const parameter_constraints = new BasicEReference();
    parameter_constraints.setContainment(true);
    parameter_constraints.setName("constraints");
    parameter_constraints.setLowerBound(0);
    parameter_constraints.setUpperBound(-1);
    parameterClass.getEStructuralFeatures().push(parameter_constraints);
    _DDSRPackage.Literals.PARAMETER__CONSTRAINTS = parameter_constraints;
    const parameterConstraintClass = new BasicEClass();
    parameterConstraintClass.setName("ParameterConstraint");
    parameterConstraintClass.setAbstract(true);
    parameterConstraintClass.setInterface(false);
    this.getEClassifiers().push(parameterConstraintClass);
    parameterConstraintClass.setEPackage(this);
    _DDSRPackage.Literals.PARAMETER_CONSTRAINT = parameterConstraintClass;
    const requiredConstraintClass = new BasicEClass();
    requiredConstraintClass.setName("RequiredConstraint");
    requiredConstraintClass.setAbstract(false);
    requiredConstraintClass.setInterface(false);
    this.getEClassifiers().push(requiredConstraintClass);
    requiredConstraintClass.setEPackage(this);
    _DDSRPackage.Literals.REQUIRED_CONSTRAINT = requiredConstraintClass;
    const numericRangeConstraintClass = new BasicEClass();
    numericRangeConstraintClass.setName("NumericRangeConstraint");
    numericRangeConstraintClass.setAbstract(false);
    numericRangeConstraintClass.setInterface(false);
    this.getEClassifiers().push(numericRangeConstraintClass);
    numericRangeConstraintClass.setEPackage(this);
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT = numericRangeConstraintClass;
    const numericRangeConstraint_min = new BasicEAttribute();
    numericRangeConstraint_min.setName("min");
    numericRangeConstraint_min.setLowerBound(0);
    numericRangeConstraint_min.setUpperBound(1);
    numericRangeConstraintClass.getEStructuralFeatures().push(numericRangeConstraint_min);
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT__MIN = numericRangeConstraint_min;
    const numericRangeConstraint_max = new BasicEAttribute();
    numericRangeConstraint_max.setName("max");
    numericRangeConstraint_max.setLowerBound(0);
    numericRangeConstraint_max.setUpperBound(1);
    numericRangeConstraintClass.getEStructuralFeatures().push(numericRangeConstraint_max);
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT__MAX = numericRangeConstraint_max;
    const numericRangeConstraint_inclusiveMin = new BasicEAttribute();
    numericRangeConstraint_inclusiveMin.setName("inclusiveMin");
    numericRangeConstraint_inclusiveMin.setLowerBound(1);
    numericRangeConstraint_inclusiveMin.setUpperBound(1);
    numericRangeConstraintClass.getEStructuralFeatures().push(numericRangeConstraint_inclusiveMin);
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT__INCLUSIVE_MIN = numericRangeConstraint_inclusiveMin;
    const numericRangeConstraint_inclusiveMax = new BasicEAttribute();
    numericRangeConstraint_inclusiveMax.setName("inclusiveMax");
    numericRangeConstraint_inclusiveMax.setLowerBound(1);
    numericRangeConstraint_inclusiveMax.setUpperBound(1);
    numericRangeConstraintClass.getEStructuralFeatures().push(numericRangeConstraint_inclusiveMax);
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT__INCLUSIVE_MAX = numericRangeConstraint_inclusiveMax;
    const stringPatternConstraintClass = new BasicEClass();
    stringPatternConstraintClass.setName("StringPatternConstraint");
    stringPatternConstraintClass.setAbstract(false);
    stringPatternConstraintClass.setInterface(false);
    this.getEClassifiers().push(stringPatternConstraintClass);
    stringPatternConstraintClass.setEPackage(this);
    _DDSRPackage.Literals.STRING_PATTERN_CONSTRAINT = stringPatternConstraintClass;
    const stringPatternConstraint_pattern = new BasicEAttribute();
    stringPatternConstraint_pattern.setName("pattern");
    stringPatternConstraint_pattern.setLowerBound(1);
    stringPatternConstraint_pattern.setUpperBound(1);
    stringPatternConstraintClass.getEStructuralFeatures().push(stringPatternConstraint_pattern);
    _DDSRPackage.Literals.STRING_PATTERN_CONSTRAINT__PATTERN = stringPatternConstraint_pattern;
    const stringPatternConstraint_minLength = new BasicEAttribute();
    stringPatternConstraint_minLength.setName("minLength");
    stringPatternConstraint_minLength.setLowerBound(0);
    stringPatternConstraint_minLength.setUpperBound(1);
    stringPatternConstraintClass.getEStructuralFeatures().push(stringPatternConstraint_minLength);
    _DDSRPackage.Literals.STRING_PATTERN_CONSTRAINT__MIN_LENGTH = stringPatternConstraint_minLength;
    const stringPatternConstraint_maxLength = new BasicEAttribute();
    stringPatternConstraint_maxLength.setName("maxLength");
    stringPatternConstraint_maxLength.setLowerBound(0);
    stringPatternConstraint_maxLength.setUpperBound(1);
    stringPatternConstraintClass.getEStructuralFeatures().push(stringPatternConstraint_maxLength);
    _DDSRPackage.Literals.STRING_PATTERN_CONSTRAINT__MAX_LENGTH = stringPatternConstraint_maxLength;
    const enumerationConstraintClass = new BasicEClass();
    enumerationConstraintClass.setName("EnumerationConstraint");
    enumerationConstraintClass.setAbstract(false);
    enumerationConstraintClass.setInterface(false);
    this.getEClassifiers().push(enumerationConstraintClass);
    enumerationConstraintClass.setEPackage(this);
    _DDSRPackage.Literals.ENUMERATION_CONSTRAINT = enumerationConstraintClass;
    const enumerationConstraint_allowedValues = new BasicEAttribute();
    enumerationConstraint_allowedValues.setName("allowedValues");
    enumerationConstraint_allowedValues.setLowerBound(1);
    enumerationConstraint_allowedValues.setUpperBound(-1);
    enumerationConstraintClass.getEStructuralFeatures().push(enumerationConstraint_allowedValues);
    _DDSRPackage.Literals.ENUMERATION_CONSTRAINT__ALLOWED_VALUES = enumerationConstraint_allowedValues;
    const expressionConstraintClass = new BasicEClass();
    expressionConstraintClass.setName("ExpressionConstraint");
    expressionConstraintClass.setAbstract(false);
    expressionConstraintClass.setInterface(false);
    this.getEClassifiers().push(expressionConstraintClass);
    expressionConstraintClass.setEPackage(this);
    _DDSRPackage.Literals.EXPRESSION_CONSTRAINT = expressionConstraintClass;
    const expressionConstraint_language = new BasicEAttribute();
    expressionConstraint_language.setName("language");
    expressionConstraint_language.setLowerBound(1);
    expressionConstraint_language.setUpperBound(1);
    expressionConstraintClass.getEStructuralFeatures().push(expressionConstraint_language);
    _DDSRPackage.Literals.EXPRESSION_CONSTRAINT__LANGUAGE = expressionConstraint_language;
    const expressionConstraint_expression = new BasicEAttribute();
    expressionConstraint_expression.setName("expression");
    expressionConstraint_expression.setLowerBound(1);
    expressionConstraint_expression.setUpperBound(1);
    expressionConstraintClass.getEStructuralFeatures().push(expressionConstraint_expression);
    _DDSRPackage.Literals.EXPRESSION_CONSTRAINT__EXPRESSION = expressionConstraint_expression;
    const expressionConstraint_message = new BasicEAttribute();
    expressionConstraint_message.setName("message");
    expressionConstraint_message.setLowerBound(0);
    expressionConstraint_message.setUpperBound(1);
    expressionConstraintClass.getEStructuralFeatures().push(expressionConstraint_message);
    _DDSRPackage.Literals.EXPRESSION_CONSTRAINT__MESSAGE = expressionConstraint_message;
    const invariantClass = new BasicEClass();
    invariantClass.setName("Invariant");
    invariantClass.setAbstract(false);
    invariantClass.setInterface(false);
    this.getEClassifiers().push(invariantClass);
    invariantClass.setEPackage(this);
    _DDSRPackage.Literals.INVARIANT = invariantClass;
    const invariant_language = new BasicEAttribute();
    invariant_language.setName("language");
    invariant_language.setLowerBound(1);
    invariant_language.setUpperBound(1);
    invariantClass.getEStructuralFeatures().push(invariant_language);
    _DDSRPackage.Literals.INVARIANT__LANGUAGE = invariant_language;
    const invariant_expression = new BasicEAttribute();
    invariant_expression.setName("expression");
    invariant_expression.setLowerBound(1);
    invariant_expression.setUpperBound(1);
    invariantClass.getEStructuralFeatures().push(invariant_expression);
    _DDSRPackage.Literals.INVARIANT__EXPRESSION = invariant_expression;
    const invariant_message = new BasicEAttribute();
    invariant_message.setName("message");
    invariant_message.setLowerBound(0);
    invariant_message.setUpperBound(1);
    invariantClass.getEStructuralFeatures().push(invariant_message);
    _DDSRPackage.Literals.INVARIANT__MESSAGE = invariant_message;
    const collectionSizeConstraintClass = new BasicEClass();
    collectionSizeConstraintClass.setName("CollectionSizeConstraint");
    collectionSizeConstraintClass.setAbstract(false);
    collectionSizeConstraintClass.setInterface(false);
    this.getEClassifiers().push(collectionSizeConstraintClass);
    collectionSizeConstraintClass.setEPackage(this);
    _DDSRPackage.Literals.COLLECTION_SIZE_CONSTRAINT = collectionSizeConstraintClass;
    const collectionSizeConstraint_minSize = new BasicEAttribute();
    collectionSizeConstraint_minSize.setName("minSize");
    collectionSizeConstraint_minSize.setLowerBound(0);
    collectionSizeConstraint_minSize.setUpperBound(1);
    collectionSizeConstraintClass.getEStructuralFeatures().push(collectionSizeConstraint_minSize);
    _DDSRPackage.Literals.COLLECTION_SIZE_CONSTRAINT__MIN_SIZE = collectionSizeConstraint_minSize;
    const collectionSizeConstraint_maxSize = new BasicEAttribute();
    collectionSizeConstraint_maxSize.setName("maxSize");
    collectionSizeConstraint_maxSize.setLowerBound(0);
    collectionSizeConstraint_maxSize.setUpperBound(1);
    collectionSizeConstraintClass.getEStructuralFeatures().push(collectionSizeConstraint_maxSize);
    _DDSRPackage.Literals.COLLECTION_SIZE_CONSTRAINT__MAX_SIZE = collectionSizeConstraint_maxSize;
    const serviceExceptionClass = new BasicEClass();
    serviceExceptionClass.setName("ServiceException");
    serviceExceptionClass.setAbstract(false);
    serviceExceptionClass.setInterface(false);
    this.getEClassifiers().push(serviceExceptionClass);
    serviceExceptionClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_EXCEPTION = serviceExceptionClass;
    const serviceException_description = new BasicEAttribute();
    serviceException_description.setName("description");
    serviceException_description.setLowerBound(0);
    serviceException_description.setUpperBound(1);
    serviceExceptionClass.getEStructuralFeatures().push(serviceException_description);
    _DDSRPackage.Literals.SERVICE_EXCEPTION__DESCRIPTION = serviceException_description;
    const serviceException_type = new BasicEAttribute();
    serviceException_type.setName("type");
    serviceException_type.setLowerBound(1);
    serviceException_type.setUpperBound(1);
    serviceExceptionClass.getEStructuralFeatures().push(serviceException_type);
    _DDSRPackage.Literals.SERVICE_EXCEPTION__TYPE = serviceException_type;
    const serviceException_properties = new BasicEReference();
    serviceException_properties.setContainment(true);
    serviceException_properties.setName("properties");
    serviceException_properties.setLowerBound(0);
    serviceException_properties.setUpperBound(-1);
    serviceExceptionClass.getEStructuralFeatures().push(serviceException_properties);
    _DDSRPackage.Literals.SERVICE_EXCEPTION__PROPERTIES = serviceException_properties;
    const serviceInterfaceClass = new BasicEClass();
    serviceInterfaceClass.setName("ServiceInterface");
    serviceInterfaceClass.setAbstract(false);
    serviceInterfaceClass.setInterface(false);
    this.getEClassifiers().push(serviceInterfaceClass);
    serviceInterfaceClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_INTERFACE = serviceInterfaceClass;
    const serviceInterface_description = new BasicEAttribute();
    serviceInterface_description.setName("description");
    serviceInterface_description.setLowerBound(0);
    serviceInterface_description.setUpperBound(1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_description);
    _DDSRPackage.Literals.SERVICE_INTERFACE__DESCRIPTION = serviceInterface_description;
    const serviceInterface_operations = new BasicEReference();
    serviceInterface_operations.setContainment(true);
    serviceInterface_operations.setName("operations");
    serviceInterface_operations.setLowerBound(0);
    serviceInterface_operations.setUpperBound(-1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_operations);
    _DDSRPackage.Literals.SERVICE_INTERFACE__OPERATIONS = serviceInterface_operations;
    const serviceInterface_exceptions = new BasicEReference();
    serviceInterface_exceptions.setContainment(true);
    serviceInterface_exceptions.setName("exceptions");
    serviceInterface_exceptions.setLowerBound(0);
    serviceInterface_exceptions.setUpperBound(-1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_exceptions);
    _DDSRPackage.Literals.SERVICE_INTERFACE__EXCEPTIONS = serviceInterface_exceptions;
    const serviceInterface_invariants = new BasicEReference();
    serviceInterface_invariants.setContainment(true);
    serviceInterface_invariants.setName("invariants");
    serviceInterface_invariants.setLowerBound(0);
    serviceInterface_invariants.setUpperBound(-1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_invariants);
    _DDSRPackage.Literals.SERVICE_INTERFACE__INVARIANTS = serviceInterface_invariants;
    const serviceInterface_status = new BasicEAttribute();
    serviceInterface_status.setName("status");
    serviceInterface_status.setLowerBound(1);
    serviceInterface_status.setUpperBound(1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_status);
    _DDSRPackage.Literals.SERVICE_INTERFACE__STATUS = serviceInterface_status;
    const serviceInterface_deprecationReason = new BasicEAttribute();
    serviceInterface_deprecationReason.setName("deprecationReason");
    serviceInterface_deprecationReason.setLowerBound(0);
    serviceInterface_deprecationReason.setUpperBound(1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_deprecationReason);
    _DDSRPackage.Literals.SERVICE_INTERFACE__DEPRECATION_REASON = serviceInterface_deprecationReason;
    const serviceInterface_addedBy = new BasicEAttribute();
    serviceInterface_addedBy.setName("addedBy");
    serviceInterface_addedBy.setLowerBound(0);
    serviceInterface_addedBy.setUpperBound(1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_addedBy);
    _DDSRPackage.Literals.SERVICE_INTERFACE__ADDED_BY = serviceInterface_addedBy;
    const serviceInterface_deprecatedBy = new BasicEAttribute();
    serviceInterface_deprecatedBy.setName("deprecatedBy");
    serviceInterface_deprecatedBy.setLowerBound(0);
    serviceInterface_deprecatedBy.setUpperBound(1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_deprecatedBy);
    _DDSRPackage.Literals.SERVICE_INTERFACE__DEPRECATED_BY = serviceInterface_deprecatedBy;
    const serviceInterface_replacedBy = new BasicEReference();
    serviceInterface_replacedBy.setContainment(false);
    serviceInterface_replacedBy.setName("replacedBy");
    serviceInterface_replacedBy.setLowerBound(0);
    serviceInterface_replacedBy.setUpperBound(1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_replacedBy);
    _DDSRPackage.Literals.SERVICE_INTERFACE__REPLACED_BY = serviceInterface_replacedBy;
    const serviceInterface_updatePolicy = new BasicEAttribute();
    serviceInterface_updatePolicy.setName("updatePolicy");
    serviceInterface_updatePolicy.setLowerBound(1);
    serviceInterface_updatePolicy.setUpperBound(1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_updatePolicy);
    _DDSRPackage.Literals.SERVICE_INTERFACE__UPDATE_POLICY = serviceInterface_updatePolicy;
    const serviceInterface_security = new BasicEReference();
    serviceInterface_security.setContainment(true);
    serviceInterface_security.setName("security");
    serviceInterface_security.setLowerBound(0);
    serviceInterface_security.setUpperBound(1);
    serviceInterfaceClass.getEStructuralFeatures().push(serviceInterface_security);
    _DDSRPackage.Literals.SERVICE_INTERFACE__SECURITY = serviceInterface_security;
    const lifecycleHookClass = new BasicEClass();
    lifecycleHookClass.setName("LifecycleHook");
    lifecycleHookClass.setAbstract(false);
    lifecycleHookClass.setInterface(false);
    this.getEClassifiers().push(lifecycleHookClass);
    lifecycleHookClass.setEPackage(this);
    _DDSRPackage.Literals.LIFECYCLE_HOOK = lifecycleHookClass;
    const lifecycleHook_kind = new BasicEAttribute();
    lifecycleHook_kind.setName("kind");
    lifecycleHook_kind.setLowerBound(1);
    lifecycleHook_kind.setUpperBound(1);
    lifecycleHookClass.getEStructuralFeatures().push(lifecycleHook_kind);
    _DDSRPackage.Literals.LIFECYCLE_HOOK__KIND = lifecycleHook_kind;
    const lifecycleHook_parameter = new BasicEAttribute();
    lifecycleHook_parameter.setName("parameter");
    lifecycleHook_parameter.setLowerBound(0);
    lifecycleHook_parameter.setUpperBound(1);
    lifecycleHookClass.getEStructuralFeatures().push(lifecycleHook_parameter);
    _DDSRPackage.Literals.LIFECYCLE_HOOK__PARAMETER = lifecycleHook_parameter;
    const referenceBindingClass = new BasicEClass();
    referenceBindingClass.setName("ReferenceBinding");
    referenceBindingClass.setAbstract(false);
    referenceBindingClass.setInterface(false);
    this.getEClassifiers().push(referenceBindingClass);
    referenceBindingClass.setEPackage(this);
    _DDSRPackage.Literals.REFERENCE_BINDING = referenceBindingClass;
    const referenceBinding_kind = new BasicEAttribute();
    referenceBinding_kind.setName("kind");
    referenceBinding_kind.setLowerBound(1);
    referenceBinding_kind.setUpperBound(1);
    referenceBindingClass.getEStructuralFeatures().push(referenceBinding_kind);
    _DDSRPackage.Literals.REFERENCE_BINDING__KIND = referenceBinding_kind;
    const referenceBinding_fieldOption = new BasicEAttribute();
    referenceBinding_fieldOption.setName("fieldOption");
    referenceBinding_fieldOption.setLowerBound(0);
    referenceBinding_fieldOption.setUpperBound(1);
    referenceBindingClass.getEStructuralFeatures().push(referenceBinding_fieldOption);
    _DDSRPackage.Literals.REFERENCE_BINDING__FIELD_OPTION = referenceBinding_fieldOption;
    const componentReferenceClass = new BasicEClass();
    componentReferenceClass.setName("ComponentReference");
    componentReferenceClass.setAbstract(false);
    componentReferenceClass.setInterface(false);
    this.getEClassifiers().push(componentReferenceClass);
    componentReferenceClass.setEPackage(this);
    _DDSRPackage.Literals.COMPONENT_REFERENCE = componentReferenceClass;
    const componentReference_interfaceName = new BasicEAttribute();
    componentReference_interfaceName.setName("interfaceName");
    componentReference_interfaceName.setLowerBound(1);
    componentReference_interfaceName.setUpperBound(1);
    componentReferenceClass.getEStructuralFeatures().push(componentReference_interfaceName);
    _DDSRPackage.Literals.COMPONENT_REFERENCE__INTERFACE_NAME = componentReference_interfaceName;
    const componentReference_cardinality = new BasicEAttribute();
    componentReference_cardinality.setName("cardinality");
    componentReference_cardinality.setLowerBound(1);
    componentReference_cardinality.setUpperBound(1);
    componentReferenceClass.getEStructuralFeatures().push(componentReference_cardinality);
    _DDSRPackage.Literals.COMPONENT_REFERENCE__CARDINALITY = componentReference_cardinality;
    const componentReference_policy = new BasicEAttribute();
    componentReference_policy.setName("policy");
    componentReference_policy.setLowerBound(1);
    componentReference_policy.setUpperBound(1);
    componentReferenceClass.getEStructuralFeatures().push(componentReference_policy);
    _DDSRPackage.Literals.COMPONENT_REFERENCE__POLICY = componentReference_policy;
    const componentReference_policyOption = new BasicEAttribute();
    componentReference_policyOption.setName("policyOption");
    componentReference_policyOption.setLowerBound(1);
    componentReference_policyOption.setUpperBound(1);
    componentReferenceClass.getEStructuralFeatures().push(componentReference_policyOption);
    _DDSRPackage.Literals.COMPONENT_REFERENCE__POLICY_OPTION = componentReference_policyOption;
    const componentReference_target = new BasicEAttribute();
    componentReference_target.setName("target");
    componentReference_target.setLowerBound(0);
    componentReference_target.setUpperBound(1);
    componentReferenceClass.getEStructuralFeatures().push(componentReference_target);
    _DDSRPackage.Literals.COMPONENT_REFERENCE__TARGET = componentReference_target;
    const componentReference_scope = new BasicEAttribute();
    componentReference_scope.setName("scope");
    componentReference_scope.setLowerBound(1);
    componentReference_scope.setUpperBound(1);
    componentReferenceClass.getEStructuralFeatures().push(componentReference_scope);
    _DDSRPackage.Literals.COMPONENT_REFERENCE__SCOPE = componentReference_scope;
    const componentReference_collectionType = new BasicEAttribute();
    componentReference_collectionType.setName("collectionType");
    componentReference_collectionType.setLowerBound(0);
    componentReference_collectionType.setUpperBound(1);
    componentReferenceClass.getEStructuralFeatures().push(componentReference_collectionType);
    _DDSRPackage.Literals.COMPONENT_REFERENCE__COLLECTION_TYPE = componentReference_collectionType;
    const componentReference_parameter = new BasicEAttribute();
    componentReference_parameter.setName("parameter");
    componentReference_parameter.setLowerBound(0);
    componentReference_parameter.setUpperBound(1);
    componentReferenceClass.getEStructuralFeatures().push(componentReference_parameter);
    _DDSRPackage.Literals.COMPONENT_REFERENCE__PARAMETER = componentReference_parameter;
    const componentReference_bindings = new BasicEReference();
    componentReference_bindings.setContainment(true);
    componentReference_bindings.setName("bindings");
    componentReference_bindings.setLowerBound(0);
    componentReference_bindings.setUpperBound(-1);
    componentReferenceClass.getEStructuralFeatures().push(componentReference_bindings);
    _DDSRPackage.Literals.COMPONENT_REFERENCE__BINDINGS = componentReference_bindings;
    const componentDescriptionClass = new BasicEClass();
    componentDescriptionClass.setName("ComponentDescription");
    componentDescriptionClass.setAbstract(false);
    componentDescriptionClass.setInterface(false);
    this.getEClassifiers().push(componentDescriptionClass);
    componentDescriptionClass.setEPackage(this);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION = componentDescriptionClass;
    const componentDescription_factory = new BasicEAttribute();
    componentDescription_factory.setName("factory");
    componentDescription_factory.setLowerBound(0);
    componentDescription_factory.setUpperBound(1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_factory);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__FACTORY = componentDescription_factory;
    const componentDescription_scope = new BasicEAttribute();
    componentDescription_scope.setName("scope");
    componentDescription_scope.setLowerBound(1);
    componentDescription_scope.setUpperBound(1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_scope);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__SCOPE = componentDescription_scope;
    const componentDescription_implementationId = new BasicEAttribute();
    componentDescription_implementationId.setName("implementationId");
    componentDescription_implementationId.setLowerBound(1);
    componentDescription_implementationId.setUpperBound(1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_implementationId);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__IMPLEMENTATION_ID = componentDescription_implementationId;
    const componentDescription_defaultEnabled = new BasicEAttribute();
    componentDescription_defaultEnabled.setName("defaultEnabled");
    componentDescription_defaultEnabled.setLowerBound(1);
    componentDescription_defaultEnabled.setUpperBound(1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_defaultEnabled);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__DEFAULT_ENABLED = componentDescription_defaultEnabled;
    const componentDescription_immediate = new BasicEAttribute();
    componentDescription_immediate.setName("immediate");
    componentDescription_immediate.setLowerBound(1);
    componentDescription_immediate.setUpperBound(1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_immediate);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__IMMEDIATE = componentDescription_immediate;
    const componentDescription_configurationPolicy = new BasicEAttribute();
    componentDescription_configurationPolicy.setName("configurationPolicy");
    componentDescription_configurationPolicy.setLowerBound(1);
    componentDescription_configurationPolicy.setUpperBound(1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_configurationPolicy);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__CONFIGURATION_POLICY = componentDescription_configurationPolicy;
    const componentDescription_configurationPid = new BasicEAttribute();
    componentDescription_configurationPid.setName("configurationPid");
    componentDescription_configurationPid.setLowerBound(0);
    componentDescription_configurationPid.setUpperBound(-1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_configurationPid);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__CONFIGURATION_PID = componentDescription_configurationPid;
    const componentDescription_serviceInterfaces = new BasicEReference();
    componentDescription_serviceInterfaces.setContainment(false);
    componentDescription_serviceInterfaces.setName("serviceInterfaces");
    componentDescription_serviceInterfaces.setLowerBound(0);
    componentDescription_serviceInterfaces.setUpperBound(-1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_serviceInterfaces);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__SERVICE_INTERFACES = componentDescription_serviceInterfaces;
    const componentDescription_properties = new BasicEReference();
    componentDescription_properties.setContainment(true);
    componentDescription_properties.setName("properties");
    componentDescription_properties.setLowerBound(0);
    componentDescription_properties.setUpperBound(-1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_properties);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__PROPERTIES = componentDescription_properties;
    const componentDescription_factoryProperties = new BasicEReference();
    componentDescription_factoryProperties.setContainment(true);
    componentDescription_factoryProperties.setName("factoryProperties");
    componentDescription_factoryProperties.setLowerBound(0);
    componentDescription_factoryProperties.setUpperBound(-1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_factoryProperties);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__FACTORY_PROPERTIES = componentDescription_factoryProperties;
    const componentDescription_references = new BasicEReference();
    componentDescription_references.setContainment(true);
    componentDescription_references.setName("references");
    componentDescription_references.setLowerBound(0);
    componentDescription_references.setUpperBound(-1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_references);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__REFERENCES = componentDescription_references;
    const componentDescription_lifecycleHooks = new BasicEReference();
    componentDescription_lifecycleHooks.setContainment(true);
    componentDescription_lifecycleHooks.setName("lifecycleHooks");
    componentDescription_lifecycleHooks.setLowerBound(0);
    componentDescription_lifecycleHooks.setUpperBound(-1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_lifecycleHooks);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__LIFECYCLE_HOOKS = componentDescription_lifecycleHooks;
    const componentDescription_provider = new BasicEReference();
    componentDescription_provider.setContainment(false);
    componentDescription_provider.setName("provider");
    componentDescription_provider.setLowerBound(0);
    componentDescription_provider.setUpperBound(1);
    componentDescriptionClass.getEStructuralFeatures().push(componentDescription_provider);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__PROVIDER = componentDescription_provider;
    const serviceProviderClass = new BasicEClass();
    serviceProviderClass.setName("ServiceProvider");
    serviceProviderClass.setAbstract(false);
    serviceProviderClass.setInterface(false);
    this.getEClassifiers().push(serviceProviderClass);
    serviceProviderClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_PROVIDER = serviceProviderClass;
    const serviceProvider_symbolicName = new BasicEAttribute();
    serviceProvider_symbolicName.setName("symbolicName");
    serviceProvider_symbolicName.setLowerBound(1);
    serviceProvider_symbolicName.setUpperBound(1);
    serviceProviderClass.getEStructuralFeatures().push(serviceProvider_symbolicName);
    _DDSRPackage.Literals.SERVICE_PROVIDER__SYMBOLIC_NAME = serviceProvider_symbolicName;
    const serviceProvider_descriptions = new BasicEReference();
    serviceProvider_descriptions.setContainment(true);
    serviceProvider_descriptions.setName("descriptions");
    serviceProvider_descriptions.setLowerBound(0);
    serviceProvider_descriptions.setUpperBound(-1);
    serviceProviderClass.getEStructuralFeatures().push(serviceProvider_descriptions);
    _DDSRPackage.Literals.SERVICE_PROVIDER__DESCRIPTIONS = serviceProvider_descriptions;
    const serviceProvider_implementations = new BasicEReference();
    serviceProvider_implementations.setContainment(true);
    serviceProvider_implementations.setName("implementations");
    serviceProvider_implementations.setLowerBound(0);
    serviceProvider_implementations.setUpperBound(-1);
    serviceProviderClass.getEStructuralFeatures().push(serviceProvider_implementations);
    _DDSRPackage.Literals.SERVICE_PROVIDER__IMPLEMENTATIONS = serviceProvider_implementations;
    const serviceImplementationClass = new BasicEClass();
    serviceImplementationClass.setName("ServiceImplementation");
    serviceImplementationClass.setAbstract(false);
    serviceImplementationClass.setInterface(false);
    this.getEClassifiers().push(serviceImplementationClass);
    serviceImplementationClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION = serviceImplementationClass;
    const serviceImplementation_description = new BasicEAttribute();
    serviceImplementation_description.setName("description");
    serviceImplementation_description.setLowerBound(0);
    serviceImplementation_description.setUpperBound(1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_description);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__DESCRIPTION = serviceImplementation_description;
    const serviceImplementation_implementationId = new BasicEAttribute();
    serviceImplementation_implementationId.setName("implementationId");
    serviceImplementation_implementationId.setLowerBound(1);
    serviceImplementation_implementationId.setUpperBound(1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_implementationId);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__IMPLEMENTATION_ID = serviceImplementation_implementationId;
    const serviceImplementation_serviceInterfaces = new BasicEReference();
    serviceImplementation_serviceInterfaces.setContainment(false);
    serviceImplementation_serviceInterfaces.setName("serviceInterfaces");
    serviceImplementation_serviceInterfaces.setLowerBound(1);
    serviceImplementation_serviceInterfaces.setUpperBound(-1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_serviceInterfaces);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__SERVICE_INTERFACES = serviceImplementation_serviceInterfaces;
    const serviceImplementation_flavors = new BasicEReference();
    serviceImplementation_flavors.setContainment(true);
    serviceImplementation_flavors.setName("flavors");
    serviceImplementation_flavors.setLowerBound(0);
    serviceImplementation_flavors.setUpperBound(-1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_flavors);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__FLAVORS = serviceImplementation_flavors;
    const serviceImplementation_properties = new BasicEReference();
    serviceImplementation_properties.setContainment(true);
    serviceImplementation_properties.setName("properties");
    serviceImplementation_properties.setLowerBound(0);
    serviceImplementation_properties.setUpperBound(-1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_properties);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__PROPERTIES = serviceImplementation_properties;
    const serviceImplementation_componentDescription = new BasicEReference();
    serviceImplementation_componentDescription.setContainment(false);
    serviceImplementation_componentDescription.setName("componentDescription");
    serviceImplementation_componentDescription.setLowerBound(0);
    serviceImplementation_componentDescription.setUpperBound(1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_componentDescription);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__COMPONENT_DESCRIPTION = serviceImplementation_componentDescription;
    const serviceImplementation_updatePolicy = new BasicEAttribute();
    serviceImplementation_updatePolicy.setName("updatePolicy");
    serviceImplementation_updatePolicy.setLowerBound(1);
    serviceImplementation_updatePolicy.setUpperBound(1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_updatePolicy);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__UPDATE_POLICY = serviceImplementation_updatePolicy;
    const serviceImplementation_replaces = new BasicEReference();
    serviceImplementation_replaces.setContainment(false);
    serviceImplementation_replaces.setName("replaces");
    serviceImplementation_replaces.setLowerBound(0);
    serviceImplementation_replaces.setUpperBound(1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_replaces);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__REPLACES = serviceImplementation_replaces;
    const serviceImplementation_cutoverGraceMillis = new BasicEAttribute();
    serviceImplementation_cutoverGraceMillis.setName("cutoverGraceMillis");
    serviceImplementation_cutoverGraceMillis.setLowerBound(0);
    serviceImplementation_cutoverGraceMillis.setUpperBound(1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_cutoverGraceMillis);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__CUTOVER_GRACE_MILLIS = serviceImplementation_cutoverGraceMillis;
    const serviceImplementation_capabilities = new BasicEReference();
    serviceImplementation_capabilities.setContainment(true);
    serviceImplementation_capabilities.setName("capabilities");
    serviceImplementation_capabilities.setLowerBound(0);
    serviceImplementation_capabilities.setUpperBound(-1);
    serviceImplementationClass.getEStructuralFeatures().push(serviceImplementation_capabilities);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__CAPABILITIES = serviceImplementation_capabilities;
    const serviceFlavorClass = new BasicEClass();
    serviceFlavorClass.setName("ServiceFlavor");
    serviceFlavorClass.setAbstract(true);
    serviceFlavorClass.setInterface(false);
    this.getEClassifiers().push(serviceFlavorClass);
    serviceFlavorClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_FLAVOR = serviceFlavorClass;
    const serviceFlavor_kind = new BasicEAttribute();
    serviceFlavor_kind.setName("kind");
    serviceFlavor_kind.setLowerBound(1);
    serviceFlavor_kind.setUpperBound(1);
    serviceFlavorClass.getEStructuralFeatures().push(serviceFlavor_kind);
    _DDSRPackage.Literals.SERVICE_FLAVOR__KIND = serviceFlavor_kind;
    const serviceFlavor_operationFlavors = new BasicEReference();
    serviceFlavor_operationFlavors.setContainment(true);
    serviceFlavor_operationFlavors.setName("operationFlavors");
    serviceFlavor_operationFlavors.setLowerBound(0);
    serviceFlavor_operationFlavors.setUpperBound(-1);
    serviceFlavorClass.getEStructuralFeatures().push(serviceFlavor_operationFlavors);
    _DDSRPackage.Literals.SERVICE_FLAVOR__OPERATION_FLAVORS = serviceFlavor_operationFlavors;
    const serviceFlavor_capabilities = new BasicEReference();
    serviceFlavor_capabilities.setContainment(true);
    serviceFlavor_capabilities.setName("capabilities");
    serviceFlavor_capabilities.setLowerBound(0);
    serviceFlavor_capabilities.setUpperBound(-1);
    serviceFlavorClass.getEStructuralFeatures().push(serviceFlavor_capabilities);
    _DDSRPackage.Literals.SERVICE_FLAVOR__CAPABILITIES = serviceFlavor_capabilities;
    const serviceFlavor_securitySchemes = new BasicEReference();
    serviceFlavor_securitySchemes.setContainment(true);
    serviceFlavor_securitySchemes.setName("securitySchemes");
    serviceFlavor_securitySchemes.setLowerBound(0);
    serviceFlavor_securitySchemes.setUpperBound(-1);
    serviceFlavorClass.getEStructuralFeatures().push(serviceFlavor_securitySchemes);
    _DDSRPackage.Literals.SERVICE_FLAVOR__SECURITY_SCHEMES = serviceFlavor_securitySchemes;
    const restFlavorClass = new BasicEClass();
    restFlavorClass.setName("RestFlavor");
    restFlavorClass.setAbstract(false);
    restFlavorClass.setInterface(false);
    this.getEClassifiers().push(restFlavorClass);
    restFlavorClass.setEPackage(this);
    _DDSRPackage.Literals.REST_FLAVOR = restFlavorClass;
    const restFlavor_host = new BasicEAttribute();
    restFlavor_host.setName("host");
    restFlavor_host.setLowerBound(0);
    restFlavor_host.setUpperBound(1);
    restFlavorClass.getEStructuralFeatures().push(restFlavor_host);
    _DDSRPackage.Literals.REST_FLAVOR__HOST = restFlavor_host;
    const restFlavor_basePath = new BasicEAttribute();
    restFlavor_basePath.setName("basePath");
    restFlavor_basePath.setLowerBound(1);
    restFlavor_basePath.setUpperBound(1);
    restFlavorClass.getEStructuralFeatures().push(restFlavor_basePath);
    _DDSRPackage.Literals.REST_FLAVOR__BASE_PATH = restFlavor_basePath;
    const restFlavor_contentTypes = new BasicEAttribute();
    restFlavor_contentTypes.setName("contentTypes");
    restFlavor_contentTypes.setLowerBound(0);
    restFlavor_contentTypes.setUpperBound(-1);
    restFlavorClass.getEStructuralFeatures().push(restFlavor_contentTypes);
    _DDSRPackage.Literals.REST_FLAVOR__CONTENT_TYPES = restFlavor_contentTypes;
    const mqttFlavorClass = new BasicEClass();
    mqttFlavorClass.setName("MqttFlavor");
    mqttFlavorClass.setAbstract(false);
    mqttFlavorClass.setInterface(false);
    this.getEClassifiers().push(mqttFlavorClass);
    mqttFlavorClass.setEPackage(this);
    _DDSRPackage.Literals.MQTT_FLAVOR = mqttFlavorClass;
    const mqttFlavor_brokers = new BasicEAttribute();
    mqttFlavor_brokers.setName("brokers");
    mqttFlavor_brokers.setLowerBound(1);
    mqttFlavor_brokers.setUpperBound(-1);
    mqttFlavorClass.getEStructuralFeatures().push(mqttFlavor_brokers);
    _DDSRPackage.Literals.MQTT_FLAVOR__BROKERS = mqttFlavor_brokers;
    const mqttFlavor_requestTopic = new BasicEAttribute();
    mqttFlavor_requestTopic.setName("requestTopic");
    mqttFlavor_requestTopic.setLowerBound(1);
    mqttFlavor_requestTopic.setUpperBound(1);
    mqttFlavorClass.getEStructuralFeatures().push(mqttFlavor_requestTopic);
    _DDSRPackage.Literals.MQTT_FLAVOR__REQUEST_TOPIC = mqttFlavor_requestTopic;
    const mqttFlavor_responseTopic = new BasicEAttribute();
    mqttFlavor_responseTopic.setName("responseTopic");
    mqttFlavor_responseTopic.setLowerBound(0);
    mqttFlavor_responseTopic.setUpperBound(1);
    mqttFlavorClass.getEStructuralFeatures().push(mqttFlavor_responseTopic);
    _DDSRPackage.Literals.MQTT_FLAVOR__RESPONSE_TOPIC = mqttFlavor_responseTopic;
    const mqttFlavor_defaultQos = new BasicEAttribute();
    mqttFlavor_defaultQos.setName("defaultQos");
    mqttFlavor_defaultQos.setLowerBound(1);
    mqttFlavor_defaultQos.setUpperBound(1);
    mqttFlavorClass.getEStructuralFeatures().push(mqttFlavor_defaultQos);
    _DDSRPackage.Literals.MQTT_FLAVOR__DEFAULT_QOS = mqttFlavor_defaultQos;
    const mqttFlavor_defaultRetained = new BasicEAttribute();
    mqttFlavor_defaultRetained.setName("defaultRetained");
    mqttFlavor_defaultRetained.setLowerBound(1);
    mqttFlavor_defaultRetained.setUpperBound(1);
    mqttFlavorClass.getEStructuralFeatures().push(mqttFlavor_defaultRetained);
    _DDSRPackage.Literals.MQTT_FLAVOR__DEFAULT_RETAINED = mqttFlavor_defaultRetained;
    const serviceOperationFlavorClass = new BasicEClass();
    serviceOperationFlavorClass.setName("ServiceOperationFlavor");
    serviceOperationFlavorClass.setAbstract(true);
    serviceOperationFlavorClass.setInterface(false);
    this.getEClassifiers().push(serviceOperationFlavorClass);
    serviceOperationFlavorClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR = serviceOperationFlavorClass;
    const serviceOperationFlavor_operation = new BasicEReference();
    serviceOperationFlavor_operation.setContainment(false);
    serviceOperationFlavor_operation.setName("operation");
    serviceOperationFlavor_operation.setLowerBound(1);
    serviceOperationFlavor_operation.setUpperBound(1);
    serviceOperationFlavorClass.getEStructuralFeatures().push(serviceOperationFlavor_operation);
    _DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR__OPERATION = serviceOperationFlavor_operation;
    const serviceOperationFlavor_consumes = new BasicEAttribute();
    serviceOperationFlavor_consumes.setName("consumes");
    serviceOperationFlavor_consumes.setLowerBound(0);
    serviceOperationFlavor_consumes.setUpperBound(-1);
    serviceOperationFlavorClass.getEStructuralFeatures().push(serviceOperationFlavor_consumes);
    _DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR__CONSUMES = serviceOperationFlavor_consumes;
    const serviceOperationFlavor_produces = new BasicEAttribute();
    serviceOperationFlavor_produces.setName("produces");
    serviceOperationFlavor_produces.setLowerBound(0);
    serviceOperationFlavor_produces.setUpperBound(-1);
    serviceOperationFlavorClass.getEStructuralFeatures().push(serviceOperationFlavor_produces);
    _DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR__PRODUCES = serviceOperationFlavor_produces;
    const restOperationFlavorClass = new BasicEClass();
    restOperationFlavorClass.setName("RestOperationFlavor");
    restOperationFlavorClass.setAbstract(false);
    restOperationFlavorClass.setInterface(false);
    this.getEClassifiers().push(restOperationFlavorClass);
    restOperationFlavorClass.setEPackage(this);
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR = restOperationFlavorClass;
    const restOperationFlavor_method = new BasicEAttribute();
    restOperationFlavor_method.setName("method");
    restOperationFlavor_method.setLowerBound(1);
    restOperationFlavor_method.setUpperBound(1);
    restOperationFlavorClass.getEStructuralFeatures().push(restOperationFlavor_method);
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR__METHOD = restOperationFlavor_method;
    const restOperationFlavor_path = new BasicEAttribute();
    restOperationFlavor_path.setName("path");
    restOperationFlavor_path.setLowerBound(0);
    restOperationFlavor_path.setUpperBound(1);
    restOperationFlavorClass.getEStructuralFeatures().push(restOperationFlavor_path);
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR__PATH = restOperationFlavor_path;
    const restOperationFlavor_returnCodes = new BasicEAttribute();
    restOperationFlavor_returnCodes.setName("returnCodes");
    restOperationFlavor_returnCodes.setLowerBound(0);
    restOperationFlavor_returnCodes.setUpperBound(-1);
    restOperationFlavorClass.getEStructuralFeatures().push(restOperationFlavor_returnCodes);
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR__RETURN_CODES = restOperationFlavor_returnCodes;
    const restOperationFlavor_parameterBindings = new BasicEReference();
    restOperationFlavor_parameterBindings.setContainment(true);
    restOperationFlavor_parameterBindings.setName("parameterBindings");
    restOperationFlavor_parameterBindings.setLowerBound(0);
    restOperationFlavor_parameterBindings.setUpperBound(-1);
    restOperationFlavorClass.getEStructuralFeatures().push(restOperationFlavor_parameterBindings);
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR__PARAMETER_BINDINGS = restOperationFlavor_parameterBindings;
    const restOperationFlavor_exceptionBindings = new BasicEReference();
    restOperationFlavor_exceptionBindings.setContainment(true);
    restOperationFlavor_exceptionBindings.setName("exceptionBindings");
    restOperationFlavor_exceptionBindings.setLowerBound(0);
    restOperationFlavor_exceptionBindings.setUpperBound(-1);
    restOperationFlavorClass.getEStructuralFeatures().push(restOperationFlavor_exceptionBindings);
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR__EXCEPTION_BINDINGS = restOperationFlavor_exceptionBindings;
    const restParameterBindingClass = new BasicEClass();
    restParameterBindingClass.setName("RestParameterBinding");
    restParameterBindingClass.setAbstract(false);
    restParameterBindingClass.setInterface(false);
    this.getEClassifiers().push(restParameterBindingClass);
    restParameterBindingClass.setEPackage(this);
    _DDSRPackage.Literals.REST_PARAMETER_BINDING = restParameterBindingClass;
    const restParameterBinding_parameter = new BasicEReference();
    restParameterBinding_parameter.setContainment(false);
    restParameterBinding_parameter.setName("parameter");
    restParameterBinding_parameter.setLowerBound(1);
    restParameterBinding_parameter.setUpperBound(1);
    restParameterBindingClass.getEStructuralFeatures().push(restParameterBinding_parameter);
    _DDSRPackage.Literals.REST_PARAMETER_BINDING__PARAMETER = restParameterBinding_parameter;
    const restParameterBinding_binding = new BasicEAttribute();
    restParameterBinding_binding.setName("binding");
    restParameterBinding_binding.setLowerBound(1);
    restParameterBinding_binding.setUpperBound(1);
    restParameterBindingClass.getEStructuralFeatures().push(restParameterBinding_binding);
    _DDSRPackage.Literals.REST_PARAMETER_BINDING__BINDING = restParameterBinding_binding;
    const restParameterBinding_wireName = new BasicEAttribute();
    restParameterBinding_wireName.setName("wireName");
    restParameterBinding_wireName.setLowerBound(0);
    restParameterBinding_wireName.setUpperBound(1);
    restParameterBindingClass.getEStructuralFeatures().push(restParameterBinding_wireName);
    _DDSRPackage.Literals.REST_PARAMETER_BINDING__WIRE_NAME = restParameterBinding_wireName;
    const restExceptionBindingClass = new BasicEClass();
    restExceptionBindingClass.setName("RestExceptionBinding");
    restExceptionBindingClass.setAbstract(false);
    restExceptionBindingClass.setInterface(false);
    this.getEClassifiers().push(restExceptionBindingClass);
    restExceptionBindingClass.setEPackage(this);
    _DDSRPackage.Literals.REST_EXCEPTION_BINDING = restExceptionBindingClass;
    const restExceptionBinding_exception = new BasicEReference();
    restExceptionBinding_exception.setContainment(false);
    restExceptionBinding_exception.setName("exception");
    restExceptionBinding_exception.setLowerBound(1);
    restExceptionBinding_exception.setUpperBound(1);
    restExceptionBindingClass.getEStructuralFeatures().push(restExceptionBinding_exception);
    _DDSRPackage.Literals.REST_EXCEPTION_BINDING__EXCEPTION = restExceptionBinding_exception;
    const restExceptionBinding_status = new BasicEAttribute();
    restExceptionBinding_status.setName("status");
    restExceptionBinding_status.setLowerBound(1);
    restExceptionBinding_status.setUpperBound(1);
    restExceptionBindingClass.getEStructuralFeatures().push(restExceptionBinding_status);
    _DDSRPackage.Literals.REST_EXCEPTION_BINDING__STATUS = restExceptionBinding_status;
    const mqttOperationFlavorClass = new BasicEClass();
    mqttOperationFlavorClass.setName("MqttOperationFlavor");
    mqttOperationFlavorClass.setAbstract(false);
    mqttOperationFlavorClass.setInterface(false);
    this.getEClassifiers().push(mqttOperationFlavorClass);
    mqttOperationFlavorClass.setEPackage(this);
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR = mqttOperationFlavorClass;
    const mqttOperationFlavor_requestTopic = new BasicEAttribute();
    mqttOperationFlavor_requestTopic.setName("requestTopic");
    mqttOperationFlavor_requestTopic.setLowerBound(0);
    mqttOperationFlavor_requestTopic.setUpperBound(1);
    mqttOperationFlavorClass.getEStructuralFeatures().push(mqttOperationFlavor_requestTopic);
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__REQUEST_TOPIC = mqttOperationFlavor_requestTopic;
    const mqttOperationFlavor_responseTopic = new BasicEAttribute();
    mqttOperationFlavor_responseTopic.setName("responseTopic");
    mqttOperationFlavor_responseTopic.setLowerBound(0);
    mqttOperationFlavor_responseTopic.setUpperBound(1);
    mqttOperationFlavorClass.getEStructuralFeatures().push(mqttOperationFlavor_responseTopic);
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__RESPONSE_TOPIC = mqttOperationFlavor_responseTopic;
    const mqttOperationFlavor_qos = new BasicEAttribute();
    mqttOperationFlavor_qos.setName("qos");
    mqttOperationFlavor_qos.setLowerBound(0);
    mqttOperationFlavor_qos.setUpperBound(1);
    mqttOperationFlavorClass.getEStructuralFeatures().push(mqttOperationFlavor_qos);
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__QOS = mqttOperationFlavor_qos;
    const mqttOperationFlavor_retained = new BasicEAttribute();
    mqttOperationFlavor_retained.setName("retained");
    mqttOperationFlavor_retained.setLowerBound(0);
    mqttOperationFlavor_retained.setUpperBound(1);
    mqttOperationFlavorClass.getEStructuralFeatures().push(mqttOperationFlavor_retained);
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__RETAINED = mqttOperationFlavor_retained;
    const mqttOperationFlavor_correlation = new BasicEAttribute();
    mqttOperationFlavor_correlation.setName("correlation");
    mqttOperationFlavor_correlation.setLowerBound(1);
    mqttOperationFlavor_correlation.setUpperBound(1);
    mqttOperationFlavorClass.getEStructuralFeatures().push(mqttOperationFlavor_correlation);
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__CORRELATION = mqttOperationFlavor_correlation;
    const mqttOperationFlavor_returnPath = new BasicEAttribute();
    mqttOperationFlavor_returnPath.setName("returnPath");
    mqttOperationFlavor_returnPath.setLowerBound(0);
    mqttOperationFlavor_returnPath.setUpperBound(1);
    mqttOperationFlavorClass.getEStructuralFeatures().push(mqttOperationFlavor_returnPath);
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__RETURN_PATH = mqttOperationFlavor_returnPath;
    const securityRequirementClass = new BasicEClass();
    securityRequirementClass.setName("SecurityRequirement");
    securityRequirementClass.setAbstract(false);
    securityRequirementClass.setInterface(false);
    this.getEClassifiers().push(securityRequirementClass);
    securityRequirementClass.setEPackage(this);
    _DDSRPackage.Literals.SECURITY_REQUIREMENT = securityRequirementClass;
    const securityRequirement_authenticated = new BasicEAttribute();
    securityRequirement_authenticated.setName("authenticated");
    securityRequirement_authenticated.setLowerBound(0);
    securityRequirement_authenticated.setUpperBound(1);
    securityRequirementClass.getEStructuralFeatures().push(securityRequirement_authenticated);
    _DDSRPackage.Literals.SECURITY_REQUIREMENT__AUTHENTICATED = securityRequirement_authenticated;
    const securityRequirement_scopes = new BasicEAttribute();
    securityRequirement_scopes.setName("scopes");
    securityRequirement_scopes.setLowerBound(0);
    securityRequirement_scopes.setUpperBound(-1);
    securityRequirementClass.getEStructuralFeatures().push(securityRequirement_scopes);
    _DDSRPackage.Literals.SECURITY_REQUIREMENT__SCOPES = securityRequirement_scopes;
    const securitySchemeClass = new BasicEClass();
    securitySchemeClass.setName("SecurityScheme");
    securitySchemeClass.setAbstract(true);
    securitySchemeClass.setInterface(false);
    this.getEClassifiers().push(securitySchemeClass);
    securitySchemeClass.setEPackage(this);
    _DDSRPackage.Literals.SECURITY_SCHEME = securitySchemeClass;
    const securityScheme_kind = new BasicEAttribute();
    securityScheme_kind.setName("kind");
    securityScheme_kind.setLowerBound(1);
    securityScheme_kind.setUpperBound(1);
    securitySchemeClass.getEStructuralFeatures().push(securityScheme_kind);
    _DDSRPackage.Literals.SECURITY_SCHEME__KIND = securityScheme_kind;
    const bearerTokenSchemeClass = new BasicEClass();
    bearerTokenSchemeClass.setName("BearerTokenScheme");
    bearerTokenSchemeClass.setAbstract(false);
    bearerTokenSchemeClass.setInterface(false);
    this.getEClassifiers().push(bearerTokenSchemeClass);
    bearerTokenSchemeClass.setEPackage(this);
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME = bearerTokenSchemeClass;
    const bearerTokenScheme_issuer = new BasicEAttribute();
    bearerTokenScheme_issuer.setName("issuer");
    bearerTokenScheme_issuer.setLowerBound(1);
    bearerTokenScheme_issuer.setUpperBound(1);
    bearerTokenSchemeClass.getEStructuralFeatures().push(bearerTokenScheme_issuer);
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME__ISSUER = bearerTokenScheme_issuer;
    const bearerTokenScheme_audiences = new BasicEAttribute();
    bearerTokenScheme_audiences.setName("audiences");
    bearerTokenScheme_audiences.setLowerBound(0);
    bearerTokenScheme_audiences.setUpperBound(-1);
    bearerTokenSchemeClass.getEStructuralFeatures().push(bearerTokenScheme_audiences);
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME__AUDIENCES = bearerTokenScheme_audiences;
    const bearerTokenScheme_jwksUri = new BasicEAttribute();
    bearerTokenScheme_jwksUri.setName("jwksUri");
    bearerTokenScheme_jwksUri.setLowerBound(0);
    bearerTokenScheme_jwksUri.setUpperBound(1);
    bearerTokenSchemeClass.getEStructuralFeatures().push(bearerTokenScheme_jwksUri);
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME__JWKS_URI = bearerTokenScheme_jwksUri;
    const bearerTokenScheme_scopeClaim = new BasicEAttribute();
    bearerTokenScheme_scopeClaim.setName("scopeClaim");
    bearerTokenScheme_scopeClaim.setLowerBound(0);
    bearerTokenScheme_scopeClaim.setUpperBound(1);
    bearerTokenSchemeClass.getEStructuralFeatures().push(bearerTokenScheme_scopeClaim);
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME__SCOPE_CLAIM = bearerTokenScheme_scopeClaim;
    const mutualTlsSchemeClass = new BasicEClass();
    mutualTlsSchemeClass.setName("MutualTlsScheme");
    mutualTlsSchemeClass.setAbstract(false);
    mutualTlsSchemeClass.setInterface(false);
    this.getEClassifiers().push(mutualTlsSchemeClass);
    mutualTlsSchemeClass.setEPackage(this);
    _DDSRPackage.Literals.MUTUAL_TLS_SCHEME = mutualTlsSchemeClass;
    const mutualTlsScheme_trustedIssuers = new BasicEAttribute();
    mutualTlsScheme_trustedIssuers.setName("trustedIssuers");
    mutualTlsScheme_trustedIssuers.setLowerBound(0);
    mutualTlsScheme_trustedIssuers.setUpperBound(-1);
    mutualTlsSchemeClass.getEStructuralFeatures().push(mutualTlsScheme_trustedIssuers);
    _DDSRPackage.Literals.MUTUAL_TLS_SCHEME__TRUSTED_ISSUERS = mutualTlsScheme_trustedIssuers;
    const connectionSchemeClass = new BasicEClass();
    connectionSchemeClass.setName("ConnectionScheme");
    connectionSchemeClass.setAbstract(false);
    connectionSchemeClass.setInterface(false);
    this.getEClassifiers().push(connectionSchemeClass);
    connectionSchemeClass.setEPackage(this);
    _DDSRPackage.Literals.CONNECTION_SCHEME = connectionSchemeClass;
    const principalClass = new BasicEClass();
    principalClass.setName("Principal");
    principalClass.setAbstract(false);
    principalClass.setInterface(false);
    this.getEClassifiers().push(principalClass);
    principalClass.setEPackage(this);
    _DDSRPackage.Literals.PRINCIPAL = principalClass;
    const principal_subject = new BasicEAttribute();
    principal_subject.setName("subject");
    principal_subject.setLowerBound(1);
    principal_subject.setUpperBound(1);
    principalClass.getEStructuralFeatures().push(principal_subject);
    _DDSRPackage.Literals.PRINCIPAL__SUBJECT = principal_subject;
    const principal_issuer = new BasicEAttribute();
    principal_issuer.setName("issuer");
    principal_issuer.setLowerBound(0);
    principal_issuer.setUpperBound(1);
    principalClass.getEStructuralFeatures().push(principal_issuer);
    _DDSRPackage.Literals.PRINCIPAL__ISSUER = principal_issuer;
    const principal_scopes = new BasicEAttribute();
    principal_scopes.setName("scopes");
    principal_scopes.setLowerBound(0);
    principal_scopes.setUpperBound(-1);
    principalClass.getEStructuralFeatures().push(principal_scopes);
    _DDSRPackage.Literals.PRINCIPAL__SCOPES = principal_scopes;
    const serviceReferenceClass = new BasicEClass();
    serviceReferenceClass.setName("ServiceReference");
    serviceReferenceClass.setAbstract(false);
    serviceReferenceClass.setInterface(false);
    this.getEClassifiers().push(serviceReferenceClass);
    serviceReferenceClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_REFERENCE = serviceReferenceClass;
    const serviceReference_id = new BasicEAttribute();
    serviceReference_id.setName("id");
    serviceReference_id.setLowerBound(1);
    serviceReference_id.setUpperBound(1);
    serviceReferenceClass.getEStructuralFeatures().push(serviceReference_id);
    _DDSRPackage.Literals.SERVICE_REFERENCE__ID = serviceReference_id;
    const serviceReference_properties = new BasicEReference();
    serviceReference_properties.setContainment(true);
    serviceReference_properties.setName("properties");
    serviceReference_properties.setLowerBound(0);
    serviceReference_properties.setUpperBound(-1);
    serviceReferenceClass.getEStructuralFeatures().push(serviceReference_properties);
    _DDSRPackage.Literals.SERVICE_REFERENCE__PROPERTIES = serviceReference_properties;
    const serviceReference_provider = new BasicEReference();
    serviceReference_provider.setContainment(false);
    serviceReference_provider.setName("provider");
    serviceReference_provider.setLowerBound(1);
    serviceReference_provider.setUpperBound(1);
    serviceReferenceClass.getEStructuralFeatures().push(serviceReference_provider);
    _DDSRPackage.Literals.SERVICE_REFERENCE__PROVIDER = serviceReference_provider;
    const serviceReference_registration = new BasicEReference();
    serviceReference_registration.setContainment(false);
    serviceReference_registration.setName("registration");
    serviceReference_registration.setLowerBound(0);
    serviceReference_registration.setUpperBound(1);
    serviceReferenceClass.getEStructuralFeatures().push(serviceReference_registration);
    _DDSRPackage.Literals.SERVICE_REFERENCE__REGISTRATION = serviceReference_registration;
    const serviceRegistrationClass = new BasicEClass();
    serviceRegistrationClass.setName("ServiceRegistration");
    serviceRegistrationClass.setAbstract(false);
    serviceRegistrationClass.setInterface(false);
    this.getEClassifiers().push(serviceRegistrationClass);
    serviceRegistrationClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_REGISTRATION = serviceRegistrationClass;
    const serviceRegistration_reference = new BasicEReference();
    serviceRegistration_reference.setContainment(false);
    serviceRegistration_reference.setName("reference");
    serviceRegistration_reference.setLowerBound(1);
    serviceRegistration_reference.setUpperBound(1);
    serviceRegistrationClass.getEStructuralFeatures().push(serviceRegistration_reference);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__REFERENCE = serviceRegistration_reference;
    const serviceRegistration_unregistered = new BasicEAttribute();
    serviceRegistration_unregistered.setName("unregistered");
    serviceRegistration_unregistered.setLowerBound(1);
    serviceRegistration_unregistered.setUpperBound(1);
    serviceRegistrationClass.getEStructuralFeatures().push(serviceRegistration_unregistered);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__UNREGISTERED = serviceRegistration_unregistered;
    const serviceRegistration_provider = new BasicEReference();
    serviceRegistration_provider.setContainment(false);
    serviceRegistration_provider.setName("provider");
    serviceRegistration_provider.setLowerBound(1);
    serviceRegistration_provider.setUpperBound(1);
    serviceRegistrationClass.getEStructuralFeatures().push(serviceRegistration_provider);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__PROVIDER = serviceRegistration_provider;
    const serviceRegistration_implementation = new BasicEReference();
    serviceRegistration_implementation.setContainment(false);
    serviceRegistration_implementation.setName("implementation");
    serviceRegistration_implementation.setLowerBound(1);
    serviceRegistration_implementation.setUpperBound(1);
    serviceRegistrationClass.getEStructuralFeatures().push(serviceRegistration_implementation);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__IMPLEMENTATION = serviceRegistration_implementation;
    const serviceRegistration_usingSessions = new BasicEReference();
    serviceRegistration_usingSessions.setContainment(false);
    serviceRegistration_usingSessions.setName("usingSessions");
    serviceRegistration_usingSessions.setLowerBound(0);
    serviceRegistration_usingSessions.setUpperBound(-1);
    serviceRegistrationClass.getEStructuralFeatures().push(serviceRegistration_usingSessions);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__USING_SESSIONS = serviceRegistration_usingSessions;
    const serviceRegistration_publishedBy = new BasicEAttribute();
    serviceRegistration_publishedBy.setName("publishedBy");
    serviceRegistration_publishedBy.setLowerBound(0);
    serviceRegistration_publishedBy.setUpperBound(1);
    serviceRegistrationClass.getEStructuralFeatures().push(serviceRegistration_publishedBy);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__PUBLISHED_BY = serviceRegistration_publishedBy;
    const serviceRegistration_principal = new BasicEReference();
    serviceRegistration_principal.setContainment(true);
    serviceRegistration_principal.setName("principal");
    serviceRegistration_principal.setLowerBound(0);
    serviceRegistration_principal.setUpperBound(1);
    serviceRegistrationClass.getEStructuralFeatures().push(serviceRegistration_principal);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__PRINCIPAL = serviceRegistration_principal;
    const serviceRegistration_domain = new BasicEAttribute();
    serviceRegistration_domain.setName("domain");
    serviceRegistration_domain.setLowerBound(0);
    serviceRegistration_domain.setUpperBound(1);
    serviceRegistrationClass.getEStructuralFeatures().push(serviceRegistration_domain);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__DOMAIN = serviceRegistration_domain;
    const serviceRegistration_consumerCount = new BasicEAttribute();
    serviceRegistration_consumerCount.setName("consumerCount");
    serviceRegistration_consumerCount.setLowerBound(0);
    serviceRegistration_consumerCount.setUpperBound(1);
    serviceRegistrationClass.getEStructuralFeatures().push(serviceRegistration_consumerCount);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__CONSUMER_COUNT = serviceRegistration_consumerCount;
    const consumerSessionClass = new BasicEClass();
    consumerSessionClass.setName("ConsumerSession");
    consumerSessionClass.setAbstract(false);
    consumerSessionClass.setInterface(false);
    this.getEClassifiers().push(consumerSessionClass);
    consumerSessionClass.setEPackage(this);
    _DDSRPackage.Literals.CONSUMER_SESSION = consumerSessionClass;
    const consumerSession_consumerId = new BasicEAttribute();
    consumerSession_consumerId.setName("consumerId");
    consumerSession_consumerId.setLowerBound(1);
    consumerSession_consumerId.setUpperBound(1);
    consumerSessionClass.getEStructuralFeatures().push(consumerSession_consumerId);
    _DDSRPackage.Literals.CONSUMER_SESSION__CONSUMER_ID = consumerSession_consumerId;
    const consumerSession_origin = new BasicEAttribute();
    consumerSession_origin.setName("origin");
    consumerSession_origin.setLowerBound(0);
    consumerSession_origin.setUpperBound(1);
    consumerSessionClass.getEStructuralFeatures().push(consumerSession_origin);
    _DDSRPackage.Literals.CONSUMER_SESSION__ORIGIN = consumerSession_origin;
    const consumerSession_principal = new BasicEReference();
    consumerSession_principal.setContainment(true);
    consumerSession_principal.setName("principal");
    consumerSession_principal.setLowerBound(0);
    consumerSession_principal.setUpperBound(1);
    consumerSessionClass.getEStructuralFeatures().push(consumerSession_principal);
    _DDSRPackage.Literals.CONSUMER_SESSION__PRINCIPAL = consumerSession_principal;
    const consumerSession_domain = new BasicEAttribute();
    consumerSession_domain.setName("domain");
    consumerSession_domain.setLowerBound(0);
    consumerSession_domain.setUpperBound(1);
    consumerSessionClass.getEStructuralFeatures().push(consumerSession_domain);
    _DDSRPackage.Literals.CONSUMER_SESSION__DOMAIN = consumerSession_domain;
    const consumerSession_lastRenewal = new BasicEAttribute();
    consumerSession_lastRenewal.setName("lastRenewal");
    consumerSession_lastRenewal.setLowerBound(0);
    consumerSession_lastRenewal.setUpperBound(1);
    consumerSessionClass.getEStructuralFeatures().push(consumerSession_lastRenewal);
    _DDSRPackage.Literals.CONSUMER_SESSION__LAST_RENEWAL = consumerSession_lastRenewal;
    const consumerSession_capabilities = new BasicEReference();
    consumerSession_capabilities.setContainment(true);
    consumerSession_capabilities.setName("capabilities");
    consumerSession_capabilities.setLowerBound(0);
    consumerSession_capabilities.setUpperBound(1);
    consumerSessionClass.getEStructuralFeatures().push(consumerSession_capabilities);
    _DDSRPackage.Literals.CONSUMER_SESSION__CAPABILITIES = consumerSession_capabilities;
    const consumerSession_acquisitions = new BasicEReference();
    consumerSession_acquisitions.setContainment(false);
    consumerSession_acquisitions.setName("acquisitions");
    consumerSession_acquisitions.setLowerBound(0);
    consumerSession_acquisitions.setUpperBound(-1);
    consumerSessionClass.getEStructuralFeatures().push(consumerSession_acquisitions);
    _DDSRPackage.Literals.CONSUMER_SESSION__ACQUISITIONS = consumerSession_acquisitions;
    const componentConfigurationClass = new BasicEClass();
    componentConfigurationClass.setName("ComponentConfiguration");
    componentConfigurationClass.setAbstract(false);
    componentConfigurationClass.setInterface(false);
    this.getEClassifiers().push(componentConfigurationClass);
    componentConfigurationClass.setEPackage(this);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION = componentConfigurationClass;
    const componentConfiguration_id = new BasicEAttribute();
    componentConfiguration_id.setName("id");
    componentConfiguration_id.setLowerBound(1);
    componentConfiguration_id.setUpperBound(1);
    componentConfigurationClass.getEStructuralFeatures().push(componentConfiguration_id);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__ID = componentConfiguration_id;
    const componentConfiguration_description = new BasicEReference();
    componentConfiguration_description.setContainment(false);
    componentConfiguration_description.setName("description");
    componentConfiguration_description.setLowerBound(1);
    componentConfiguration_description.setUpperBound(1);
    componentConfigurationClass.getEStructuralFeatures().push(componentConfiguration_description);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__DESCRIPTION = componentConfiguration_description;
    const componentConfiguration_state = new BasicEAttribute();
    componentConfiguration_state.setName("state");
    componentConfiguration_state.setLowerBound(1);
    componentConfiguration_state.setUpperBound(1);
    componentConfigurationClass.getEStructuralFeatures().push(componentConfiguration_state);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__STATE = componentConfiguration_state;
    const componentConfiguration_properties = new BasicEReference();
    componentConfiguration_properties.setContainment(true);
    componentConfiguration_properties.setName("properties");
    componentConfiguration_properties.setLowerBound(0);
    componentConfiguration_properties.setUpperBound(-1);
    componentConfigurationClass.getEStructuralFeatures().push(componentConfiguration_properties);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__PROPERTIES = componentConfiguration_properties;
    const componentConfiguration_satisfiedReferences = new BasicEReference();
    componentConfiguration_satisfiedReferences.setContainment(true);
    componentConfiguration_satisfiedReferences.setName("satisfiedReferences");
    componentConfiguration_satisfiedReferences.setLowerBound(0);
    componentConfiguration_satisfiedReferences.setUpperBound(-1);
    componentConfigurationClass.getEStructuralFeatures().push(componentConfiguration_satisfiedReferences);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__SATISFIED_REFERENCES = componentConfiguration_satisfiedReferences;
    const componentConfiguration_unsatisfiedReferences = new BasicEReference();
    componentConfiguration_unsatisfiedReferences.setContainment(true);
    componentConfiguration_unsatisfiedReferences.setName("unsatisfiedReferences");
    componentConfiguration_unsatisfiedReferences.setLowerBound(0);
    componentConfiguration_unsatisfiedReferences.setUpperBound(-1);
    componentConfigurationClass.getEStructuralFeatures().push(componentConfiguration_unsatisfiedReferences);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__UNSATISFIED_REFERENCES = componentConfiguration_unsatisfiedReferences;
    const componentConfiguration_failure = new BasicEReference();
    componentConfiguration_failure.setContainment(true);
    componentConfiguration_failure.setName("failure");
    componentConfiguration_failure.setLowerBound(0);
    componentConfiguration_failure.setUpperBound(1);
    componentConfigurationClass.getEStructuralFeatures().push(componentConfiguration_failure);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__FAILURE = componentConfiguration_failure;
    const componentConfiguration_service = new BasicEReference();
    componentConfiguration_service.setContainment(false);
    componentConfiguration_service.setName("service");
    componentConfiguration_service.setLowerBound(0);
    componentConfiguration_service.setUpperBound(1);
    componentConfigurationClass.getEStructuralFeatures().push(componentConfiguration_service);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__SERVICE = componentConfiguration_service;
    const satisfiedReferenceClass = new BasicEClass();
    satisfiedReferenceClass.setName("SatisfiedReference");
    satisfiedReferenceClass.setAbstract(false);
    satisfiedReferenceClass.setInterface(false);
    this.getEClassifiers().push(satisfiedReferenceClass);
    satisfiedReferenceClass.setEPackage(this);
    _DDSRPackage.Literals.SATISFIED_REFERENCE = satisfiedReferenceClass;
    const satisfiedReference_name = new BasicEAttribute();
    satisfiedReference_name.setName("name");
    satisfiedReference_name.setLowerBound(1);
    satisfiedReference_name.setUpperBound(1);
    satisfiedReferenceClass.getEStructuralFeatures().push(satisfiedReference_name);
    _DDSRPackage.Literals.SATISFIED_REFERENCE__NAME = satisfiedReference_name;
    const satisfiedReference_target = new BasicEAttribute();
    satisfiedReference_target.setName("target");
    satisfiedReference_target.setLowerBound(0);
    satisfiedReference_target.setUpperBound(1);
    satisfiedReferenceClass.getEStructuralFeatures().push(satisfiedReference_target);
    _DDSRPackage.Literals.SATISFIED_REFERENCE__TARGET = satisfiedReference_target;
    const satisfiedReference_boundServices = new BasicEReference();
    satisfiedReference_boundServices.setContainment(false);
    satisfiedReference_boundServices.setName("boundServices");
    satisfiedReference_boundServices.setLowerBound(0);
    satisfiedReference_boundServices.setUpperBound(-1);
    satisfiedReferenceClass.getEStructuralFeatures().push(satisfiedReference_boundServices);
    _DDSRPackage.Literals.SATISFIED_REFERENCE__BOUND_SERVICES = satisfiedReference_boundServices;
    const unsatisfiedReferenceClass = new BasicEClass();
    unsatisfiedReferenceClass.setName("UnsatisfiedReference");
    unsatisfiedReferenceClass.setAbstract(false);
    unsatisfiedReferenceClass.setInterface(false);
    this.getEClassifiers().push(unsatisfiedReferenceClass);
    unsatisfiedReferenceClass.setEPackage(this);
    _DDSRPackage.Literals.UNSATISFIED_REFERENCE = unsatisfiedReferenceClass;
    const unsatisfiedReference_name = new BasicEAttribute();
    unsatisfiedReference_name.setName("name");
    unsatisfiedReference_name.setLowerBound(1);
    unsatisfiedReference_name.setUpperBound(1);
    unsatisfiedReferenceClass.getEStructuralFeatures().push(unsatisfiedReference_name);
    _DDSRPackage.Literals.UNSATISFIED_REFERENCE__NAME = unsatisfiedReference_name;
    const unsatisfiedReference_target = new BasicEAttribute();
    unsatisfiedReference_target.setName("target");
    unsatisfiedReference_target.setLowerBound(0);
    unsatisfiedReference_target.setUpperBound(1);
    unsatisfiedReferenceClass.getEStructuralFeatures().push(unsatisfiedReference_target);
    _DDSRPackage.Literals.UNSATISFIED_REFERENCE__TARGET = unsatisfiedReference_target;
    const unsatisfiedReference_targetServices = new BasicEReference();
    unsatisfiedReference_targetServices.setContainment(false);
    unsatisfiedReference_targetServices.setName("targetServices");
    unsatisfiedReference_targetServices.setLowerBound(0);
    unsatisfiedReference_targetServices.setUpperBound(-1);
    unsatisfiedReferenceClass.getEStructuralFeatures().push(unsatisfiedReference_targetServices);
    _DDSRPackage.Literals.UNSATISFIED_REFERENCE__TARGET_SERVICES = unsatisfiedReference_targetServices;
    const diagnosticClass = new BasicEClass();
    diagnosticClass.setName("Diagnostic");
    diagnosticClass.setAbstract(false);
    diagnosticClass.setInterface(false);
    this.getEClassifiers().push(diagnosticClass);
    diagnosticClass.setEPackage(this);
    _DDSRPackage.Literals.DIAGNOSTIC = diagnosticClass;
    const diagnostic_severity = new BasicEAttribute();
    diagnostic_severity.setName("severity");
    diagnostic_severity.setLowerBound(1);
    diagnostic_severity.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_severity);
    _DDSRPackage.Literals.DIAGNOSTIC__SEVERITY = diagnostic_severity;
    const diagnostic_message = new BasicEAttribute();
    diagnostic_message.setName("message");
    diagnostic_message.setLowerBound(0);
    diagnostic_message.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_message);
    _DDSRPackage.Literals.DIAGNOSTIC__MESSAGE = diagnostic_message;
    const diagnostic_source = new BasicEAttribute();
    diagnostic_source.setName("source");
    diagnostic_source.setLowerBound(0);
    diagnostic_source.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_source);
    _DDSRPackage.Literals.DIAGNOSTIC__SOURCE = diagnostic_source;
    const diagnostic_code = new BasicEAttribute();
    diagnostic_code.setName("code");
    diagnostic_code.setLowerBound(1);
    diagnostic_code.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_code);
    _DDSRPackage.Literals.DIAGNOSTIC__CODE = diagnostic_code;
    const diagnostic_data = new BasicEAttribute();
    diagnostic_data.setName("data");
    diagnostic_data.setLowerBound(0);
    diagnostic_data.setUpperBound(-1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_data);
    _DDSRPackage.Literals.DIAGNOSTIC__DATA = diagnostic_data;
    const diagnostic_children = new BasicEReference();
    diagnostic_children.setContainment(true);
    diagnostic_children.setName("children");
    diagnostic_children.setLowerBound(0);
    diagnostic_children.setUpperBound(-1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_children);
    _DDSRPackage.Literals.DIAGNOSTIC__CHILDREN = diagnostic_children;
    const serviceEventClass = new BasicEClass();
    serviceEventClass.setName("ServiceEvent");
    serviceEventClass.setAbstract(false);
    serviceEventClass.setInterface(false);
    this.getEClassifiers().push(serviceEventClass);
    serviceEventClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_EVENT = serviceEventClass;
    const serviceEvent_type = new BasicEAttribute();
    serviceEvent_type.setName("type");
    serviceEvent_type.setLowerBound(1);
    serviceEvent_type.setUpperBound(1);
    serviceEventClass.getEStructuralFeatures().push(serviceEvent_type);
    _DDSRPackage.Literals.SERVICE_EVENT__TYPE = serviceEvent_type;
    const serviceEvent_reference = new BasicEReference();
    serviceEvent_reference.setContainment(false);
    serviceEvent_reference.setName("reference");
    serviceEvent_reference.setLowerBound(1);
    serviceEvent_reference.setUpperBound(1);
    serviceEventClass.getEStructuralFeatures().push(serviceEvent_reference);
    _DDSRPackage.Literals.SERVICE_EVENT__REFERENCE = serviceEvent_reference;
    const serviceEvent_timestamp = new BasicEAttribute();
    serviceEvent_timestamp.setName("timestamp");
    serviceEvent_timestamp.setLowerBound(0);
    serviceEvent_timestamp.setUpperBound(1);
    serviceEventClass.getEStructuralFeatures().push(serviceEvent_timestamp);
    _DDSRPackage.Literals.SERVICE_EVENT__TIMESTAMP = serviceEvent_timestamp;
    const serviceEvent_reasonCode = new BasicEAttribute();
    serviceEvent_reasonCode.setName("reasonCode");
    serviceEvent_reasonCode.setLowerBound(0);
    serviceEvent_reasonCode.setUpperBound(1);
    serviceEventClass.getEStructuralFeatures().push(serviceEvent_reasonCode);
    _DDSRPackage.Literals.SERVICE_EVENT__REASON_CODE = serviceEvent_reasonCode;
    const serviceListenerClass = new BasicEClass();
    serviceListenerClass.setName("ServiceListener");
    serviceListenerClass.setAbstract(true);
    serviceListenerClass.setInterface(true);
    this.getEClassifiers().push(serviceListenerClass);
    serviceListenerClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_LISTENER = serviceListenerClass;
    const serviceListener_filter = new BasicEAttribute();
    serviceListener_filter.setName("filter");
    serviceListener_filter.setLowerBound(0);
    serviceListener_filter.setUpperBound(1);
    serviceListenerClass.getEStructuralFeatures().push(serviceListener_filter);
    _DDSRPackage.Literals.SERVICE_LISTENER__FILTER = serviceListener_filter;
    const serviceRegistryClass = new BasicEClass();
    serviceRegistryClass.setName("ServiceRegistry");
    serviceRegistryClass.setAbstract(true);
    serviceRegistryClass.setInterface(false);
    this.getEClassifiers().push(serviceRegistryClass);
    serviceRegistryClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_REGISTRY = serviceRegistryClass;
    const serviceRegistry_kind = new BasicEAttribute();
    serviceRegistry_kind.setName("kind");
    serviceRegistry_kind.setLowerBound(1);
    serviceRegistry_kind.setUpperBound(1);
    serviceRegistryClass.getEStructuralFeatures().push(serviceRegistry_kind);
    _DDSRPackage.Literals.SERVICE_REGISTRY__KIND = serviceRegistry_kind;
    const serviceRegistry_publishHooks = new BasicEReference();
    serviceRegistry_publishHooks.setContainment(false);
    serviceRegistry_publishHooks.setName("publishHooks");
    serviceRegistry_publishHooks.setLowerBound(0);
    serviceRegistry_publishHooks.setUpperBound(-1);
    serviceRegistryClass.getEStructuralFeatures().push(serviceRegistry_publishHooks);
    _DDSRPackage.Literals.SERVICE_REGISTRY__PUBLISH_HOOKS = serviceRegistry_publishHooks;
    const serviceRegistry_discoveryHooks = new BasicEReference();
    serviceRegistry_discoveryHooks.setContainment(false);
    serviceRegistry_discoveryHooks.setName("discoveryHooks");
    serviceRegistry_discoveryHooks.setLowerBound(0);
    serviceRegistry_discoveryHooks.setUpperBound(-1);
    serviceRegistryClass.getEStructuralFeatures().push(serviceRegistry_discoveryHooks);
    _DDSRPackage.Literals.SERVICE_REGISTRY__DISCOVERY_HOOKS = serviceRegistry_discoveryHooks;
    const serviceRegistry_distributionHooks = new BasicEReference();
    serviceRegistry_distributionHooks.setContainment(false);
    serviceRegistry_distributionHooks.setName("distributionHooks");
    serviceRegistry_distributionHooks.setLowerBound(0);
    serviceRegistry_distributionHooks.setUpperBound(-1);
    serviceRegistryClass.getEStructuralFeatures().push(serviceRegistry_distributionHooks);
    _DDSRPackage.Literals.SERVICE_REGISTRY__DISTRIBUTION_HOOKS = serviceRegistry_distributionHooks;
    const localServiceRegistryClass = new BasicEClass();
    localServiceRegistryClass.setName("LocalServiceRegistry");
    localServiceRegistryClass.setAbstract(false);
    localServiceRegistryClass.setInterface(false);
    this.getEClassifiers().push(localServiceRegistryClass);
    localServiceRegistryClass.setEPackage(this);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY = localServiceRegistryClass;
    const localServiceRegistry_references = new BasicEReference();
    localServiceRegistry_references.setContainment(true);
    localServiceRegistry_references.setName("references");
    localServiceRegistry_references.setLowerBound(0);
    localServiceRegistry_references.setUpperBound(-1);
    localServiceRegistryClass.getEStructuralFeatures().push(localServiceRegistry_references);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__REFERENCES = localServiceRegistry_references;
    const localServiceRegistry_registrations = new BasicEReference();
    localServiceRegistry_registrations.setContainment(true);
    localServiceRegistry_registrations.setName("registrations");
    localServiceRegistry_registrations.setLowerBound(0);
    localServiceRegistry_registrations.setUpperBound(-1);
    localServiceRegistryClass.getEStructuralFeatures().push(localServiceRegistry_registrations);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__REGISTRATIONS = localServiceRegistry_registrations;
    const localServiceRegistry_sessions = new BasicEReference();
    localServiceRegistry_sessions.setContainment(true);
    localServiceRegistry_sessions.setName("sessions");
    localServiceRegistry_sessions.setLowerBound(0);
    localServiceRegistry_sessions.setUpperBound(-1);
    localServiceRegistryClass.getEStructuralFeatures().push(localServiceRegistry_sessions);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__SESSIONS = localServiceRegistry_sessions;
    const localServiceRegistry_configurations = new BasicEReference();
    localServiceRegistry_configurations.setContainment(true);
    localServiceRegistry_configurations.setName("configurations");
    localServiceRegistry_configurations.setLowerBound(0);
    localServiceRegistry_configurations.setUpperBound(-1);
    localServiceRegistryClass.getEStructuralFeatures().push(localServiceRegistry_configurations);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__CONFIGURATIONS = localServiceRegistry_configurations;
    const localServiceRegistry_providers = new BasicEReference();
    localServiceRegistry_providers.setContainment(true);
    localServiceRegistry_providers.setName("providers");
    localServiceRegistry_providers.setLowerBound(0);
    localServiceRegistry_providers.setUpperBound(-1);
    localServiceRegistryClass.getEStructuralFeatures().push(localServiceRegistry_providers);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__PROVIDERS = localServiceRegistry_providers;
    const localServiceRegistry_listeners = new BasicEReference();
    localServiceRegistry_listeners.setContainment(false);
    localServiceRegistry_listeners.setName("listeners");
    localServiceRegistry_listeners.setLowerBound(0);
    localServiceRegistry_listeners.setUpperBound(-1);
    localServiceRegistryClass.getEStructuralFeatures().push(localServiceRegistry_listeners);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__LISTENERS = localServiceRegistry_listeners;
    const localServiceRegistry_remote = new BasicEReference();
    localServiceRegistry_remote.setContainment(false);
    localServiceRegistry_remote.setName("remote");
    localServiceRegistry_remote.setLowerBound(0);
    localServiceRegistry_remote.setUpperBound(1);
    localServiceRegistryClass.getEStructuralFeatures().push(localServiceRegistry_remote);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__REMOTE = localServiceRegistry_remote;
    const localServiceRegistry_connectionState = new BasicEAttribute();
    localServiceRegistry_connectionState.setName("connectionState");
    localServiceRegistry_connectionState.setLowerBound(1);
    localServiceRegistry_connectionState.setUpperBound(1);
    localServiceRegistryClass.getEStructuralFeatures().push(localServiceRegistry_connectionState);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__CONNECTION_STATE = localServiceRegistry_connectionState;
    const remoteServiceRegistryClass = new BasicEClass();
    remoteServiceRegistryClass.setName("RemoteServiceRegistry");
    remoteServiceRegistryClass.setAbstract(false);
    remoteServiceRegistryClass.setInterface(false);
    this.getEClassifiers().push(remoteServiceRegistryClass);
    remoteServiceRegistryClass.setEPackage(this);
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY = remoteServiceRegistryClass;
    const remoteServiceRegistry_endpoint = new BasicEAttribute();
    remoteServiceRegistry_endpoint.setName("endpoint");
    remoteServiceRegistry_endpoint.setLowerBound(0);
    remoteServiceRegistry_endpoint.setUpperBound(1);
    remoteServiceRegistryClass.getEStructuralFeatures().push(remoteServiceRegistry_endpoint);
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY__ENDPOINT = remoteServiceRegistry_endpoint;
    const remoteServiceRegistry_catalog = new BasicEReference();
    remoteServiceRegistry_catalog.setContainment(true);
    remoteServiceRegistry_catalog.setName("catalog");
    remoteServiceRegistry_catalog.setLowerBound(0);
    remoteServiceRegistry_catalog.setUpperBound(-1);
    remoteServiceRegistryClass.getEStructuralFeatures().push(remoteServiceRegistry_catalog);
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY__CATALOG = remoteServiceRegistry_catalog;
    const remoteServiceRegistry_implementations = new BasicEReference();
    remoteServiceRegistry_implementations.setContainment(false);
    remoteServiceRegistry_implementations.setName("implementations");
    remoteServiceRegistry_implementations.setLowerBound(0);
    remoteServiceRegistry_implementations.setUpperBound(-1);
    remoteServiceRegistryClass.getEStructuralFeatures().push(remoteServiceRegistry_implementations);
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY__IMPLEMENTATIONS = remoteServiceRegistry_implementations;
    const remoteServiceRegistry_providers = new BasicEReference();
    remoteServiceRegistry_providers.setContainment(false);
    remoteServiceRegistry_providers.setName("providers");
    remoteServiceRegistry_providers.setLowerBound(0);
    remoteServiceRegistry_providers.setUpperBound(-1);
    remoteServiceRegistryClass.getEStructuralFeatures().push(remoteServiceRegistry_providers);
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY__PROVIDERS = remoteServiceRegistry_providers;
    const capabilityClass = new BasicEClass();
    capabilityClass.setName("Capability");
    capabilityClass.setAbstract(false);
    capabilityClass.setInterface(false);
    this.getEClassifiers().push(capabilityClass);
    capabilityClass.setEPackage(this);
    _DDSRPackage.Literals.CAPABILITY = capabilityClass;
    const capability_namespace = new BasicEAttribute();
    capability_namespace.setName("namespace");
    capability_namespace.setLowerBound(1);
    capability_namespace.setUpperBound(1);
    capabilityClass.getEStructuralFeatures().push(capability_namespace);
    _DDSRPackage.Literals.CAPABILITY__NAMESPACE = capability_namespace;
    const capability_attributes = new BasicEReference();
    capability_attributes.setContainment(true);
    capability_attributes.setName("attributes");
    capability_attributes.setLowerBound(0);
    capability_attributes.setUpperBound(-1);
    capabilityClass.getEStructuralFeatures().push(capability_attributes);
    _DDSRPackage.Literals.CAPABILITY__ATTRIBUTES = capability_attributes;
    const requirementClass = new BasicEClass();
    requirementClass.setName("Requirement");
    requirementClass.setAbstract(false);
    requirementClass.setInterface(false);
    this.getEClassifiers().push(requirementClass);
    requirementClass.setEPackage(this);
    _DDSRPackage.Literals.REQUIREMENT = requirementClass;
    const requirement_namespace = new BasicEAttribute();
    requirement_namespace.setName("namespace");
    requirement_namespace.setLowerBound(1);
    requirement_namespace.setUpperBound(1);
    requirementClass.getEStructuralFeatures().push(requirement_namespace);
    _DDSRPackage.Literals.REQUIREMENT__NAMESPACE = requirement_namespace;
    const requirement_filter = new BasicEAttribute();
    requirement_filter.setName("filter");
    requirement_filter.setLowerBound(0);
    requirement_filter.setUpperBound(1);
    requirementClass.getEStructuralFeatures().push(requirement_filter);
    _DDSRPackage.Literals.REQUIREMENT__FILTER = requirement_filter;
    const requirement_optional = new BasicEAttribute();
    requirement_optional.setName("optional");
    requirement_optional.setLowerBound(0);
    requirement_optional.setUpperBound(1);
    requirementClass.getEStructuralFeatures().push(requirement_optional);
    _DDSRPackage.Literals.REQUIREMENT__OPTIONAL = requirement_optional;
    const consumerCapabilityClass = new BasicEClass();
    consumerCapabilityClass.setName("ConsumerCapability");
    consumerCapabilityClass.setAbstract(false);
    consumerCapabilityClass.setInterface(false);
    this.getEClassifiers().push(consumerCapabilityClass);
    consumerCapabilityClass.setEPackage(this);
    _DDSRPackage.Literals.CONSUMER_CAPABILITY = consumerCapabilityClass;
    const consumerCapability_consumerId = new BasicEAttribute();
    consumerCapability_consumerId.setName("consumerId");
    consumerCapability_consumerId.setLowerBound(0);
    consumerCapability_consumerId.setUpperBound(1);
    consumerCapabilityClass.getEStructuralFeatures().push(consumerCapability_consumerId);
    _DDSRPackage.Literals.CONSUMER_CAPABILITY__CONSUMER_ID = consumerCapability_consumerId;
    const consumerCapability_supportedFlavors = new BasicEAttribute();
    consumerCapability_supportedFlavors.setName("supportedFlavors");
    consumerCapability_supportedFlavors.setLowerBound(1);
    consumerCapability_supportedFlavors.setUpperBound(-1);
    consumerCapabilityClass.getEStructuralFeatures().push(consumerCapability_supportedFlavors);
    _DDSRPackage.Literals.CONSUMER_CAPABILITY__SUPPORTED_FLAVORS = consumerCapability_supportedFlavors;
    const consumerCapability_properties = new BasicEReference();
    consumerCapability_properties.setContainment(true);
    consumerCapability_properties.setName("properties");
    consumerCapability_properties.setLowerBound(0);
    consumerCapability_properties.setUpperBound(-1);
    consumerCapabilityClass.getEStructuralFeatures().push(consumerCapability_properties);
    _DDSRPackage.Literals.CONSUMER_CAPABILITY__PROPERTIES = consumerCapability_properties;
    const consumerCapability_requirements = new BasicEReference();
    consumerCapability_requirements.setContainment(true);
    consumerCapability_requirements.setName("requirements");
    consumerCapability_requirements.setLowerBound(0);
    consumerCapability_requirements.setUpperBound(-1);
    consumerCapabilityClass.getEStructuralFeatures().push(consumerCapability_requirements);
    _DDSRPackage.Literals.CONSUMER_CAPABILITY__REQUIREMENTS = consumerCapability_requirements;
    const publishHookClass = new BasicEClass();
    publishHookClass.setName("PublishHook");
    publishHookClass.setAbstract(true);
    publishHookClass.setInterface(true);
    this.getEClassifiers().push(publishHookClass);
    publishHookClass.setEPackage(this);
    _DDSRPackage.Literals.PUBLISH_HOOK = publishHookClass;
    const discoveryHookClass = new BasicEClass();
    discoveryHookClass.setName("DiscoveryHook");
    discoveryHookClass.setAbstract(true);
    discoveryHookClass.setInterface(true);
    this.getEClassifiers().push(discoveryHookClass);
    discoveryHookClass.setEPackage(this);
    _DDSRPackage.Literals.DISCOVERY_HOOK = discoveryHookClass;
    const distributionHookClass = new BasicEClass();
    distributionHookClass.setName("DistributionHook");
    distributionHookClass.setAbstract(true);
    distributionHookClass.setInterface(true);
    this.getEClassifiers().push(distributionHookClass);
    distributionHookClass.setEPackage(this);
    _DDSRPackage.Literals.DISTRIBUTION_HOOK = distributionHookClass;
    const languageBindingClass = new BasicEClass();
    languageBindingClass.setName("LanguageBinding");
    languageBindingClass.setAbstract(true);
    languageBindingClass.setInterface(false);
    this.getEClassifiers().push(languageBindingClass);
    languageBindingClass.setEPackage(this);
    _DDSRPackage.Literals.LANGUAGE_BINDING = languageBindingClass;
    const languageBinding_serviceInterfaces = new BasicEReference();
    languageBinding_serviceInterfaces.setContainment(false);
    languageBinding_serviceInterfaces.setName("serviceInterfaces");
    languageBinding_serviceInterfaces.setLowerBound(1);
    languageBinding_serviceInterfaces.setUpperBound(-1);
    languageBindingClass.getEStructuralFeatures().push(languageBinding_serviceInterfaces);
    _DDSRPackage.Literals.LANGUAGE_BINDING__SERVICE_INTERFACES = languageBinding_serviceInterfaces;
    const languageBinding_targetPackage = new BasicEAttribute();
    languageBinding_targetPackage.setName("targetPackage");
    languageBinding_targetPackage.setLowerBound(1);
    languageBinding_targetPackage.setUpperBound(1);
    languageBindingClass.getEStructuralFeatures().push(languageBinding_targetPackage);
    _DDSRPackage.Literals.LANGUAGE_BINDING__TARGET_PACKAGE = languageBinding_targetPackage;
    const languageBinding_fileHeader = new BasicEAttribute();
    languageBinding_fileHeader.setName("fileHeader");
    languageBinding_fileHeader.setLowerBound(0);
    languageBinding_fileHeader.setUpperBound(-1);
    languageBindingClass.getEStructuralFeatures().push(languageBinding_fileHeader);
    _DDSRPackage.Literals.LANGUAGE_BINDING__FILE_HEADER = languageBinding_fileHeader;
    const languageBinding_typeMappings = new BasicEReference();
    languageBinding_typeMappings.setContainment(true);
    languageBinding_typeMappings.setName("typeMappings");
    languageBinding_typeMappings.setLowerBound(0);
    languageBinding_typeMappings.setUpperBound(-1);
    languageBindingClass.getEStructuralFeatures().push(languageBinding_typeMappings);
    _DDSRPackage.Literals.LANGUAGE_BINDING__TYPE_MAPPINGS = languageBinding_typeMappings;
    const languageBinding_packageMappings = new BasicEReference();
    languageBinding_packageMappings.setContainment(true);
    languageBinding_packageMappings.setName("packageMappings");
    languageBinding_packageMappings.setLowerBound(0);
    languageBinding_packageMappings.setUpperBound(-1);
    languageBindingClass.getEStructuralFeatures().push(languageBinding_packageMappings);
    _DDSRPackage.Literals.LANGUAGE_BINDING__PACKAGE_MAPPINGS = languageBinding_packageMappings;
    const typeMappingClass = new BasicEClass();
    typeMappingClass.setName("TypeMapping");
    typeMappingClass.setAbstract(false);
    typeMappingClass.setInterface(false);
    this.getEClassifiers().push(typeMappingClass);
    typeMappingClass.setEPackage(this);
    _DDSRPackage.Literals.TYPE_MAPPING = typeMappingClass;
    const typeMapping_neutralType = new BasicEAttribute();
    typeMapping_neutralType.setName("neutralType");
    typeMapping_neutralType.setLowerBound(1);
    typeMapping_neutralType.setUpperBound(1);
    typeMappingClass.getEStructuralFeatures().push(typeMapping_neutralType);
    _DDSRPackage.Literals.TYPE_MAPPING__NEUTRAL_TYPE = typeMapping_neutralType;
    const typeMapping_target = new BasicEAttribute();
    typeMapping_target.setName("target");
    typeMapping_target.setLowerBound(1);
    typeMapping_target.setUpperBound(1);
    typeMappingClass.getEStructuralFeatures().push(typeMapping_target);
    _DDSRPackage.Literals.TYPE_MAPPING__TARGET = typeMapping_target;
    const typeMapping_generated = new BasicEAttribute();
    typeMapping_generated.setName("generated");
    typeMapping_generated.setLowerBound(1);
    typeMapping_generated.setUpperBound(1);
    typeMappingClass.getEStructuralFeatures().push(typeMapping_generated);
    _DDSRPackage.Literals.TYPE_MAPPING__GENERATED = typeMapping_generated;
    const packageMappingClass = new BasicEClass();
    packageMappingClass.setName("PackageMapping");
    packageMappingClass.setAbstract(false);
    packageMappingClass.setInterface(false);
    this.getEClassifiers().push(packageMappingClass);
    packageMappingClass.setEPackage(this);
    _DDSRPackage.Literals.PACKAGE_MAPPING = packageMappingClass;
    const packageMapping_nsURI = new BasicEAttribute();
    packageMapping_nsURI.setName("nsURI");
    packageMapping_nsURI.setLowerBound(1);
    packageMapping_nsURI.setUpperBound(1);
    packageMappingClass.getEStructuralFeatures().push(packageMapping_nsURI);
    _DDSRPackage.Literals.PACKAGE_MAPPING__NS_U_R_I = packageMapping_nsURI;
    const packageMapping_target = new BasicEAttribute();
    packageMapping_target.setName("target");
    packageMapping_target.setLowerBound(1);
    packageMapping_target.setUpperBound(1);
    packageMappingClass.getEStructuralFeatures().push(packageMapping_target);
    _DDSRPackage.Literals.PACKAGE_MAPPING__TARGET = packageMapping_target;
    const javaBindingClass = new BasicEClass();
    javaBindingClass.setName("JavaBinding");
    javaBindingClass.setAbstract(false);
    javaBindingClass.setInterface(false);
    this.getEClassifiers().push(javaBindingClass);
    javaBindingClass.setEPackage(this);
    _DDSRPackage.Literals.JAVA_BINDING = javaBindingClass;
    const javaBinding_apiType = new BasicEAttribute();
    javaBinding_apiType.setName("apiType");
    javaBinding_apiType.setLowerBound(1);
    javaBinding_apiType.setUpperBound(1);
    javaBindingClass.getEStructuralFeatures().push(javaBinding_apiType);
    _DDSRPackage.Literals.JAVA_BINDING__API_TYPE = javaBinding_apiType;
    const typeScriptBindingClass = new BasicEClass();
    typeScriptBindingClass.setName("TypeScriptBinding");
    typeScriptBindingClass.setAbstract(false);
    typeScriptBindingClass.setInterface(false);
    this.getEClassifiers().push(typeScriptBindingClass);
    typeScriptBindingClass.setEPackage(this);
    _DDSRPackage.Literals.TYPE_SCRIPT_BINDING = typeScriptBindingClass;
    const pythonBindingClass = new BasicEClass();
    pythonBindingClass.setName("PythonBinding");
    pythonBindingClass.setAbstract(false);
    pythonBindingClass.setInterface(false);
    this.getEClassifiers().push(pythonBindingClass);
    pythonBindingClass.setEPackage(this);
    _DDSRPackage.Literals.PYTHON_BINDING = pythonBindingClass;
    const argumentClass = new BasicEClass();
    argumentClass.setName("Argument");
    argumentClass.setAbstract(false);
    argumentClass.setInterface(false);
    this.getEClassifiers().push(argumentClass);
    argumentClass.setEPackage(this);
    _DDSRPackage.Literals.ARGUMENT = argumentClass;
    const argument_parameter = new BasicEReference();
    argument_parameter.setContainment(false);
    argument_parameter.setName("parameter");
    argument_parameter.setLowerBound(1);
    argument_parameter.setUpperBound(1);
    argumentClass.getEStructuralFeatures().push(argument_parameter);
    _DDSRPackage.Literals.ARGUMENT__PARAMETER = argument_parameter;
    const argument_value = new BasicEReference();
    argument_value.setContainment(true);
    argument_value.setName("value");
    argument_value.setLowerBound(0);
    argument_value.setUpperBound(1);
    argumentClass.getEStructuralFeatures().push(argument_value);
    _DDSRPackage.Literals.ARGUMENT__VALUE = argument_value;
    const serviceInvocationClass = new BasicEClass();
    serviceInvocationClass.setName("ServiceInvocation");
    serviceInvocationClass.setAbstract(false);
    serviceInvocationClass.setInterface(false);
    this.getEClassifiers().push(serviceInvocationClass);
    serviceInvocationClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_INVOCATION = serviceInvocationClass;
    const serviceInvocation_operation = new BasicEReference();
    serviceInvocation_operation.setContainment(false);
    serviceInvocation_operation.setName("operation");
    serviceInvocation_operation.setLowerBound(1);
    serviceInvocation_operation.setUpperBound(1);
    serviceInvocationClass.getEStructuralFeatures().push(serviceInvocation_operation);
    _DDSRPackage.Literals.SERVICE_INVOCATION__OPERATION = serviceInvocation_operation;
    const serviceInvocation_arguments = new BasicEReference();
    serviceInvocation_arguments.setContainment(true);
    serviceInvocation_arguments.setName("arguments");
    serviceInvocation_arguments.setLowerBound(0);
    serviceInvocation_arguments.setUpperBound(-1);
    serviceInvocationClass.getEStructuralFeatures().push(serviceInvocation_arguments);
    _DDSRPackage.Literals.SERVICE_INVOCATION__ARGUMENTS = serviceInvocation_arguments;
    const serviceInvocationResultClass = new BasicEClass();
    serviceInvocationResultClass.setName("ServiceInvocationResult");
    serviceInvocationResultClass.setAbstract(false);
    serviceInvocationResultClass.setInterface(false);
    this.getEClassifiers().push(serviceInvocationResultClass);
    serviceInvocationResultClass.setEPackage(this);
    _DDSRPackage.Literals.SERVICE_INVOCATION_RESULT = serviceInvocationResultClass;
    const serviceInvocationResult_value = new BasicEReference();
    serviceInvocationResult_value.setContainment(true);
    serviceInvocationResult_value.setName("value");
    serviceInvocationResult_value.setLowerBound(0);
    serviceInvocationResult_value.setUpperBound(1);
    serviceInvocationResultClass.getEStructuralFeatures().push(serviceInvocationResult_value);
    _DDSRPackage.Literals.SERVICE_INVOCATION_RESULT__VALUE = serviceInvocationResult_value;
    const serviceInvocationResult_diagnostic = new BasicEReference();
    serviceInvocationResult_diagnostic.setContainment(true);
    serviceInvocationResult_diagnostic.setName("diagnostic");
    serviceInvocationResult_diagnostic.setLowerBound(0);
    serviceInvocationResult_diagnostic.setUpperBound(1);
    serviceInvocationResultClass.getEStructuralFeatures().push(serviceInvocationResult_diagnostic);
    _DDSRPackage.Literals.SERVICE_INVOCATION_RESULT__DIAGNOSTIC = serviceInvocationResult_diagnostic;
    _DDSRPackage.Literals.PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.STRING_PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.INT_PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.LONG_PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.DOUBLE_PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.FLOAT_PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.SHORT_PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.BOOL_PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.STRING_LIST_PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.E_OBJECT_PROPERTY.getESuperTypes().push(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.SERVICE_OPERATION.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.PARAMETER.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.REQUIRED_CONSTRAINT.getESuperTypes().push(_DDSRPackage.Literals.PARAMETER_CONSTRAINT);
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT.getESuperTypes().push(_DDSRPackage.Literals.PARAMETER_CONSTRAINT);
    _DDSRPackage.Literals.STRING_PATTERN_CONSTRAINT.getESuperTypes().push(_DDSRPackage.Literals.PARAMETER_CONSTRAINT);
    _DDSRPackage.Literals.ENUMERATION_CONSTRAINT.getESuperTypes().push(_DDSRPackage.Literals.PARAMETER_CONSTRAINT);
    _DDSRPackage.Literals.EXPRESSION_CONSTRAINT.getESuperTypes().push(_DDSRPackage.Literals.PARAMETER_CONSTRAINT);
    _DDSRPackage.Literals.EXPRESSION_CONSTRAINT.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.INVARIANT.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.COLLECTION_SIZE_CONSTRAINT.getESuperTypes().push(_DDSRPackage.Literals.PARAMETER_CONSTRAINT);
    _DDSRPackage.Literals.SERVICE_EXCEPTION.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.SERVICE_EXCEPTION.getESuperTypes().push(_DDSRPackage.Literals.VERSIONED_ELEMENT);
    _DDSRPackage.Literals.SERVICE_INTERFACE.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.SERVICE_INTERFACE.getESuperTypes().push(_DDSRPackage.Literals.VERSIONED_ELEMENT);
    _DDSRPackage.Literals.LIFECYCLE_HOOK.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.REFERENCE_BINDING.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.COMPONENT_REFERENCE.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.SERVICE_PROVIDER.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.SERVICE_PROVIDER.getESuperTypes().push(_DDSRPackage.Literals.VERSIONED_ELEMENT);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION.getESuperTypes().push(_DDSRPackage.Literals.VERSIONED_ELEMENT);
    _DDSRPackage.Literals.SERVICE_FLAVOR.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.REST_FLAVOR.getESuperTypes().push(_DDSRPackage.Literals.SERVICE_FLAVOR);
    _DDSRPackage.Literals.MQTT_FLAVOR.getESuperTypes().push(_DDSRPackage.Literals.SERVICE_FLAVOR);
    _DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR.getESuperTypes().push(_DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR);
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR.getESuperTypes().push(_DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR);
    _DDSRPackage.Literals.SECURITY_SCHEME.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME.getESuperTypes().push(_DDSRPackage.Literals.SECURITY_SCHEME);
    _DDSRPackage.Literals.MUTUAL_TLS_SCHEME.getESuperTypes().push(_DDSRPackage.Literals.SECURITY_SCHEME);
    _DDSRPackage.Literals.CONNECTION_SCHEME.getESuperTypes().push(_DDSRPackage.Literals.SECURITY_SCHEME);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.SERVICE_REGISTRY.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY.getESuperTypes().push(_DDSRPackage.Literals.SERVICE_REGISTRY);
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY.getESuperTypes().push(_DDSRPackage.Literals.SERVICE_REGISTRY);
    _DDSRPackage.Literals.LANGUAGE_BINDING.getESuperTypes().push(_DDSRPackage.Literals.NAMED_ELEMENT);
    _DDSRPackage.Literals.JAVA_BINDING.getESuperTypes().push(_DDSRPackage.Literals.LANGUAGE_BINDING);
    _DDSRPackage.Literals.TYPE_SCRIPT_BINDING.getESuperTypes().push(_DDSRPackage.Literals.LANGUAGE_BINDING);
    _DDSRPackage.Literals.PYTHON_BINDING.getESuperTypes().push(_DDSRPackage.Literals.LANGUAGE_BINDING);
    _DDSRPackage.Literals.NAMED_ELEMENT__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.VERSIONED_ELEMENT__VERSION.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.STRING_PROPERTY__VALUE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.INT_PROPERTY__VALUE.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.LONG_PROPERTY__VALUE.setEType(getEcorePackage().getEClassifier("ELong"));
    _DDSRPackage.Literals.DOUBLE_PROPERTY__VALUE.setEType(getEcorePackage().getEClassifier("EDouble"));
    _DDSRPackage.Literals.FLOAT_PROPERTY__VALUE.setEType(getEcorePackage().getEClassifier("EFloat"));
    _DDSRPackage.Literals.SHORT_PROPERTY__VALUE.setEType(getEcorePackage().getEClassifier("EShort"));
    _DDSRPackage.Literals.BOOL_PROPERTY__VALUE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.STRING_LIST_PROPERTY__VALUE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.E_OBJECT_PROPERTY__VALUE.setEType(getEcorePackage().getEClassifier("EObject"));
    _DDSRPackage.Literals.SERVICE_OPERATION__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_OPERATION__PARAMETERS.setEType(_DDSRPackage.Literals.PARAMETER);
    _DDSRPackage.Literals.SERVICE_OPERATION__RETURN_VALUE.setEType(_DDSRPackage.Literals.PARAMETER);
    _DDSRPackage.Literals.SERVICE_OPERATION__EXCEPTIONS.setEType(_DDSRPackage.Literals.SERVICE_EXCEPTION);
    _DDSRPackage.Literals.SERVICE_OPERATION__PRECONDITIONS.setEType(_DDSRPackage.Literals.INVARIANT);
    _DDSRPackage.Literals.SERVICE_OPERATION__POSTCONDITIONS.setEType(_DDSRPackage.Literals.INVARIANT);
    _DDSRPackage.Literals.SERVICE_OPERATION__SECURITY.setEType(_DDSRPackage.Literals.SECURITY_REQUIREMENT);
    _DDSRPackage.Literals.PARAMETER__INDEX.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.PARAMETER__TYPE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.PARAMETER__E_TYPE.setEType(getEcorePackage().getEClassifier("EClassifier"));
    _DDSRPackage.Literals.PARAMETER__LOWER_BOUND.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.PARAMETER__UPPER_BOUND.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.PARAMETER__OPTIONAL.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.PARAMETER__DEFAULT_VALUE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.PARAMETER__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.PARAMETER__CONSTRAINTS.setEType(_DDSRPackage.Literals.PARAMETER_CONSTRAINT);
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT__MIN.setEType(getEcorePackage().getEClassifier("EDoubleObject"));
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT__MAX.setEType(getEcorePackage().getEClassifier("EDoubleObject"));
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT__INCLUSIVE_MIN.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.NUMERIC_RANGE_CONSTRAINT__INCLUSIVE_MAX.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.STRING_PATTERN_CONSTRAINT__PATTERN.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.STRING_PATTERN_CONSTRAINT__MIN_LENGTH.setEType(getEcorePackage().getEClassifier("EIntegerObject"));
    _DDSRPackage.Literals.STRING_PATTERN_CONSTRAINT__MAX_LENGTH.setEType(getEcorePackage().getEClassifier("EIntegerObject"));
    _DDSRPackage.Literals.ENUMERATION_CONSTRAINT__ALLOWED_VALUES.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.EXPRESSION_CONSTRAINT__EXPRESSION.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.EXPRESSION_CONSTRAINT__MESSAGE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.INVARIANT__EXPRESSION.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.INVARIANT__MESSAGE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.COLLECTION_SIZE_CONSTRAINT__MIN_SIZE.setEType(getEcorePackage().getEClassifier("EIntegerObject"));
    _DDSRPackage.Literals.COLLECTION_SIZE_CONSTRAINT__MAX_SIZE.setEType(getEcorePackage().getEClassifier("EIntegerObject"));
    _DDSRPackage.Literals.SERVICE_EXCEPTION__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_EXCEPTION__TYPE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_EXCEPTION__PROPERTIES.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.SERVICE_INTERFACE__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_INTERFACE__OPERATIONS.setEType(_DDSRPackage.Literals.SERVICE_OPERATION);
    _DDSRPackage.Literals.SERVICE_INTERFACE__EXCEPTIONS.setEType(_DDSRPackage.Literals.SERVICE_EXCEPTION);
    _DDSRPackage.Literals.SERVICE_INTERFACE__INVARIANTS.setEType(_DDSRPackage.Literals.INVARIANT);
    _DDSRPackage.Literals.SERVICE_INTERFACE__DEPRECATION_REASON.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_INTERFACE__ADDED_BY.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_INTERFACE__DEPRECATED_BY.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_INTERFACE__REPLACED_BY.setEType(_DDSRPackage.Literals.SERVICE_INTERFACE);
    _DDSRPackage.Literals.SERVICE_INTERFACE__SECURITY.setEType(_DDSRPackage.Literals.SECURITY_REQUIREMENT);
    _DDSRPackage.Literals.LIFECYCLE_HOOK__PARAMETER.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.COMPONENT_REFERENCE__INTERFACE_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.COMPONENT_REFERENCE__TARGET.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.COMPONENT_REFERENCE__PARAMETER.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.COMPONENT_REFERENCE__BINDINGS.setEType(_DDSRPackage.Literals.REFERENCE_BINDING);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__FACTORY.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__IMPLEMENTATION_ID.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__DEFAULT_ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__IMMEDIATE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__CONFIGURATION_PID.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__SERVICE_INTERFACES.setEType(_DDSRPackage.Literals.SERVICE_INTERFACE);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__PROPERTIES.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__FACTORY_PROPERTIES.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__REFERENCES.setEType(_DDSRPackage.Literals.COMPONENT_REFERENCE);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__LIFECYCLE_HOOKS.setEType(_DDSRPackage.Literals.LIFECYCLE_HOOK);
    _DDSRPackage.Literals.COMPONENT_DESCRIPTION__PROVIDER.setEType(_DDSRPackage.Literals.SERVICE_PROVIDER);
    _DDSRPackage.Literals.SERVICE_PROVIDER__SYMBOLIC_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_PROVIDER__DESCRIPTIONS.setEType(_DDSRPackage.Literals.COMPONENT_DESCRIPTION);
    _DDSRPackage.Literals.SERVICE_PROVIDER__IMPLEMENTATIONS.setEType(_DDSRPackage.Literals.SERVICE_IMPLEMENTATION);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__IMPLEMENTATION_ID.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__SERVICE_INTERFACES.setEType(_DDSRPackage.Literals.SERVICE_INTERFACE);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__FLAVORS.setEType(_DDSRPackage.Literals.SERVICE_FLAVOR);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__PROPERTIES.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__COMPONENT_DESCRIPTION.setEType(_DDSRPackage.Literals.COMPONENT_DESCRIPTION);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__REPLACES.setEType(_DDSRPackage.Literals.SERVICE_IMPLEMENTATION);
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__CUTOVER_GRACE_MILLIS.setEType(getEcorePackage().getEClassifier("ELong"));
    _DDSRPackage.Literals.SERVICE_IMPLEMENTATION__CAPABILITIES.setEType(_DDSRPackage.Literals.CAPABILITY);
    _DDSRPackage.Literals.SERVICE_FLAVOR__OPERATION_FLAVORS.setEType(_DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR);
    _DDSRPackage.Literals.SERVICE_FLAVOR__CAPABILITIES.setEType(_DDSRPackage.Literals.CAPABILITY);
    _DDSRPackage.Literals.SERVICE_FLAVOR__SECURITY_SCHEMES.setEType(_DDSRPackage.Literals.SECURITY_SCHEME);
    _DDSRPackage.Literals.REST_FLAVOR__HOST.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.REST_FLAVOR__BASE_PATH.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.REST_FLAVOR__CONTENT_TYPES.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.MQTT_FLAVOR__BROKERS.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.MQTT_FLAVOR__REQUEST_TOPIC.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.MQTT_FLAVOR__RESPONSE_TOPIC.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.MQTT_FLAVOR__DEFAULT_RETAINED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR__OPERATION.setEType(_DDSRPackage.Literals.SERVICE_OPERATION);
    _DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR__CONSUMES.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_OPERATION_FLAVOR__PRODUCES.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR__PATH.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR__RETURN_CODES.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR__PARAMETER_BINDINGS.setEType(_DDSRPackage.Literals.REST_PARAMETER_BINDING);
    _DDSRPackage.Literals.REST_OPERATION_FLAVOR__EXCEPTION_BINDINGS.setEType(_DDSRPackage.Literals.REST_EXCEPTION_BINDING);
    _DDSRPackage.Literals.REST_PARAMETER_BINDING__PARAMETER.setEType(_DDSRPackage.Literals.PARAMETER);
    _DDSRPackage.Literals.REST_PARAMETER_BINDING__WIRE_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.REST_EXCEPTION_BINDING__EXCEPTION.setEType(_DDSRPackage.Literals.SERVICE_EXCEPTION);
    _DDSRPackage.Literals.REST_EXCEPTION_BINDING__STATUS.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__REQUEST_TOPIC.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__RESPONSE_TOPIC.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__RETAINED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__CORRELATION.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.MQTT_OPERATION_FLAVOR__RETURN_PATH.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SECURITY_REQUIREMENT__AUTHENTICATED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.SECURITY_REQUIREMENT__SCOPES.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME__ISSUER.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME__AUDIENCES.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME__JWKS_URI.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.BEARER_TOKEN_SCHEME__SCOPE_CLAIM.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.MUTUAL_TLS_SCHEME__TRUSTED_ISSUERS.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.PRINCIPAL__SUBJECT.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.PRINCIPAL__ISSUER.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.PRINCIPAL__SCOPES.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_REFERENCE__ID.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_REFERENCE__PROPERTIES.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.SERVICE_REFERENCE__PROVIDER.setEType(_DDSRPackage.Literals.SERVICE_PROVIDER);
    _DDSRPackage.Literals.SERVICE_REFERENCE__REGISTRATION.setEType(_DDSRPackage.Literals.SERVICE_REGISTRATION);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__REFERENCE.setEType(_DDSRPackage.Literals.SERVICE_REFERENCE);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__UNREGISTERED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.SERVICE_REGISTRATION__PROVIDER.setEType(_DDSRPackage.Literals.SERVICE_PROVIDER);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__IMPLEMENTATION.setEType(_DDSRPackage.Literals.SERVICE_IMPLEMENTATION);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__USING_SESSIONS.setEType(_DDSRPackage.Literals.CONSUMER_SESSION);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__PUBLISHED_BY.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_REGISTRATION__PRINCIPAL.setEType(_DDSRPackage.Literals.PRINCIPAL);
    _DDSRPackage.Literals.SERVICE_REGISTRATION__DOMAIN.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_REGISTRATION__CONSUMER_COUNT.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.CONSUMER_SESSION__CONSUMER_ID.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.CONSUMER_SESSION__ORIGIN.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.CONSUMER_SESSION__PRINCIPAL.setEType(_DDSRPackage.Literals.PRINCIPAL);
    _DDSRPackage.Literals.CONSUMER_SESSION__DOMAIN.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.CONSUMER_SESSION__LAST_RENEWAL.setEType(getEcorePackage().getEClassifier("EDate"));
    _DDSRPackage.Literals.CONSUMER_SESSION__CAPABILITIES.setEType(_DDSRPackage.Literals.CONSUMER_CAPABILITY);
    _DDSRPackage.Literals.CONSUMER_SESSION__ACQUISITIONS.setEType(_DDSRPackage.Literals.SERVICE_REGISTRATION);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__ID.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__DESCRIPTION.setEType(_DDSRPackage.Literals.COMPONENT_DESCRIPTION);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__PROPERTIES.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__SATISFIED_REFERENCES.setEType(_DDSRPackage.Literals.SATISFIED_REFERENCE);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__UNSATISFIED_REFERENCES.setEType(_DDSRPackage.Literals.UNSATISFIED_REFERENCE);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__FAILURE.setEType(_DDSRPackage.Literals.DIAGNOSTIC);
    _DDSRPackage.Literals.COMPONENT_CONFIGURATION__SERVICE.setEType(_DDSRPackage.Literals.SERVICE_REFERENCE);
    _DDSRPackage.Literals.SATISFIED_REFERENCE__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SATISFIED_REFERENCE__TARGET.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SATISFIED_REFERENCE__BOUND_SERVICES.setEType(_DDSRPackage.Literals.SERVICE_REFERENCE);
    _DDSRPackage.Literals.UNSATISFIED_REFERENCE__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.UNSATISFIED_REFERENCE__TARGET.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.UNSATISFIED_REFERENCE__TARGET_SERVICES.setEType(_DDSRPackage.Literals.SERVICE_REFERENCE);
    _DDSRPackage.Literals.DIAGNOSTIC__MESSAGE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.DIAGNOSTIC__SOURCE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.DIAGNOSTIC__CODE.setEType(getEcorePackage().getEClassifier("EInt"));
    _DDSRPackage.Literals.DIAGNOSTIC__DATA.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.DIAGNOSTIC__CHILDREN.setEType(_DDSRPackage.Literals.DIAGNOSTIC);
    _DDSRPackage.Literals.SERVICE_EVENT__REFERENCE.setEType(_DDSRPackage.Literals.SERVICE_REFERENCE);
    _DDSRPackage.Literals.SERVICE_EVENT__TIMESTAMP.setEType(getEcorePackage().getEClassifier("EDate"));
    _DDSRPackage.Literals.SERVICE_EVENT__REASON_CODE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_LISTENER__FILTER.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.SERVICE_REGISTRY__PUBLISH_HOOKS.setEType(_DDSRPackage.Literals.PUBLISH_HOOK);
    _DDSRPackage.Literals.SERVICE_REGISTRY__DISCOVERY_HOOKS.setEType(_DDSRPackage.Literals.DISCOVERY_HOOK);
    _DDSRPackage.Literals.SERVICE_REGISTRY__DISTRIBUTION_HOOKS.setEType(_DDSRPackage.Literals.DISTRIBUTION_HOOK);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__REFERENCES.setEType(_DDSRPackage.Literals.SERVICE_REFERENCE);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__REGISTRATIONS.setEType(_DDSRPackage.Literals.SERVICE_REGISTRATION);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__SESSIONS.setEType(_DDSRPackage.Literals.CONSUMER_SESSION);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__CONFIGURATIONS.setEType(_DDSRPackage.Literals.COMPONENT_CONFIGURATION);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__PROVIDERS.setEType(_DDSRPackage.Literals.SERVICE_PROVIDER);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__LISTENERS.setEType(_DDSRPackage.Literals.SERVICE_LISTENER);
    _DDSRPackage.Literals.LOCAL_SERVICE_REGISTRY__REMOTE.setEType(_DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY);
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY__ENDPOINT.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY__CATALOG.setEType(_DDSRPackage.Literals.SERVICE_INTERFACE);
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY__IMPLEMENTATIONS.setEType(_DDSRPackage.Literals.SERVICE_IMPLEMENTATION);
    _DDSRPackage.Literals.REMOTE_SERVICE_REGISTRY__PROVIDERS.setEType(_DDSRPackage.Literals.SERVICE_PROVIDER);
    _DDSRPackage.Literals.CAPABILITY__NAMESPACE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.CAPABILITY__ATTRIBUTES.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.REQUIREMENT__NAMESPACE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.REQUIREMENT__FILTER.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.REQUIREMENT__OPTIONAL.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.CONSUMER_CAPABILITY__CONSUMER_ID.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.CONSUMER_CAPABILITY__PROPERTIES.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.CONSUMER_CAPABILITY__REQUIREMENTS.setEType(_DDSRPackage.Literals.REQUIREMENT);
    _DDSRPackage.Literals.LANGUAGE_BINDING__SERVICE_INTERFACES.setEType(_DDSRPackage.Literals.SERVICE_INTERFACE);
    _DDSRPackage.Literals.LANGUAGE_BINDING__TARGET_PACKAGE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.LANGUAGE_BINDING__FILE_HEADER.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.LANGUAGE_BINDING__TYPE_MAPPINGS.setEType(_DDSRPackage.Literals.TYPE_MAPPING);
    _DDSRPackage.Literals.LANGUAGE_BINDING__PACKAGE_MAPPINGS.setEType(_DDSRPackage.Literals.PACKAGE_MAPPING);
    _DDSRPackage.Literals.TYPE_MAPPING__NEUTRAL_TYPE.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.TYPE_MAPPING__TARGET.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.TYPE_MAPPING__GENERATED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    _DDSRPackage.Literals.PACKAGE_MAPPING__NS_U_R_I.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.PACKAGE_MAPPING__TARGET.setEType(getEcorePackage().getEClassifier("EString"));
    _DDSRPackage.Literals.ARGUMENT__PARAMETER.setEType(_DDSRPackage.Literals.PARAMETER);
    _DDSRPackage.Literals.ARGUMENT__VALUE.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.SERVICE_INVOCATION__OPERATION.setEType(_DDSRPackage.Literals.SERVICE_OPERATION);
    _DDSRPackage.Literals.SERVICE_INVOCATION__ARGUMENTS.setEType(_DDSRPackage.Literals.ARGUMENT);
    _DDSRPackage.Literals.SERVICE_INVOCATION_RESULT__VALUE.setEType(_DDSRPackage.Literals.PROPERTY);
    _DDSRPackage.Literals.SERVICE_INVOCATION_RESULT__DIAGNOSTIC.setEType(_DDSRPackage.Literals.DIAGNOSTIC);
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/xmi/xmi-support.js
var ddsr = DDSRPackage.eINSTANCE;
EPackageRegistry.INSTANCE.set(DDSRPackage.eNS_URI, ddsr);
void DDSRFactory.eINSTANCE;
function createResourceSet() {
  const rs = new EResourceSetImpl();
  rs.getPackageRegistry().set(DDSRPackage.eNS_URI, ddsr);
  return rs;
}
function serializeToXmi(eObject, ...additionalRoots) {
  const resourceSet = createResourceSet();
  const resource = new XMIResource(URI.createURI("temp://serialize.xmi"));
  resourceSet.getResources().push(resource);
  resource.getContents().push(eObject);
  for (const root of additionalRoots) {
    resource.getContents().push(root);
  }
  return resource.saveToString();
}
function deserializeFromXmi(xmiString, baseUri = "temp://deserialize.xmi") {
  const resourceSet = createResourceSet();
  const resource = new XMIResource(URI.createURI(baseUri));
  resourceSet.getResources().push(resource);
  resource.loadFromString(xmiString);
  const contents = resource.getContents();
  const size = contents.size();
  if (size === 0) {
    throw new Error("XMI deserialization produced no content");
  }
  if (size === 1) {
    return contents.get(0);
  }
  const result = [];
  for (let i = 0; i < size; i++) {
    result.push(contents.get(i));
  }
  return result;
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/emf-util.js
function eClassName(obj) {
  if (obj && typeof obj === "object" && "eClass" in obj) {
    return obj.eClass?.()?.getName?.();
  }
  return void 0;
}
function toArray2(list2) {
  if (!list2)
    return [];
  if (Array.isArray(list2))
    return list2;
  if (typeof list2.size === "function") {
    const result = [];
    const size = list2.size();
    for (let i = 0; i < size; i++) {
      result.push(list2.get(i));
    }
    return result;
  }
  if (Symbol.iterator in list2) {
    return [...list2];
  }
  return [];
}
function asRoots(result) {
  if (result === void 0 || result === null)
    return [];
  return Array.isArray(result) ? result : [result];
}
function firstOfClass(roots, className) {
  return roots.find((r) => eClassName(r) === className);
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/client-origin.js
var ORIGIN_HEADER = "X-DDSR-Origin";
var UNNAMED = "unnamed";
var SEPARATOR = "/";
var PROCESS_RUNTIME_ID = newRuntimeId();
function newRuntimeId() {
  const cryptoObject = globalThis.crypto;
  if (cryptoObject?.randomUUID) {
    return cryptoObject.randomUUID();
  }
  return `r${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}
function sanitize(value) {
  let clean = "";
  for (const character of value) {
    const code = character.charCodeAt(0);
    clean += character === SEPARATOR || character === "," || code < 32 ? "_" : character;
  }
  return clean;
}
function make(label, runtimeId) {
  return {
    label,
    runtimeId,
    token: runtimeId === "" ? label : `${label}${SEPARATOR}${runtimeId}`
  };
}
function clientOrigin(label, runtimeId) {
  const name = label && label.trim() !== "" ? label : UNNAMED;
  const run = runtimeId && runtimeId.trim() !== "" ? runtimeId : PROCESS_RUNTIME_ID;
  return make(sanitize(name), sanitize(run));
}
function withOrigin(inner, origin) {
  return ((input, init) => {
    return inner(input, { ...init, headers: addOrigin(init?.headers, origin.token) });
  });
}
function addOrigin(headers, token) {
  if (headers instanceof Headers) {
    const copy = new Headers(headers);
    if (!copy.has(ORIGIN_HEADER)) {
      copy.set(ORIGIN_HEADER, token);
    }
    return copy;
  }
  if (Array.isArray(headers)) {
    return headers.some(([name]) => name.toLowerCase() === ORIGIN_HEADER.toLowerCase()) ? headers : [...headers, [ORIGIN_HEADER, token]];
  }
  const record = { ...headers ?? {} };
  const alreadySet = Object.keys(record).some((name) => name.toLowerCase() === ORIGIN_HEADER.toLowerCase());
  if (!alreadySet) {
    record[ORIGIN_HEADER] = token;
  }
  return record;
}

// ../emf.services/ddsr-ts-client/packages/ddsr-telemetry/dist/call-tracer.js
var NO_SPAN = {
  attribute() {
    return NO_SPAN;
  },
  failed() {
  },
  end() {
  }
};
var NO_TRACER = {
  calling() {
    return NO_SPAN;
  },
  serving() {
    return NO_SPAN;
  }
};
function carrierOver(fields) {
  return {
    set(name, value) {
      fields[name] = value;
    },
    get(name) {
      return fields[name];
    }
  };
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/broker-tracing.js
function withTracing(inner, tracer, base, origin) {
  return (async (input, init) => {
    const url = String(input);
    const method = init?.method ?? "GET";
    const context = {};
    const span = tracer.calling(brokerOperationOf(pathOf(url, base), method), carrierOver(context));
    span.attribute("rpc.system", "fennec.services").attribute("http.request.method", method).attribute("server.address", base).attribute("fennec.flavor", "REST").attribute("fennec.origin", origin);
    try {
      const response = await inner(input, { ...init, headers: withContext(init?.headers, context) });
      span.attribute("http.response.status_code", String(response.status));
      return response;
    } catch (error2) {
      span.failed(error2);
      throw error2;
    } finally {
      span.end();
    }
  });
}
function brokerOperationOf(path, method) {
  if (path === "/references" || path.startsWith("/references?")) {
    return "BrokerLookup/getServiceReferences";
  }
  if (/^\/references\/[^/]+\/heartbeat/.test(path)) {
    return "BrokerImplementations/heartbeat";
  }
  if (path === "/implementations") {
    return method === "PUT" ? "BrokerImplementations/modifyImplementation" : "BrokerImplementations/publishImplementation";
  }
  if (path === "/implementations/withdraw") {
    return "BrokerImplementations/withdrawImplementation";
  }
  if (path === "/catalog" || path.startsWith("/catalog?")) {
    return method === "POST" ? "BrokerCatalog/addCatalogEntry" : "BrokerCatalog/listCatalog";
  }
  if (/^\/catalog\/[^/?]+\/deprecate/.test(path)) {
    return "BrokerCatalog/deprecateCatalogEntry";
  }
  if (/^\/catalog\/[^/?]+/.test(path)) {
    return method === "DELETE" ? "BrokerCatalog/removeCatalogEntry" : "BrokerCatalog/getCatalogEntry";
  }
  if (/^\/consumers\/[^/?]+/.test(path)) {
    if (method === "PUT")
      return "BrokerSessions/putSession";
    if (method === "DELETE")
      return "BrokerSessions/deleteSession";
    return "BrokerSessions/getSession";
  }
  return `broker ${method}`;
}
function pathOf(url, base) {
  return url.startsWith(base) ? url.slice(base.length) : url;
}
function withContext(headers, context) {
  if (Object.keys(context).length === 0) {
    return headers ?? {};
  }
  if (headers instanceof Headers) {
    const copy = new Headers(headers);
    for (const [name, value] of Object.entries(context)) {
      copy.set(name, value);
    }
    return copy;
  }
  if (Array.isArray(headers)) {
    return [...headers, ...Object.entries(context)];
  }
  return { ...headers ?? {}, ...context };
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/broker-http.js
var REQUESTOR_HEADER = "X-DDSR-Requestor";
var SOURCE2 = "org.gecko.ddsr.client.ts";
var BrokerHttp = class {
  base;
  requestor;
  origin;
  fetchFn;
  constructor(options) {
    this.base = options.brokerUrl.replace(/\/+$/, "");
    this.origin = clientOrigin(options.originLabel, options.originRuntimeId);
    this.requestor = options.requestor ?? this.origin.token;
    this.fetchFn = withTracing(withOrigin(options.fetchFn ?? globalThis.fetch.bind(globalThis), this.origin), options.tracer ?? NO_TRACER, this.base, this.origin.token);
  }
  /** The origin token this client stamps on every request. */
  get originToken() {
    return this.origin.token;
  }
  get brokerUrl() {
    return this.base;
  }
  /** POST /implementations — provider plus interface stubs as siblings. */
  async publishImplementation(provider, interfaceStubs2) {
    return this.sendImplementation("/implementations", provider, interfaceStubs2);
  }
  /**
   * POST /implementations/withdraw — same body shape as publish. The
   * canonical withdraw is a POST, not the body-carrying DELETE (many
   * HTTP stacks refuse a DELETE entity; see DECISIONS_PARITY D14).
   */
  async withdrawImplementation(provider, interfaceStubs2) {
    return this.sendImplementation("/implementations/withdraw", provider, interfaceStubs2);
  }
  /** PUT /implementations — in-place modification (#55), same body shape as publish. */
  async modifyImplementation(provider, interfaceStubs2) {
    return this.sendImplementation("/implementations", provider, interfaceStubs2, "PUT");
  }
  /** GET /references — returns all roots of the multi-root response. */
  async getReferences(interfaceName, filter, flavors, consumerId, fingerprint2) {
    const params = new URLSearchParams({ interface: interfaceName });
    if (filter)
      params.set("filter", filter);
    if (flavors)
      params.set("flavors", flavors);
    if (consumerId)
      params.set("consumerId", consumerId);
    if (fingerprint2)
      params.set("fingerprint", fingerprint2);
    const response = await this.fetchFn(`${this.base}/references?${params}`, {
      headers: { Accept: "application/xml" }
    });
    if (!response.ok) {
      const body = await response.text();
      throw new Error(`lookup failed: ${response.status} \u2014 ${body.slice(0, 300)}`);
    }
    const text = await response.text();
    if (!text.trim())
      return [];
    return asRoots(deserializeFromXmi(text));
  }
  /** POST /catalog with X-DDSR-Requestor. */
  async addCatalogEntry(serviceInterface, requestor) {
    const response = await this.fetchFn(`${this.base}/catalog`, {
      method: "POST",
      headers: this.xmlHeaders(requestor),
      body: serializeToXmi(serviceInterface)
    });
    return this.readDiagnostic(response);
  }
  /**
   * PUT /catalog/{name}/deprecate — optional body with reason/replacedBy.
   * With the (name, sd1) catalog key the optional fingerprint addresses
   * one of several coexisting contracts; a bare name works only while
   * it is unambiguous.
   */
  async deprecateCatalogEntry(name, details, requestor, fingerprint2) {
    const response = await this.fetchFn(`${this.base}/catalog/${encodeURIComponent(name)}/deprecate${fingerprintQuery(fingerprint2)}`, {
      method: "PUT",
      headers: this.xmlHeaders(requestor),
      body: details ? serializeToXmi(details) : void 0
    });
    return this.readDiagnostic(response);
  }
  /** DELETE /catalog/{name} — optional fingerprint, see deprecateCatalogEntry. */
  async removeCatalogEntry(name, requestor, fingerprint2) {
    const response = await this.fetchFn(`${this.base}/catalog/${encodeURIComponent(name)}${fingerprintQuery(fingerprint2)}`, {
      method: "DELETE",
      headers: { Accept: "application/xml", [REQUESTOR_HEADER]: requestor ?? this.requestor }
    });
    return this.readDiagnostic(response);
  }
  /**
   * GET /catalog/{name} — undefined on 404 (plain-text body, no
   * Diagnostic). Several coexisting contracts under one name answer 409
   * unless the fingerprint picks one.
   */
  async getCatalogEntry(name, fingerprint2) {
    const response = await this.fetchFn(`${this.base}/catalog/${encodeURIComponent(name)}${fingerprintQuery(fingerprint2)}`, {
      headers: { Accept: "application/xml" }
    });
    if (response.status === 404)
      return void 0;
    if (!response.ok) {
      const body = await response.text();
      throw new Error(`catalog read failed: ${response.status} \u2014 ${body.slice(0, 300)}`);
    }
    const text = await response.text();
    if (!text.trim())
      return void 0;
    return firstOfClass(asRoots(deserializeFromXmi(text)), "ServiceInterface");
  }
  /**
   * PUT /consumers/{id} — the idempotent full replace of the acquisition
   * stage (ACQUISITION.md §4): acquire = add an id and PUT, release =
   * remove and PUT, heartbeat = an unchanged PUT. The wire form follows
   * the publish convention: the acquisition list travels as sibling
   * ServiceReference id-stubs (the model's acquisitions reference is
   * transient and never serialized).
   */
  async putConsumerSession(consumerId, acquiredReferenceIds, session) {
    const factory3 = DDSRFactory.eINSTANCE;
    const body = session ?? factory3.createConsumerSession();
    if (!body.consumerId)
      body.consumerId = consumerId;
    const roots = [body];
    for (const referenceId of acquiredReferenceIds) {
      const stub = factory3.createServiceReference();
      stub.id = referenceId;
      roots.push(stub);
    }
    const response = await this.fetchFn(`${this.base}/consumers/${encodeURIComponent(consumerId)}`, {
      method: "PUT",
      headers: this.xmlHeaders(),
      body: serializeToXmi(roots[0], ...roots.slice(1))
    });
    return this.readDiagnostic(response);
  }
  /** DELETE /consumers/{id} — shutdown-notify, releases all leases at once. */
  /**
   * Provider liveness (#52): `PUT /references/{id}/heartbeat?intervalSeconds=N`,
   * no body. The broker retires the registration with PROVIDER_LOST after
   * two missed heartbeats; 404 (code 212) means it no longer holds the
   * registration and the provider has to publish again.
   */
  async heartbeat(referenceId, intervalSeconds) {
    const params = new URLSearchParams({ intervalSeconds: String(intervalSeconds) });
    const response = await this.fetchFn(`${this.base}/references/${encodeURIComponent(referenceId)}/heartbeat?${params}`, {
      method: "PUT",
      headers: { Accept: "application/xml", [REQUESTOR_HEADER]: this.requestor }
    });
    return this.readDiagnostic(response);
  }
  async deleteConsumerSession(consumerId) {
    const response = await this.fetchFn(`${this.base}/consumers/${encodeURIComponent(consumerId)}`, {
      method: "DELETE",
      headers: { Accept: "application/xml" }
    });
    return this.readDiagnostic(response);
  }
  /** GET /consumers/{id} — what does the broker believe about this consumer? */
  async getConsumerSession(consumerId) {
    const response = await this.fetchFn(`${this.base}/consumers/${encodeURIComponent(consumerId)}`, {
      headers: { Accept: "application/xml" }
    });
    if (response.status === 404)
      return void 0;
    if (!response.ok) {
      const text2 = await response.text();
      throw new Error(`session read failed: ${response.status} \u2014 ${text2.slice(0, 300)}`);
    }
    const text = await response.text();
    if (!text.trim())
      return void 0;
    const roots = asRoots(deserializeFromXmi(text));
    const session = firstOfClass(roots, "ConsumerSession");
    if (!session)
      return void 0;
    const acquiredReferenceIds = roots.filter((r) => eClassName(r) === "ServiceReference").map((r) => r.id).filter((id) => !!id);
    return { session, acquiredReferenceIds };
  }
  async sendImplementation(path, provider, interfaceStubs2, method = "POST") {
    const replaces = toArray2(provider.implementations).map((impl) => impl.replaces).filter((r) => r !== void 0 && r !== null);
    const body = serializeToXmi(provider, ...interfaceStubs2, ...replaces);
    const response = await this.fetchFn(`${this.base}${path}`, {
      method,
      headers: this.xmlHeaders(),
      body
    });
    return this.readDiagnostic(response);
  }
  xmlHeaders(requestor) {
    return {
      "Content-Type": "application/xml",
      Accept: "application/xml",
      [REQUESTOR_HEADER]: requestor ?? this.requestor
    };
  }
  /**
   * Read a Diagnostic from any response, mirroring the Java client's
   * CatalogHttpProxy.readDiagnostic: the entity is read regardless of
   * status (4xx-with-Diagnostic works); a missing or unparseable body
   * becomes a synthesized ERROR diagnostic with code = HTTP status.
   */
  async readDiagnostic(response) {
    const text = await response.text().catch(() => "");
    if (text.trim()) {
      try {
        const diagnostic = firstOfClass(asRoots(deserializeFromXmi(text)), "Diagnostic");
        if (diagnostic)
          return normalizeDiagnostic(diagnostic);
      } catch {
      }
    }
    const synthesized = DDSRFactory.eINSTANCE.createDiagnostic();
    synthesized.severity = response.ok ? "OK" : "ERROR";
    synthesized.code = response.ok ? 0 : response.status;
    synthesized.message = text.trim() || `HTTP ${response.status}`;
    synthesized.source = SOURCE2;
    return synthesized;
  }
};
function normalizeDiagnostic(diagnostic) {
  if (!diagnostic.severity)
    diagnostic.severity = "OK";
  const code = diagnostic.code;
  if (code === void 0 || code === null || code === "") {
    diagnostic.code = 0;
  } else if (typeof code !== "number") {
    const parsed = Number(code);
    diagnostic.code = Number.isNaN(parsed) ? 0 : parsed;
  }
  return diagnostic;
}
function isError(diagnostic) {
  const severity = diagnostic?.severity;
  return severity === "ERROR" || severity === "CANCEL";
}
function fingerprintQuery(fingerprint2) {
  return fingerprint2 ? `?fingerprint=${encodeURIComponent(fingerprint2)}` : "";
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/fingerprint/service-description-fingerprint.js
import { createHash } from "node:crypto";
var FINGERPRINT_SCHEME = "sd1";
function fingerprint(serviceInterface) {
  if (!serviceInterface)
    return void 0;
  const hash = createHash("sha256").update(canonicalForm(serviceInterface), "utf8").digest("hex");
  return `${FINGERPRINT_SCHEME}:${hash}`;
}
function canonicalForm(serviceInterface) {
  if (!serviceInterface)
    return void 0;
  const lines = [];
  const status = serviceInterface.status || "ACTIVE";
  lines.push(`I|${esc(serviceInterface.name)}|version=${esc(serviceInterface.version)}|status=${status}`);
  const interfaceSecurity = serviceInterface.security;
  if (interfaceSecurity)
    lines.push(`  ${securityLine(interfaceSecurity)}`);
  const exceptions = sortByName(toArray2(serviceInterface.exceptions));
  for (const ex of exceptions) {
    lines.push(`  X|${esc(ex.name)}|type=${esc(ex.type)}|version=${esc(ex.version)}`);
    for (const property of sortByName(toArray2(ex.properties))) {
      lines.push(`    ${propertyLine(property)}`);
    }
  }
  for (const op of toArray2(serviceInterface.operations)) {
    const returnValue = op.returnValue;
    lines.push(`  O|${esc(op.name)}|returnType=${esc(returnValue?.type)}` + returnExtensions(returnValue));
    const operationSecurity = op.security;
    if (operationSecurity)
      lines.push(`    ${securityLine(operationSecurity)}`);
    for (const p of toArray2(op.parameters)) {
      lines.push(`    p|${esc(p.name)}|type=${esc(p.type)}|index=${intText(p.index)}|optional=${boolText(p.optional)}|defaultValue=${esc(p.defaultValue)}` + parameterExtensions(p));
    }
    for (const ex of sortByName(toArray2(op.exceptions))) {
      lines.push(`    x|${esc(ex.name)}`);
    }
  }
  return lines.join("\n");
}
function securityLine(requirement) {
  return `sec|authenticated=${boolText(requirement.authenticated)}|scopes=${sortedList(requirement.scopes)}`;
}
function sortedList(values) {
  const elements = toArray2(values).map((e) => String(e)).sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
  return `${elements.length}:${elements.map(escListElement).join(",")}`;
}
function parameterExtensions(p) {
  let out = "";
  const uri = eTypeUri(p.eType);
  if (uri)
    out += `|eType=${esc(uri)}`;
  out += boundFields(p, "lower", "upper");
  return out;
}
function returnExtensions(returnValue) {
  if (!returnValue)
    return "";
  let out = "";
  const uri = eTypeUri(returnValue.eType);
  if (uri)
    out += `|returnEType=${esc(uri)}`;
  out += boundFields(returnValue, "returnLower", "returnUpper");
  if (boolText(returnValue.optional) === "true")
    out += "|returnOptional=true";
  return out;
}
function eTypeUri(eType) {
  if (!eType)
    return void 0;
  const proxyURI = eType.eProxyURI?.();
  if (proxyURI)
    return proxyURI.toString();
  const classifier = eType;
  const nsURI = classifier.getEPackage?.()?.getNsURI?.();
  const name = classifier.getName?.();
  if (!name)
    return void 0;
  return nsURI ? `${nsURI}#//${name}` : name;
}
function boundFields(slot, lowerName, upperName) {
  const upper = boundOf(slot.upperBound);
  if (upper === 1)
    return "";
  return `|${lowerName}=${boundOf(slot.lowerBound)}|${upperName}=${upper}`;
}
function boundOf(raw) {
  if (raw === void 0 || raw === null || raw === "")
    return 1;
  const value = typeof raw === "number" ? Math.trunc(raw) : Number.parseInt(String(raw).trim(), 10);
  return Number.isNaN(value) ? 1 : value;
}
function sortByName(items) {
  return [...items].sort((a, b) => {
    const an = a.name;
    const bn = b.name;
    if (an == null && bn == null)
      return 0;
    if (an == null)
      return -1;
    if (bn == null)
      return 1;
    return an < bn ? -1 : an > bn ? 1 : 0;
  });
}
function propertyLine(property) {
  const raw = property.value;
  let tag;
  let value;
  switch (eClassName(property)) {
    case "StringProperty":
      tag = "S";
      value = esc(raw == null ? void 0 : String(raw));
      break;
    case "IntProperty":
      tag = "i";
      value = intText(raw);
      break;
    case "LongProperty":
      tag = "l";
      value = intText(raw);
      break;
    case "DoubleProperty":
      tag = "d";
      value = `bits:${doubleBits(raw)}`;
      break;
    case "FloatProperty":
      tag = "f";
      value = `bits:${floatBits(raw)}`;
      break;
    case "ShortProperty":
      tag = "s";
      value = intText(raw);
      break;
    case "BoolProperty":
      tag = "b";
      value = boolText(raw);
      break;
    case "StringListProperty": {
      tag = "SL";
      const elements = toArray2(raw).map((e) => escListElement(String(e)));
      value = `${elements.length}:${elements.join(",")}`;
      break;
    }
    default:
      tag = "?";
      value = esc(eClassName(property));
  }
  return `pr|${tag}|${esc(property.name)}|value=${value}`;
}
function intText(raw) {
  if (raw === void 0 || raw === null || raw === "")
    return "0";
  try {
    return BigInt(typeof raw === "number" ? Math.trunc(raw) : String(raw).trim()).toString();
  } catch {
    return "0";
  }
}
function boolText(raw) {
  return raw === true || raw === "true" ? "true" : "false";
}
function doubleBits(raw) {
  const view = new DataView(new ArrayBuffer(8));
  view.setFloat64(0, numberOf(raw));
  return view.getBigUint64(0).toString(16).padStart(16, "0");
}
function floatBits(raw) {
  const view = new DataView(new ArrayBuffer(4));
  view.setFloat32(0, numberOf(raw));
  return view.getUint32(0).toString(16).padStart(8, "0");
}
function numberOf(raw) {
  if (typeof raw === "number")
    return raw;
  if (raw === void 0 || raw === null || raw === "")
    return 0;
  const parsed = Number(raw);
  return Number.isNaN(parsed) ? 0 : parsed;
}
function esc(raw) {
  if (!raw)
    return "";
  let out = "";
  for (const c of raw) {
    switch (c) {
      case "\\":
        out += "\\\\";
        break;
      case "|":
        out += "\\|";
        break;
      case "\n":
        out += "\\n";
        break;
      case "\r":
        out += "\\r";
        break;
      default:
        out += c;
    }
  }
  return out;
}
function escListElement(raw) {
  return esc(raw).replaceAll(",", "\\,");
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/fingerprint/service-implementation-fingerprint.js
import { createHash as createHash2 } from "node:crypto";
var IMPL_FINGERPRINT_SCHEME = "im1";
function implementationFingerprint(implementation) {
  if (!implementation)
    return void 0;
  const hash = createHash2("sha256").update(implementationCanonicalForm(implementation), "utf8").digest("hex");
  return `${IMPL_FINGERPRINT_SCHEME}:${hash}`;
}
function implementationCanonicalForm(implementation) {
  if (!implementation)
    return void 0;
  const impl = implementation;
  const lines = [];
  lines.push(`IM|${esc(str(impl.implementationId))}|name=${esc(str(impl.name))}|version=${esc(str(impl.version))}`);
  for (const si of toArray2(impl.serviceInterfaces)) {
    lines.push(`  c|${fingerprint(si)}`);
  }
  for (const flavor of toArray2(impl.flavors)) {
    lines.push(`  ${flavorLine(flavor)}`);
    lines.push(...schemeLines(flavor));
    for (const opFlavor of toArray2(flavor.operationFlavors)) {
      lines.push(`    ${operationFlavorLine(opFlavor)}`);
      lines.push(...bindingLines(opFlavor));
    }
  }
  for (const property of sortByName(toArray2(impl.properties))) {
    lines.push(`  ${propertyLine(property)}`);
  }
  return lines.join("\n");
}
function flavorLine(flavor) {
  const cls = eClassName(flavor);
  let line = `F|${cls}|${esc(str(flavor.name))}|kind=${enumText(flavor.kind, "REST")}`;
  if (cls === "RestFlavor") {
    line += `|host=${esc(str(flavor.host))}|basePath=${esc(str(flavor.basePath))}|contentTypes=${list(flavor.contentTypes)}`;
  } else if (cls === "MqttFlavor") {
    line += `|brokers=${list(flavor.brokers)}|requestTopic=${esc(str(flavor.requestTopic))}|responseTopic=${esc(str(flavor.responseTopic))}|defaultQos=${enumText(flavor.defaultQos, "AT_LEAST_ONCE")}|defaultRetained=${boolWithDefault(flavor.defaultRetained, false)}`;
  }
  return line;
}
function schemeLines(flavor) {
  const schemes = sortByName(toArray2(flavor.securitySchemes));
  return schemes.map((scheme) => {
    const cls = eClassName(scheme);
    let line = `    sch|${cls}|${esc(str(scheme.name))}|kind=${enumText(scheme.kind, "BEARER_TOKEN")}`;
    if (cls === "BearerTokenScheme") {
      line += `|issuer=${esc(str(scheme.issuer))}|audiences=${sortedList(scheme.audiences)}|jwksUri=${esc(str(scheme.jwksUri))}|scopeClaim=${esc(str(scheme.scopeClaim))}`;
    } else if (cls === "MutualTlsScheme") {
      line += `|trustedIssuers=${sortedList(scheme.trustedIssuers)}`;
    }
    return line;
  });
}
function bindingLines(opFlavor) {
  if (eClassName(opFlavor) !== "RestOperationFlavor")
    return [];
  const lines = [];
  const parameterBindings = toArray2(opFlavor.parameterBindings);
  for (const binding of sortByBoundName(parameterBindings, "parameter")) {
    const parameter = binding.parameter;
    lines.push(`      pb|${esc(parameter?.name)}|binding=${enumText(binding.binding, "BODY")}|wireName=${esc(str(binding.wireName))}`);
  }
  const exceptionBindings = toArray2(opFlavor.exceptionBindings);
  for (const binding of sortByBoundName(exceptionBindings, "exception")) {
    const raised = binding.exception;
    lines.push(`      xb|${esc(raised?.name)}|status=${statusText(binding.status)}`);
  }
  return lines;
}
function statusText(raw) {
  if (raw === void 0 || raw === null || raw === "")
    return "500";
  const value = typeof raw === "number" ? Math.trunc(raw) : Number.parseInt(String(raw).trim(), 10);
  return Number.isNaN(value) ? "500" : String(value);
}
function sortByBoundName(bindings, feature) {
  return [...bindings].sort((a, b) => {
    const an = a[feature]?.name;
    const bn = b[feature]?.name;
    if (an == null && bn == null)
      return 0;
    if (an == null)
      return -1;
    if (bn == null)
      return 1;
    return an < bn ? -1 : an > bn ? 1 : 0;
  });
}
function operationFlavorLine(opFlavor) {
  const cls = eClassName(opFlavor);
  const operation = opFlavor.operation;
  let line = `o|${cls}|${esc(str(opFlavor.name))}|operation=${esc(operation?.name)}|consumes=${list(opFlavor.consumes)}|produces=${list(opFlavor.produces)}`;
  if (cls === "RestOperationFlavor") {
    line += `|method=${enumText(opFlavor.method, "GET")}|path=${esc(str(opFlavor.path))}|returnCodes=${list(opFlavor.returnCodes)}`;
  } else if (cls === "MqttOperationFlavor") {
    line += `|requestTopic=${esc(str(opFlavor.requestTopic))}|responseTopic=${esc(str(opFlavor.responseTopic))}|qos=${enumText(opFlavor.qos, "AT_MOST_ONCE")}|retained=${boolWithDefault(opFlavor.retained, false)}|correlation=${boolWithDefault(opFlavor.correlation, true)}|returnPath=${esc(str(opFlavor.returnPath))}`;
  }
  return line;
}
function list(values) {
  const elements = toArray2(values).map((e) => escListElement(String(e)));
  return `${elements.length}:${elements.join(",")}`;
}
function enumText(raw, modelDefault) {
  if (raw === void 0 || raw === null || raw === "")
    return modelDefault;
  return esc(String(raw));
}
function boolWithDefault(raw, modelDefault) {
  if (raw === void 0 || raw === null || raw === "")
    return String(modelDefault);
  return raw === true || raw === "true" ? "true" : "false";
}
function str(raw) {
  return raw == null ? void 0 : String(raw);
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/properties.js
var factory = DDSRFactory.eINSTANCE;
var FINGERPRINT_PROPERTY = "ddsr.fingerprint";
function propertyValue(property) {
  const raw = property.value;
  switch (eClassName(property)) {
    case "StringProperty":
      return raw === void 0 || raw === null ? void 0 : String(raw);
    case "IntProperty":
    case "ShortProperty":
    case "LongProperty":
    case "DoubleProperty":
    case "FloatProperty":
      return raw === void 0 || raw === null || raw === "" ? 0 : Number(raw);
    case "BoolProperty":
      return raw === true || raw === "true";
    case "StringListProperty":
      return toArray2(property.value).map((v) => String(v));
    default:
      return raw === void 0 || raw === null ? void 0 : String(raw);
  }
}
function propertiesOf(holder) {
  const result = /* @__PURE__ */ new Map();
  for (const property of toArray2(holder.properties)) {
    const name = property.name;
    if (!name)
      continue;
    const value = propertyValue(property);
    if (value !== void 0)
      result.set(name, value);
  }
  return result;
}
function propertyOf(holder, name) {
  for (const property of toArray2(holder.properties)) {
    if (property.name === name)
      return propertyValue(property);
  }
  return void 0;
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/provider-impl.js
var DdsrProviderImpl = class {
  broker;
  registrations = /* @__PURE__ */ new Map();
  constructor(broker) {
    this.broker = broker;
  }
  /** What this provider published and has not withdrawn, for the runtime snapshot (#167). */
  published() {
    return [...this.registrations.values()];
  }
  async publish(provider, implementation) {
    const implementations = toArray2(provider.implementations);
    if (!implementations.includes(implementation)) {
      throw new DdsrClientError("implementation must be contained in provider.implementations");
    }
    if (implementations.length !== 1) {
      throw new DdsrClientError(`the broker accepts exactly one implementation per publish, got ${implementations.length}`);
    }
    const stubs = interfaceStubs(implementation);
    if (stubs.length === 0) {
      throw new DdsrClientError("implementation references no ServiceInterface");
    }
    const published = await this.publishInternal(provider, implementation, stubs);
    const registration = new RegistrationImpl(this.broker, provider, implementation, stubs, published.reference, published.diagnostic, (r) => this.registrations.delete(r.reference.id ?? ""));
    this.registrations.set(published.reference.id ?? "", registration);
    return registration;
  }
  /** The publish protocol without the handle: what the broker assigned and what it said. */
  async publishInternal(provider, implementation, stubs) {
    const held = await this.brokerHeldReference(provider, implementation, stubs[0].name);
    if (held?.identical) {
      console.info(`[ddsr] publish skipped for '${implementation.implementationId}': broker already holds an identical registration (im1 match), reusing ${held.reference.id}`);
      return { reference: held.reference, diagnostic: synthAlreadyPublished() };
    }
    if (held?.sameContract) {
      const modified = await this.broker.modifyImplementation(provider, stubs);
      if (!isError(modified)) {
        const refreshed = await this.discoverReference(provider, implementation, stubs[0].name) ?? held.reference;
        return { reference: refreshed, diagnostic: modified };
      }
      console.info(`[ddsr] modify of '${implementation.implementationId}' refused ([${modified.code}] ${modified.message ?? ""}) \u2014 publishing instead`);
    }
    const diagnostic = await this.broker.publishImplementation(provider, stubs);
    if (isError(diagnostic)) {
      throw new DdsrClientError(`publish failed: [${diagnostic.code}] ${diagnostic.message ?? "unknown error"}`, diagnostic);
    }
    if (diagnostic.severity === "WARNING") {
      console.warn(`[ddsr] publish warning: ${diagnostic.message}`);
    }
    const reference = await this.discoverReference(provider, implementation, stubs[0].name) ?? pendingReference(implementation);
    return { reference, diagnostic };
  }
  registrationOf(referenceId) {
    return this.registrations.get(referenceId);
  }
  /**
   * Provider liveness (#52, UPDATE_POLICY.md §4): one heartbeat per live
   * registration, promising the next in `intervalSeconds`. A registration
   * the broker no longer knows (404 / code 212 — broker restart, cold
   * cache, retired for an earlier silence) is published again through the
   * regular publish protocol and the handle rebound to the fresh
   * reference, so the application's Registration stays valid. Best-effort:
   * failures are logged, never thrown.
   *
   * @returns the number of registrations the broker acknowledged
   */
  async heartbeatAll(intervalSeconds) {
    let acknowledged = 0;
    for (const registration of [...this.registrations.values()]) {
      if (registration.isWithdrawn())
        continue;
      try {
        if (await this.heartbeat(registration, intervalSeconds))
          acknowledged++;
      } catch (error2) {
        console.warn(`[ddsr] heartbeat for '${registration.implementation.implementationId}' failed, retrying next interval: ${String(error2)}`);
      }
    }
    return acknowledged;
  }
  async heartbeat(registration, intervalSeconds) {
    const stubs = interfaceStubs(registration.implementation);
    let referenceId = registration.reference.id;
    if (!referenceId || referenceId.startsWith("pending:")) {
      const found = await this.discoverReference(registration.provider, registration.implementation, stubs[0]?.name);
      if (!found?.id)
        return false;
      this.rekey(registration, found, registration.diagnostic());
      referenceId = found.id;
    }
    const diagnostic = await this.broker.heartbeat(referenceId, intervalSeconds);
    if (!isError(diagnostic))
      return true;
    if (diagnostic.code !== CODE_IMPL_NOT_PUBLISHED) {
      console.warn(`[ddsr] heartbeat for ${referenceId} refused: [${diagnostic.code}] ${diagnostic.message ?? ""}`);
      return false;
    }
    console.warn(`[ddsr] broker no longer holds registration ${referenceId} of '${registration.implementation.implementationId}' \u2014 publishing again`);
    const republished = await this.publishInternal(registration.provider, registration.implementation, stubs);
    this.rekey(registration, republished.reference, republished.diagnostic);
    const fresh = republished.reference.id;
    if (!fresh || fresh.startsWith("pending:"))
      return false;
    console.info(`[ddsr] republished '${registration.implementation.implementationId}' as ${fresh} (was ${referenceId})`);
    return !isError(await this.broker.heartbeat(fresh, intervalSeconds));
  }
  rekey(registration, reference, diagnostic) {
    this.registrations.delete(registration.reference.id ?? "");
    registration.rebind(reference, diagnostic);
    this.registrations.set(reference.id ?? "", registration);
  }
  /**
   * Withdraw every live registration, awaiting the broker's
   * confirmations. Part of the client shutdown path (D2/FR-P3).
   */
  async withdrawAll() {
    const open = [...this.registrations.values()].filter((r) => !r.isWithdrawn());
    const failures = [];
    for (const registration of open) {
      try {
        await registration.withdraw();
      } catch (error2) {
        failures.push(String(error2));
      }
    }
    if (failures.length > 0) {
      throw new DdsrClientError(`withdraw on close failed: ${failures.join("; ")}`);
    }
  }
  /**
   * The three-valued reconnect check (TS mirror of the Java client's
   * brokerHeldReference): a reference the broker already holds counts
   * as OURS, unchanged, exactly when its provider name matches and its
   * `ddsr.impl.fingerprint` decoration equals the locally computed im1
   * — im1 composes implementationId, endpoints and the sd1 contract
   * tokens, so an exact match can only be this implementation. Any
   * drift returns undefined (publish; the broker retires the old
   * entry), with the drift direction logged: sd1 equal → endpoint/
   * property drift, sd1 different → contract drift (warning).
   */
  async brokerHeldReference(provider, implementation, interfaceName) {
    if (!interfaceName || !provider.name)
      return void 0;
    const localIm1 = implementationFingerprint(implementation);
    let drifted;
    try {
      for (const root of await this.broker.getReferences(interfaceName)) {
        if (eClassName(root) !== "LocalServiceRegistry")
          continue;
        const registry = root;
        for (const reference of toArray2(registry.references)) {
          if (reference.provider?.name !== provider.name)
            continue;
          const candidateImpl = toArray2(reference.provider?.implementations)[0];
          if (candidateImpl && (candidateImpl.name !== implementation.name || candidateImpl.version !== implementation.version))
            continue;
          if (stringProperty(reference, "ddsr.impl.fingerprint") === localIm1) {
            return { reference, identical: true, sameContract: true };
          }
          drifted ??= reference;
        }
      }
    } catch {
      return void 0;
    }
    if (!drifted)
      return void 0;
    const sameContract = sd1Match(drifted, implementation);
    if (sameContract) {
      console.info(`[ddsr] modifying '${implementation.implementationId}' in place: broker holds ${drifted.id} with same contract (sd1) but drifted endpoint/properties (im1)`);
    } else {
      console.warn(`[ddsr] re-publishing '${implementation.implementationId}': broker holds ${drifted.id} with a DIFFERENT contract (sd1 drift) \u2014 catalog and local model disagree`);
    }
    return { reference: drifted, identical: false, sameContract };
  }
  /**
   * The publish response carries no reference id, so mirror the Java
   * client: look the interface up and match by implementationId (and,
   * as fallback, by provider name).
   */
  async discoverReference(provider, implementation, interfaceName) {
    if (!interfaceName)
      return void 0;
    try {
      const roots = await this.broker.getReferences(interfaceName);
      for (const root of roots) {
        if (eClassName(root) !== "LocalServiceRegistry")
          continue;
        const registry = root;
        const references = toArray2(registry.references);
        for (const remoteProvider of toArray2(registry.providers)) {
          for (const impl of toArray2(remoteProvider.implementations)) {
            const idMatch = implementation.implementationId && impl.implementationId === implementation.implementationId;
            const nameMatch = remoteProvider.name === provider.name;
            if (!idMatch && !nameMatch)
              continue;
            const reference = references.find((r) => r.provider === remoteProvider || r.provider?.name === remoteProvider.name);
            if (reference?.id)
              return reference;
          }
        }
      }
    } catch (error2) {
      console.error(`[ddsr] reference discovery after publish failed: ${String(error2)}`);
    }
    return void 0;
  }
};
function interfaceStubs(implementation) {
  return toArray2(implementation.serviceInterfaces);
}
function stringProperty(reference, name) {
  for (const property of toArray2(reference.properties)) {
    if (property.name === name && eClassName(property) === "StringProperty") {
      const value = propertyValue(property);
      return value === void 0 ? void 0 : String(value);
    }
  }
  return void 0;
}
function sd1Match(reference, implementation) {
  const interfaces = toArray2(implementation.serviceInterfaces);
  return interfaces.every((si) => {
    const key = interfaces.length === 1 ? "ddsr.fingerprint" : `ddsr.fingerprint.${si.name}`;
    return stringProperty(reference, key) === fingerprint(si);
  });
}
var CODE_IMPL_NOT_PUBLISHED = 212;
function pendingReference(implementation) {
  const reference = DDSRFactory.eINSTANCE.createServiceReference();
  reference.id = `pending:${implementation.name}`;
  return reference;
}
var RegistrationImpl = class {
  broker;
  provider;
  implementation;
  stubs;
  /** Mutable on purpose: the heartbeat rebinds the handle after a republish (#52). */
  reference;
  publishDiagnostic;
  withdrawn = false;
  inFlight;
  onWithdrawn;
  constructor(broker, provider, implementation, stubs, reference, publishDiagnostic, onWithdrawn) {
    this.broker = broker;
    this.provider = provider;
    this.implementation = implementation;
    this.stubs = stubs;
    this.reference = reference;
    this.publishDiagnostic = publishDiagnostic;
    this.onWithdrawn = onWithdrawn;
  }
  /** Carries the handle over to a fresh broker reference (#52); the application keeps its Registration. */
  rebind(reference, diagnostic) {
    this.reference = reference;
    this.publishDiagnostic = diagnostic;
  }
  /** The diagnostic of the last broker interaction (publish/withdraw). */
  diagnostic() {
    return this.publishDiagnostic;
  }
  isWithdrawn() {
    return this.withdrawn;
  }
  /**
   * Idempotent; resolves only after the broker confirmed the
   * unregistration — at that point the UNREGISTERING event has been
   * fanned out to consumers, so the caller may shut its endpoint down.
   */
  async update() {
    const diagnostic = await this.broker.modifyImplementation(this.provider, this.stubs);
    if (!isError(diagnostic)) {
      this.publishDiagnostic = diagnostic;
    }
    return diagnostic;
  }
  async withdraw() {
    if (this.withdrawn)
      return synthOk();
    if (this.inFlight)
      return this.inFlight;
    this.inFlight = (async () => {
      try {
        const diagnostic = await this.broker.withdrawImplementation(this.provider, this.stubs);
        if (!isError(diagnostic)) {
          this.withdrawn = true;
          this.publishDiagnostic = diagnostic;
          this.onWithdrawn?.(this);
        }
        return diagnostic;
      } finally {
        this.inFlight = void 0;
      }
    })();
    return this.inFlight;
  }
};
function synthAlreadyPublished() {
  const diagnostic = DDSRFactory.eINSTANCE.createDiagnostic();
  diagnostic.severity = "OK";
  diagnostic.code = 0;
  diagnostic.source = "org.gecko.ddsr.client.ts";
  diagnostic.message = "already published \u2014 broker holds an identical registration (im1 match)";
  return diagnostic;
}
function synthOk() {
  const diagnostic = DDSRFactory.eINSTANCE.createDiagnostic();
  diagnostic.severity = "OK";
  diagnostic.code = 0;
  diagnostic.source = "org.gecko.ddsr.client.ts";
  diagnostic.message = "already withdrawn";
  return diagnostic;
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/proxy/invocation-handler.js
async function invokeOperation(operationName, params, serviceInterface, flavors, flavorPlugins) {
  const operation = findOperation(serviceInterface, operationName);
  if (!operation) {
    throw new Error(`Operation '${operationName}' not found on interface '${serviceInterface.name}'`);
  }
  for (const flavor of flavors) {
    const plugin = flavorPlugins.find((p) => p.canHandle(flavor));
    if (!plugin)
      continue;
    const opFlavor = findOperationFlavor(flavor, operationName);
    if (!opFlavor)
      continue;
    return plugin.invoke(operation, params, flavor, opFlavor);
  }
  throw new Error(`No FlavorPlugin can handle operation '${operationName}' on '${serviceInterface.name}'. Available flavors: [${flavors.map((f) => f.kind).join(", ")}]`);
}
function findOperation(serviceInterface, name) {
  for (const op of serviceInterface.operations) {
    if (op.name === name)
      return op;
  }
  return void 0;
}
function findOperationFlavor(flavor, operationName) {
  for (const opFlavor of flavor.operationFlavors) {
    if (opFlavor.name === operationName || opFlavor.operation?.name === operationName) {
      return opFlavor;
    }
  }
  return void 0;
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/proxy/service-locator-impl.js
var ServiceLocatorImpl = class {
  reference;
  implementation;
  serviceInterface;
  _flavors;
  _plugins;
  tracking;
  _state = "LIVE";
  constructor(reference, implementation, serviceInterface, flavors, plugins, tracking) {
    this.reference = reference;
    this.implementation = implementation;
    this.serviceInterface = serviceInterface;
    this._flavors = flavors;
    this._plugins = plugins;
    this.tracking = tracking;
  }
  get state() {
    return this._state;
  }
  get interfaceName() {
    return this.tracking?.interfaceName ?? this.serviceInterface.name ?? "";
  }
  get filter() {
    return this.tracking?.filter;
  }
  restFlavor() {
    return this._flavors.find((f) => f.kind === FlavorKind.REST || f.eClass?.()?.getName?.() === "RestFlavor");
  }
  flavors() {
    return [...this._flavors];
  }
  /** Called by the consumer's tracker when an event names this locator's reference. */
  onEvent(event, greedy) {
    switch (event.type) {
      case "MODIFIED": {
        const fresh = selfContainedImplementation(event.reference);
        if (fresh && event.reference) {
          this.reference = event.reference;
          this.implementation = fresh;
          this._flavors = toArray2(fresh.flavors);
          this._state = "LIVE";
        } else {
          this._state = "MODIFIED";
        }
        break;
      }
      case "UNREGISTERING":
        this._state = event.reasonCode === "COLDIFIED" ? "STALE" : "REBIND";
        break;
      case "RETIRED":
        this._state = "REBIND";
        break;
      case "UPGRADE_AVAILABLE":
        if (greedy)
          this._state = "REBIND";
        break;
      default:
        break;
    }
  }
  async rebind(excludeCurrent) {
    if (!this.tracking)
      return this._state === "LIVE";
    const currentId = this.reference.id;
    const candidates = await this.tracking.resolve(this.tracking.interfaceName, this.tracking.filter);
    let chosen;
    if (!excludeCurrent && currentId) {
      chosen = candidates.find((c) => c.reference.id === currentId);
    }
    chosen ??= candidates.find((c) => !currentId || c.reference.id !== currentId);
    if (!chosen)
      return false;
    this.reference = chosen.reference;
    this.implementation = chosen.implementation;
    this.serviceInterface = chosen.serviceInterface;
    this._flavors = chosen.flavors;
    this._state = "LIVE";
    if (currentId !== this.reference.id) {
      console.info(`[ddsr] ${this.tracking.interfaceName}: rebound ${currentId} -> ${this.reference.id}`);
      this.tracking.onRebound?.(this, currentId);
    }
    return true;
  }
  async ensureBound() {
    if (this._state === "LIVE" || !this.tracking)
      return;
    const was = this._state;
    if (!await this.rebind(was === "REBIND")) {
      throw new DdsrClientError(`service ${this.interfaceName} (${this.reference.id}) is not available: ` + (was === "STALE" ? "parked and not rehydrated" : "no other registration matches"));
    }
  }
  async invoke(operationName, params) {
    await this.ensureBound();
    try {
      return await this.invokeBound(operationName, params ?? {});
    } catch (error2) {
      if (!(error2 instanceof DdsrTransportError) || !this.tracking || !await this.rebind(true)) {
        throw error2;
      }
      return this.invokeBound(operationName, params ?? {});
    }
  }
  invokeBound(operationName, params) {
    return invokeOperation(operationName, params, this.serviceInterface, this._flavors, this._plugins);
  }
};
function selfContainedImplementation(reference) {
  const provider = reference?.provider;
  const implementations = toArray2(provider?.implementations);
  return implementations.length === 1 ? implementations[0] : void 0;
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/proxy/service-proxy.js
function serviceProxy(locator2, exceptions = {}) {
  return new Proxy({}, {
    get: (_target, prop) => {
      if (typeof prop !== "string" || prop === "then")
        return void 0;
      return (...args) => {
        const operation = toArray2(locator2.serviceInterface.operations).find((o) => o.name === prop);
        const params = {};
        if (operation) {
          const parameters = toArray2(operation.parameters);
          for (let i = 0; i < parameters.length && i < args.length; i++) {
            const name = parameters[i].name;
            if (name)
              params[name] = args[i];
          }
        } else if (args.length === 1 && typeof args[0] === "object" && args[0] !== null) {
          Object.assign(params, args[0]);
        }
        return locator2.invoke(prop, params).catch((error2) => {
          if (error2 instanceof DdsrServiceError && exceptions[error2.exception.type]) {
            throw new exceptions[error2.exception.type](error2.message, error2);
          }
          throw error2;
        });
      };
    }
  });
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/consumer-impl.js
var DdsrConsumerImpl = class {
  broker;
  flavorPlugins;
  supportedFlavors;
  consumerId;
  listeners;
  /** UPDATE_POLICY.md §3: rebind to the successor on UPGRADE_AVAILABLE instead of waiting for the retire. */
  greedyRebind;
  /** Tracked locators by the reference id they are bound to (#57). */
  trackedByReference = /* @__PURE__ */ new Map();
  /** Interfaces for which the internal tracking listener is registered. */
  trackedInterfaces = /* @__PURE__ */ new Set();
  trackingListener = (event) => this.onTrackedEvent(event);
  constructor(broker, flavorPlugins, supportedFlavors, listeners, consumerId, greedyRebind = false) {
    this.broker = broker;
    this.flavorPlugins = flavorPlugins;
    this.supportedFlavors = supportedFlavors;
    this.listeners = listeners;
    this.consumerId = consumerId;
    this.greedyRebind = greedyRebind;
  }
  /**
   * @param fingerprint contract addressing (ACQUISITION.md §11.2): when
   *   set, the broker only returns implementations whose catalog
   *   contract hashes to exactly this sd1 value — compatibility by
   *   identity, no range semantics.
   */
  async find(interfaceName, filter, fingerprint2) {
    const flavors = this.supportedFlavors.length > 0 ? this.supportedFlavors.join(",") : void 0;
    const roots = await this.broker.getReferences(interfaceName, filter, flavors, this.consumerId, fingerprint2);
    const locators = this.parseLocators(roots, interfaceName, filter);
    for (const locator2 of locators)
      this.track(locator2);
    return locators;
  }
  /** Every locator this consumer tracks, for the runtime snapshot (#167). */
  tracked() {
    const all = [];
    for (const set2 of this.trackedByReference.values())
      all.push(...set2);
    return all;
  }
  /** How this consumer names itself to the broker, when it does. */
  identity() {
    return this.consumerId;
  }
  /** The transports this consumer told the broker it speaks. */
  flavorsSpoken() {
    return [...this.supportedFlavors];
  }
  // ------------------------------------------------------------------
  // Locator tracking (#57): locators follow their service
  // ------------------------------------------------------------------
  /** Raw resolution for a rebinding locator — the same lookup as find(), no new locators. */
  async resolve(interfaceName, filter) {
    const flavors = this.supportedFlavors.length > 0 ? this.supportedFlavors.join(",") : void 0;
    const roots = await this.broker.getReferences(interfaceName, filter, flavors, this.consumerId);
    return this.parseLocators(roots, interfaceName, filter).map((l) => ({
      reference: l.reference,
      implementation: l.implementation,
      serviceInterface: l.serviceInterface,
      flavors: l.flavors()
    }));
  }
  track(locator2) {
    this.rekey(locator2, void 0);
    const interfaceName = locator2.interfaceName;
    if (interfaceName && !this.trackedInterfaces.has(interfaceName)) {
      this.trackedInterfaces.add(interfaceName);
      this.listeners.add(interfaceName, void 0, this.trackingListener);
    }
  }
  rekey(locator2, previousReferenceId) {
    if (previousReferenceId)
      this.trackedByReference.get(previousReferenceId)?.delete(locator2);
    const id = locator2.reference.id;
    if (!id)
      return;
    let set2 = this.trackedByReference.get(id);
    if (!set2) {
      set2 = /* @__PURE__ */ new Set();
      this.trackedByReference.set(id, set2);
    }
    set2.add(locator2);
  }
  onTrackedEvent(event) {
    const id = event.reference?.id;
    if (!id)
      return;
    for (const locator2 of this.trackedByReference.get(id) ?? []) {
      locator2.onEvent(event, this.greedyRebind);
    }
  }
  /** Test hook: number of locators currently tracked. */
  trackedLocatorCount() {
    let n = 0;
    for (const set2 of this.trackedByReference.values())
      n += set2.size;
    return n;
  }
  async findOne(interfaceName, filter, fingerprint2) {
    const locators = await this.find(interfaceName, filter, fingerprint2);
    return locators[0];
  }
  /**
   * A flavor plugin arrived after the client was built — from a module
   * that loaded later, or a registry that discovered it.
   *
   * The plugin list is read on every find() rather than frozen at
   * construction, so a late arrival takes effect at once; what has to
   * come with it is `supportedFlavors`, which goes to the broker as the
   * filter deciding which implementations are worth returning. Left
   * behind, the broker would keep answering against the old set and the
   * new transport would never see a service to talk to.
   *
   * The mirror of ProviderImpl's late transport binding, and named after
   * it: the arrival of a capability has to be acted on, because a
   * consumer may already be waiting on it.
   */
  flavorAvailable(plugin) {
    if (this.flavorPlugins.includes(plugin))
      return;
    this.flavorPlugins.push(plugin);
    if (plugin.flavorKind && !this.supportedFlavors.includes(plugin.flavorKind)) {
      this.supportedFlavors.push(plugin.flavorKind);
    }
  }
  /**
   * The plugin is gone — its module was unloaded, or its registration
   * withdrawn. Its kind stops being offered to the broker unless another
   * plugin still handles it.
   */
  flavorUnavailable(plugin) {
    const at = this.flavorPlugins.indexOf(plugin);
    if (at < 0)
      return;
    this.flavorPlugins.splice(at, 1);
    const stillHandled = this.flavorPlugins.some((p) => p.flavorKind === plugin.flavorKind);
    if (!stillHandled) {
      const kindAt = this.supportedFlavors.indexOf(plugin.flavorKind);
      if (kindAt >= 0)
        this.supportedFlavors.splice(kindAt, 1);
    }
  }
  addServiceListener(interfaceName, filter, listener) {
    return this.listeners.add(interfaceName, filter, listener);
  }
  release(referenceId) {
    this.listeners.forgetReference(referenceId);
  }
  removeServiceListener(listener) {
    this.listeners.remove(listener);
  }
  /**
   * FR-Sync-Reconnect: pull one find() per distinct subscribed
   * interface. Each find() re-populates the reference-id → interfaces
   * map, which is what routes later UNREGISTERING events. A failing
   * lookup is logged per interface and does not stop the others.
   */
  async refreshFromSnapshot() {
    for (const interfaceName of this.listeners.subscribedInterfaces()) {
      try {
        await this.find(interfaceName, void 0);
      } catch (error2) {
        console.error(`[ddsr] snapshot refresh for '${interfaceName}' failed: ${String(error2)}`);
      }
    }
  }
  async getService(interfaceName, filter) {
    const locator2 = await this.findOne(interfaceName, filter);
    if (!locator2)
      return void 0;
    return serviceProxy(locator2);
  }
  /**
   * Parse the broker's multi-root lookup response (LookupResource
   * shape: one LocalServiceRegistry envelope named "lookup-result"
   * containing references + providers→implementations, plus the
   * referenced ServiceInterfaces as sibling roots).
   */
  parseLocators(roots, queriedInterface, filter) {
    const locators = [];
    const tracking = {
      interfaceName: queriedInterface,
      filter,
      resolve: (i, f) => this.resolve(i, f),
      onRebound: (locator2, previous) => this.rekey(locator2, previous)
    };
    const interfacesByName = /* @__PURE__ */ new Map();
    for (const root of roots) {
      if (eClassName(root) === "ServiceInterface") {
        const si = root;
        if (si.name)
          interfacesByName.set(si.name, si);
      }
    }
    const locatorFor = (reference, impl) => {
      const interfaceNames = [];
      let serviceInterface;
      for (const si of toArray2(impl.serviceInterfaces)) {
        const name = si?.name;
        if (!name)
          continue;
        interfaceNames.push(name);
        serviceInterface ??= interfacesByName.get(name) ?? si;
      }
      serviceInterface ??= interfacesByName.get(queriedInterface) ?? interfacesByName.values().next().value;
      if (!serviceInterface)
        return void 0;
      if (interfaceNames.length === 0 && serviceInterface.name)
        interfaceNames.push(serviceInterface.name);
      this.listeners.noteReference(reference.id, interfaceNames);
      return new ServiceLocatorImpl(reference, impl, serviceInterface, toArray2(impl.flavors), this.flavorPlugins, tracking);
    };
    for (const root of roots) {
      if (eClassName(root) !== "LocalServiceRegistry")
        continue;
      const registry = root;
      const providers = toArray2(registry.providers);
      const covered = /* @__PURE__ */ new Set();
      for (const reference of toArray2(registry.references)) {
        const provider = reference.provider;
        const candidates = toArray2(provider?.implementations);
        if (candidates.length === 0)
          continue;
        const im1 = propertyOf(reference, "ddsr.impl.fingerprint");
        const impl = candidates.length === 1 ? candidates[0] : candidates.find((c) => implementationFingerprint(c) === im1) ?? candidates[0];
        covered.add(impl);
        const locator2 = locatorFor(reference, impl);
        if (locator2)
          locators.push(locator2);
      }
      if (toArray2(registry.references).length === 0) {
        for (const provider of providers) {
          for (const impl of toArray2(provider.implementations)) {
            if (covered.has(impl))
              continue;
            const locator2 = locatorFor(stubReference(impl), impl);
            if (locator2)
              locators.push(locator2);
          }
        }
      }
    }
    return locators;
  }
};
function stubReference(impl) {
  return { id: `lookup:${impl.name}` };
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/catalog-impl.js
var CATALOG_ENTRY_ALREADY_EXISTS = 202;
var DdsrCatalogImpl = class {
  broker;
  constructor(broker) {
    this.broker = broker;
  }
  async ensureEntry(serviceInterface, requestor) {
    const diagnostic = await this.broker.addCatalogEntry(serviceInterface, requestor);
    if (isError(diagnostic) && diagnostic.code !== CATALOG_ENTRY_ALREADY_EXISTS) {
      throw new DdsrClientError(`catalog entry '${serviceInterface.name}' rejected: [${diagnostic.code}] ${diagnostic.message ?? ""}`, diagnostic);
    }
    return diagnostic;
  }
  addEntry(serviceInterface, requestor) {
    return this.broker.addCatalogEntry(serviceInterface, requestor);
  }
  getEntry(name) {
    return this.broker.getCatalogEntry(name);
  }
  deprecateEntry(name, details, requestor) {
    return this.broker.deprecateCatalogEntry(name, details, requestor);
  }
  removeEntry(name, requestor) {
    return this.broker.removeCatalogEntry(name, requestor);
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/client-runtime-impl.js
var ClientRuntimeImpl = class {
  provider;
  consumer;
  listeners;
  lastFingerprint;
  changes = 0;
  constructor(provider, consumer, listeners) {
    this.provider = provider;
    this.consumer = consumer;
    this.listeners = listeners;
    this.lastFingerprint = this.fingerprint();
  }
  snapshot() {
    return {
      consumerId: this.consumer.identity(),
      changeCount: this.changeCount(),
      takenAt: Date.now(),
      supportedFlavors: this.consumer.flavorsSpoken(),
      published: this.published(),
      bindings: this.bindings(),
      eventStreamConnected: this.listeners.isStreamConnected(),
      eventTransport: this.listeners.eventTransport()
    };
  }
  /** How often this runtime has changed: a number that only ever grows. */
  changeCount() {
    const current = this.fingerprint();
    if (current !== this.lastFingerprint) {
      this.lastFingerprint = current;
      this.changes++;
    }
    return this.changes;
  }
  fingerprint() {
    const parts = [String(this.listeners.isStreamConnected())];
    for (const registration of this.provider.published()) {
      parts.push(`p:${registration.reference.id ?? ""}`);
    }
    for (const locator2 of this.consumer.tracked()) {
      parts.push(`b:${locator2.reference.id ?? ""}:${locator2.state}`);
    }
    return parts.join("|");
  }
  published() {
    return this.provider.published().map((registration) => {
      const implementation = registration.implementation;
      const referenceId = registration.reference.id || void 0;
      return {
        implementationId: implementation.implementationId,
        version: implementation.version,
        contracts: toArray2(implementation.serviceInterfaces).map((contract) => contract?.name).filter((name) => !!name),
        referenceId,
        // Live means the broker is holding it, which is what having a
        // reference means; a withdrawn one has left this list already.
        live: !!referenceId && !registration.isWithdrawn(),
        failure: failureOf(registration.diagnostic())
      };
    });
  }
  bindings() {
    return this.consumer.tracked().map((locator2) => ({
      contract: locator2.interfaceName,
      filter: locator2.filter,
      referenceId: locator2.reference.id || void 0,
      endpoint: addressOf(locator2.flavors()),
      state: locator2.state
    }));
  }
};
function failureOf(diagnostic) {
  if (!diagnostic || !diagnostic.severity || diagnostic.severity === "OK") {
    return void 0;
  }
  return `${diagnostic.severity}: ${diagnostic.message ?? ""}`;
}
function addressOf(flavors) {
  for (const flavor of flavors) {
    const kind = flavor.kind ?? eClassName(flavor);
    if (kind === "REST" || kind === "RestFlavor") {
      const rest = flavor;
      return (rest.host ?? "") + (rest.basePath ?? "");
    }
    if (kind === "MQTT" || kind === "MqttFlavor") {
      const mqtt = flavor;
      const brokers = toArray2(mqtt.brokers);
      if (brokers.length > 0)
        return `${brokers[0]} ${mqtt.requestTopic}`;
    }
  }
  return void 0;
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/service-listener-registry.js
var ServiceListenerRegistry = class {
  entries = [];
  interfacesByReference = /* @__PURE__ */ new Map();
  eventSource;
  subscription;
  /** Whether the stream is established right now, as the event source last said (#167). */
  connected = false;
  onSnapshotRefresh;
  log;
  constructor(eventSource, onSnapshotRefresh, log) {
    this.eventSource = eventSource;
    this.onSnapshotRefresh = onSnapshotRefresh;
    this.log = log ?? ((m) => console.error(`[ddsr-listeners] ${m}`));
  }
  /**
   * Register a listener for an interface. Returns an unsubscribe
   * function. Without an event source the registration is accepted and
   * silently non-delivering — a client that cannot stream should not
   * fail, it should just not notify.
   */
  add(interfaceName, filter, listener) {
    this.entries.push({ interfaceName, filter, listener });
    this.openIfNeeded();
    return () => this.remove(listener);
  }
  remove(listener) {
    for (let i = this.entries.length - 1; i >= 0; i--) {
      if (this.entries[i].listener === listener)
        this.entries.splice(i, 1);
    }
    void this.closeIfUnused();
  }
  /** A late-bound transport became available; open if listeners wait. */
  transportAvailable(eventSource) {
    this.eventSource = eventSource;
    this.openIfNeeded();
  }
  subscribedInterfaces() {
    return [...new Set(this.entries.map((e) => e.interfaceName))];
  }
  /**
   * The reference ids this consumer currently knows from lookups —
   * exactly the acquisition list of the session protocol
   * (ACQUISITION.md §4).
   */
  /** Whether events are being heard right now. */
  isStreamConnected() {
    return this.connected;
  }
  /** Which transport carries the events, when the event source says. */
  eventTransport() {
    return this.eventSource?.transport;
  }
  knownReferenceIds() {
    return [...this.interfacesByReference.keys()];
  }
  /** Remember which interfaces a reference serves (from lookup results). */
  /**
   * Stops claiming a reference this consumer no longer uses.
   *
   * The note is what the session protocol sends as an acquisition, so
   * dropping it is how a consumer lets go. Until this existed, the only
   * thing that ever removed a claim was the service going away — which
   * is the wrong way round for a drain, because a drain is waiting for
   * consumers to let go before it takes the service away.
   */
  forgetReference(referenceId) {
    if (referenceId) {
      this.interfacesByReference.delete(referenceId);
    }
  }
  noteReference(referenceId, interfaceNames) {
    if (!referenceId || interfaceNames.length === 0)
      return;
    this.interfacesByReference.set(referenceId, new Set(interfaceNames));
  }
  /** Close the stream regardless of remaining listeners (client shutdown). */
  async close() {
    const sub = this.subscription;
    this.subscription = void 0;
    if (sub)
      await sub.close();
    this.connected = false;
  }
  onEvent(event) {
    const affected = this.interfacesOf(event);
    for (const entry of [...this.entries]) {
      if (affected.size > 0 && !affected.has(entry.interfaceName))
        continue;
      try {
        entry.listener(event);
      } catch (error2) {
        this.log(`listener for '${entry.interfaceName}' failed: ${String(error2)}`);
      }
    }
  }
  openIfNeeded() {
    if (this.subscription || this.entries.length === 0 || !this.eventSource)
      return;
    this.subscription = this.eventSource.open({
      onEvent: (event) => this.onEvent(event),
      onStreamEstablished: () => {
        this.connected = true;
        return this.onSnapshotRefresh();
      },
      onStreamLost: () => {
        this.connected = false;
      },
      // Dropped, not closed: the source has stopped already, and the
      // next listener must open a new stream rather than find this one.
      onStreamEnded: () => {
        this.connected = false;
        this.subscription = void 0;
      }
    });
  }
  async closeIfUnused() {
    if (this.entries.length > 0 || !this.subscription)
      return;
    const sub = this.subscription;
    this.subscription = void 0;
    await sub.close();
    this.connected = false;
  }
  /**
   * Determine the interfaces an event concerns. Prefer the event
   * document itself (self-contained REGISTERED/UNREGISTERING); fall
   * back to what was remembered for the reference id. REGISTERED
   * memoizes, UNREGISTERING forgets after reading.
   */
  interfacesOf(event) {
    const referenceId = event.reference?.id;
    const fromDocument = this.interfacesFromDocument(event);
    if (fromDocument.size > 0) {
      if (referenceId && (event.type === "REGISTERED" || event.type === "MODIFIED")) {
        this.interfacesByReference.set(referenceId, new Set(fromDocument));
      }
      if (referenceId && (event.type === "UNREGISTERING" || event.type === "RETIRED")) {
        this.interfacesByReference.delete(referenceId);
      }
      return fromDocument;
    }
    if (!referenceId)
      return /* @__PURE__ */ new Set();
    const remembered = this.interfacesByReference.get(referenceId) ?? /* @__PURE__ */ new Set();
    if (event.type === "UNREGISTERING" || event.type === "RETIRED") {
      this.interfacesByReference.delete(referenceId);
    }
    return new Set(remembered);
  }
  interfacesFromDocument(event) {
    const names = /* @__PURE__ */ new Set();
    const provider = event.reference?.provider;
    if (!provider)
      return names;
    for (const impl of toArray2(provider.implementations)) {
      for (const si of toArray2(impl.serviceInterfaces)) {
        const name = si?.name;
        if (name)
          names.add(name);
      }
    }
    return names;
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/events/sse-parser.js
var SseParser = class {
  buffer = "";
  dataLines = [];
  /**
   * Feed a chunk of the stream; returns the data payloads of all events
   * completed by this chunk.
   */
  feed(chunk) {
    this.buffer += chunk;
    const completed = [];
    for (; ; ) {
      const nl = this.buffer.indexOf("\n");
      if (nl < 0)
        break;
      let line = this.buffer.slice(0, nl);
      this.buffer = this.buffer.slice(nl + 1);
      if (line.endsWith("\r"))
        line = line.slice(0, -1);
      if (line === "") {
        if (this.dataLines.length > 0) {
          completed.push(this.dataLines.join("\n"));
          this.dataLines = [];
        }
        continue;
      }
      if (line.startsWith("data:")) {
        let value = line.slice("data:".length);
        if (value.startsWith(" "))
          value = value.slice(1);
        this.dataLines.push(value);
      }
    }
    return completed;
  }
  /** Drop any partially accumulated event (stream ended mid-event). */
  reset() {
    this.buffer = "";
    this.dataLines = [];
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/cloudevents/cloud-events.js
var CE_SPEC_VERSION = "1.0";
var CE_HEADER_PREFIX = "ce-";
var TYPE_PREFIX = "org.eclipse.fennec.services.";
var CE_TYPE_INVOKE = `${TYPE_PREFIX}invoke`;
var CE_TYPE_INVOKE_REPLY = `${TYPE_PREFIX}invoke.reply`;
var CE_TYPE_RESYNC = `${TYPE_PREFIX}resync`;
var CE_EXTENSION_CORRELATION_ID = "correlationid";
var LIFECYCLE_TYPES = {
  [`${TYPE_PREFIX}unspecified`]: ServiceEventType.UNSPECIFIED,
  [`${TYPE_PREFIX}registered`]: ServiceEventType.REGISTERED,
  [`${TYPE_PREFIX}modified`]: ServiceEventType.MODIFIED,
  [`${TYPE_PREFIX}unregistering`]: ServiceEventType.UNREGISTERING,
  [`${TYPE_PREFIX}modified.endmatch`]: ServiceEventType.MODIFIED_ENDMATCH,
  [`${TYPE_PREFIX}upgrade.available`]: ServiceEventType.UPGRADE_AVAILABLE,
  [`${TYPE_PREFIX}retired`]: ServiceEventType.RETIRED
};
var LIFECYCLE_NAMES = Object.fromEntries(Object.entries(LIFECYCLE_TYPES).map(([type, literal]) => [literal, type]));
function lifecycleEventTypeOf(type) {
  return type ? LIFECYCLE_TYPES[type] : void 0;
}
var RESERVED = /* @__PURE__ */ new Set([
  "specversion",
  "id",
  "source",
  "type",
  "datacontenttype",
  "dataschema",
  "subject",
  "time",
  "data",
  "data_base64"
]);
function newEnvelope(type, source, datacontenttype) {
  return {
    specversion: CE_SPEC_VERSION,
    id: randomId(),
    source,
    type,
    ...datacontenttype ? { datacontenttype } : {},
    time: (/* @__PURE__ */ new Date()).toISOString(),
    extensions: {}
  };
}
function readStructured(payload) {
  const text = typeof payload === "string" ? payload : new TextDecoder().decode(payload);
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error2) {
    throw new Error(`not a JSON object: ${String(error2)}`);
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("not a JSON object");
  }
  const message = parsed;
  const attributes = {
    specversion: stringMember(message, "specversion", true),
    id: stringMember(message, "id", true),
    source: stringMember(message, "source", true),
    type: stringMember(message, "type", true),
    extensions: {}
  };
  const datacontenttype = stringMember(message, "datacontenttype", false);
  if (datacontenttype)
    attributes.datacontenttype = datacontenttype;
  const dataschema = stringMember(message, "dataschema", false);
  if (dataschema)
    attributes.dataschema = dataschema;
  const subject = stringMember(message, "subject", false);
  if (subject)
    attributes.subject = subject;
  const time = stringMember(message, "time", false);
  if (time)
    attributes.time = time;
  for (const [name, value] of Object.entries(message)) {
    if (!RESERVED.has(name) && typeof value === "string")
      attributes.extensions[name] = value;
  }
  let data;
  if (typeof message.data_base64 === "string") {
    data = fromBase64(message.data_base64);
  } else if (typeof message.data === "string") {
    data = new TextEncoder().encode(message.data);
  }
  return { attributes, data };
}
function toHeaders(envelope) {
  const headers = {
    [`${CE_HEADER_PREFIX}specversion`]: required(envelope.specversion, "specversion"),
    [`${CE_HEADER_PREFIX}id`]: required(envelope.id, "id"),
    [`${CE_HEADER_PREFIX}source`]: required(envelope.source, "source"),
    [`${CE_HEADER_PREFIX}type`]: required(envelope.type, "type")
  };
  if (envelope.dataschema)
    headers[`${CE_HEADER_PREFIX}dataschema`] = envelope.dataschema;
  if (envelope.subject)
    headers[`${CE_HEADER_PREFIX}subject`] = envelope.subject;
  if (envelope.time)
    headers[`${CE_HEADER_PREFIX}time`] = envelope.time;
  for (const [name, value] of Object.entries(envelope.extensions ?? {})) {
    if (!RESERVED.has(name) && value != null)
      headers[`${CE_HEADER_PREFIX}${name}`] = value;
  }
  return headers;
}
function dataAsText(message) {
  return message.data ? new TextDecoder().decode(message.data) : "";
}
function required(value, name) {
  if (!value || !value.trim())
    throw new Error(`required attribute '${name}' is not set`);
  return value;
}
function stringMember(message, name, mandatory) {
  const value = message[name];
  if (typeof value === "string")
    return value;
  if (mandatory)
    throw new Error(`required attribute '${name}' is missing or not a string`);
  return void 0;
}
function randomId() {
  const cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === "function")
    return cryptoApi.randomUUID();
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
}
var BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function fromBase64(text) {
  const clean = text.replace(/[^A-Za-z0-9+/]/g, "");
  const bytes = new Uint8Array(Math.floor(clean.length * 3 / 4));
  let out = 0;
  for (let i = 0; i < clean.length; i += 4) {
    const quad = BASE64_ALPHABET.indexOf(clean[i]) << 18 | BASE64_ALPHABET.indexOf(clean[i + 1]) << 12 | (clean[i + 2] ? BASE64_ALPHABET.indexOf(clean[i + 2]) : 0) << 6 | (clean[i + 3] ? BASE64_ALPHABET.indexOf(clean[i + 3]) : 0);
    if (out < bytes.length)
      bytes[out++] = quad >> 16 & 255;
    if (out < bytes.length)
      bytes[out++] = quad >> 8 & 255;
    if (out < bytes.length)
      bytes[out++] = quad & 255;
  }
  return bytes;
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/events/rest-event-source.js
var RestEventSource = class {
  url;
  reconnectMillis;
  fetchFn;
  log;
  constructor(options) {
    const flavors = options.flavors ?? "REST";
    const base = options.brokerUrl.replace(/\/+$/, "");
    this.url = flavors.trim() ? `${base}/events?flavors=${encodeURIComponent(flavors)}` : `${base}/events`;
    this.reconnectMillis = (options.reconnectSeconds ?? 3) * 1e3;
    this.fetchFn = withOrigin(options.fetchFn ?? globalThis.fetch.bind(globalThis), clientOrigin(options.originLabel));
    this.log = options.log ?? ((m) => console.error(`[ddsr-events] ${m}`));
  }
  transport = "rest";
  open(handler) {
    let running = true;
    let controller = new AbortController();
    let wakeSleep;
    const loop = async () => {
      while (running) {
        controller = new AbortController();
        let established = false;
        try {
          const response = await this.fetchFn(this.url, {
            headers: { Accept: "text/event-stream" },
            signal: controller.signal
          });
          if (response.status === 204) {
            this.log(`the broker answered ${this.url} with 204 \u2014 not reconnecting until the stream is asked for again`);
            running = false;
            handler.onStreamEnded?.();
            return;
          }
          if (!response.ok || !response.body) {
            throw new Error(`event stream request failed: ${response.status}`);
          }
          established = true;
          await handler.onStreamEstablished();
          await this.pump(response.body, handler);
          if (running)
            this.log("event stream closed by server, reconnecting");
        } catch (error2) {
          if (running)
            this.log(`event stream error: ${String(error2)}`);
        }
        if (established)
          handler.onStreamLost?.();
        if (running) {
          await new Promise((resolve) => {
            wakeSleep = resolve;
            setTimeout(resolve, this.reconnectMillis);
          });
          wakeSleep = void 0;
        }
      }
    };
    const done = loop();
    return {
      close: async () => {
        running = false;
        controller.abort();
        wakeSleep?.();
        await done.catch(() => void 0);
      }
    };
  }
  async pump(body, handler) {
    const parser = new SseParser();
    const decoder = new TextDecoder();
    const reader = body.getReader();
    try {
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done)
          return;
        for (const payload of parser.feed(decoder.decode(value, { stream: true }))) {
          this.deliver(payload, handler);
        }
      }
    } finally {
      reader.releaseLock();
    }
  }
  deliver(payload, handler) {
    if (!payload.trim())
      return;
    let event;
    try {
      const message = readStructured(payload);
      if (!lifecycleEventTypeOf(message.attributes.type)) {
        this.log(`ignoring a '${message.attributes.type}' event \u2014 this stream is read for lifecycle events`);
        return;
      }
      const document = dataAsText(message);
      if (!document) {
        this.log("a lifecycle event arrived without its document, ignoring");
        return;
      }
      event = firstOfClass(asRoots(deserializeFromXmi(document)), "ServiceEvent");
    } catch (error2) {
      this.log(`undecodable event payload skipped: ${String(error2)}`);
      return;
    }
    if (!event) {
      this.log("event payload without ServiceEvent root ignored");
      return;
    }
    try {
      handler.onEvent(event);
    } catch (error2) {
      this.log(`event handler failed: ${String(error2)}`);
    }
  }
};

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/internal/ddsr-client-impl.js
var DdsrClientImpl = class _DdsrClientImpl {
  brokerUrl;
  provider;
  consumer;
  catalog;
  runtime;
  constructor(brokerUrl, provider, consumer, catalog) {
    this.brokerUrl = brokerUrl;
    this.provider = provider;
    this.consumer = consumer;
    this.catalog = catalog;
    this.runtime = new ClientRuntimeImpl(provider, consumer, consumer.listeners);
  }
  /**
   * Hand a late-arriving flavor plugin to the consumer. The counterpart
   * of the Java client's bindEventSource(): a capability that shows up
   * after construction has to be acted on, not merely stored.
   */
  flavorAvailable(plugin) {
    this.consumer.flavorAvailable(plugin);
  }
  /** The plugin is gone; the consumer stops offering its kind. */
  flavorUnavailable(plugin) {
    this.consumer.flavorUnavailable(plugin);
  }
  static create(optionsOrUrl, legacyPlugins) {
    const options = typeof optionsOrUrl === "string" ? { brokerUrl: optionsOrUrl, flavorPlugins: legacyPlugins ?? [] } : optionsOrUrl;
    const plugins = options.flavorPlugins ?? [];
    const consumerId = options.consumerId?.trim() ? options.consumerId : `consumer-${newRuntimeId()}`;
    const broker = new BrokerHttp({
      brokerUrl: options.brokerUrl,
      requestor: options.requestor,
      originLabel: options.originLabel,
      fetchFn: options.fetchFn,
      tracer: options.tracer,
      originRuntimeId: options.originRuntimeId
    });
    const eventSource = options.eventSource ?? new RestEventSource({
      brokerUrl: options.brokerUrl,
      originLabel: options.originLabel,
      flavors: options.eventFlavors ?? "REST",
      reconnectSeconds: options.reconnectSeconds,
      fetchFn: options.fetchFn
    });
    let consumerRef;
    const listeners = new ServiceListenerRegistry(eventSource, () => consumerRef?.refreshFromSnapshot());
    const supportedFlavors = plugins.map((p) => p.flavorKind);
    const consumer = new DdsrConsumerImpl(broker, plugins, supportedFlavors, listeners, consumerId, options.greedyRebind ?? false);
    consumerRef = consumer;
    const provider = new DdsrProviderImpl(broker);
    const catalog = new DdsrCatalogImpl(broker);
    const client2 = new _DdsrClientImpl(options.brokerUrl, provider, consumer, catalog);
    client2.broker = broker;
    client2.consumerId = consumerId;
    const interval = options.sessionIntervalSeconds ?? 600;
    if (interval > 0) {
      client2.sessionTimer = repeat(interval, () => void client2.renewSession());
    }
    const heartbeat = options.providerHeartbeatSeconds ?? 30;
    if (heartbeat > 0) {
      client2.heartbeatTimer = repeat(heartbeat, () => void client2.heartbeatRegistrations(heartbeat));
    }
    return client2;
  }
  broker;
  consumerId;
  sessionTimer;
  heartbeatTimer;
  /** Provider liveness (#52): one heartbeat per live registration; see DdsrProviderImpl.heartbeatAll. */
  async heartbeatRegistrations(intervalSeconds) {
    try {
      return await this.provider.heartbeatAll(intervalSeconds);
    } catch (error2) {
      console.error(`[ddsr] provider heartbeat failed, retrying next interval: ${String(error2)}`);
      return 0;
    }
  }
  /**
   * Puts the session with every reference id this client knows. The
   * client does this on its own, first after at most 5 s and then every
   * `sessionIntervalSeconds`; calling it is only needed by a caller that
   * wants a lease reported sooner than that.
   */
  async renewSession() {
    if (!this.broker || !this.consumerId)
      return;
    try {
      const diagnostic = await this.broker.putConsumerSession(this.consumerId, [...this.consumer.listeners.knownReferenceIds()]);
      if (isError(diagnostic)) {
        console.error(`[ddsr] session renewal refused (${diagnostic.code}), retrying next interval: ${diagnostic.message ?? ""}`);
      }
    } catch (error2) {
      console.error(`[ddsr] session renewal failed, retrying next interval: ${String(error2)}`);
    }
  }
  /**
   * Shutdown in FR-P3 order: first withdraw every live registration and
   * WAIT for the broker's confirmations (consumers are informed before
   * this resolves), then close the event stream. A caller providing a
   * service must keep its endpoint serving until close() resolves.
   */
  async close() {
    this.sessionTimer?.stop();
    this.sessionTimer = void 0;
    this.heartbeatTimer?.stop();
    this.heartbeatTimer = void 0;
    try {
      await this.provider.withdrawAll();
      if (this.broker && this.consumerId) {
        await this.broker.deleteConsumerSession(this.consumerId).catch((error2) => {
          console.error(`[ddsr] session release failed, broker will expire it: ${String(error2)}`);
        });
      }
    } finally {
      await this.consumer.listeners.close();
    }
  }
};
function repeat(intervalSeconds, task) {
  let every;
  const first = setTimeout(() => {
    task();
    every = setInterval(task, intervalSeconds * 1e3);
    unref(every);
  }, Math.min(intervalSeconds, 5) * 1e3);
  unref(first);
  return {
    stop() {
      clearTimeout(first);
      if (every)
        clearInterval(every);
    }
  };
}
function unref(timer) {
  timer.unref?.();
}

// ../emf.services/ddsr-ts-client/packages/ddsr-client/dist/invocation/invocation.js
var factory2 = DDSRFactory.eINSTANCE;

// ../emf.services/ddsr-ts-client/packages/ddsr-flavor-rest/dist/request-builder.js
function buildRequest(_operation, params, flavor, opFlavor) {
  const base = (flavor.host ?? "") + flavor.basePath;
  const method = httpMethodString(opFlavor.method);
  const placed = place(params, opFlavor);
  params = placed.rest;
  const usedInPath = /* @__PURE__ */ new Set();
  const path = (opFlavor.path ?? "").replace(/\{([^}]+)\}/g, (match, key) => {
    const value = placed.path[key] ?? params[key];
    if (value === void 0 || value === null)
      return match;
    usedInPath.add(key);
    return encodeURIComponent(String(value));
  });
  if (usedInPath.size > 0) {
    params = Object.fromEntries(Object.entries(params).filter(([k]) => !usedInPath.has(k)));
  }
  const produces = opFlavor.produces;
  const producesList = produces && typeof produces.size === "function" ? Array.from({ length: produces.size() }, (_, i) => produces.get(i)) : Array.isArray(produces) ? produces : [];
  const accept = producesList.length > 0 ? producesList[0] : "application/xml";
  const headers = {
    "Accept": accept,
    ...Object.fromEntries(Object.entries(placed.header).map(([k, v]) => [k, String(v)]))
  };
  const bodyObj = findEObject(placed.body) ?? findEObject(params);
  if (bodyObj) {
    headers["Content-Type"] = "application/xml";
    const body = serializeToXmi(bodyObj);
    const url2 = appendQueryParams(base + path, { ...placed.query, ...withoutEObjects(params) });
    return { url: url2, init: { method, headers, body } };
  }
  const url = appendQueryParams(base + path, { ...placed.query, ...params });
  return { url, init: { method, headers } };
}
function place(params, opFlavor) {
  const placed = { path: {}, query: {}, header: {}, body: {}, rest: {} };
  const bindings = toArray3(opFlavor.parameterBindings);
  const operationParameters = toArray3(opFlavor.operation?.parameters);
  for (const [name, value] of Object.entries(params)) {
    const binding = bindings.find((b) => boundParameterName(b, operationParameters) === name);
    if (!binding) {
      placed.rest[name] = value;
      continue;
    }
    const wireName = binding.wireName && binding.wireName.trim().length > 0 ? binding.wireName : name;
    switch (binding.binding) {
      case ParameterBinding.PATH:
        placed.path[wireName] = value;
        break;
      case ParameterBinding.QUERY:
        placed.query[wireName] = value;
        break;
      case ParameterBinding.HEADER:
        placed.header[wireName] = value;
        break;
      default:
        placed.body[wireName] = value;
        break;
    }
  }
  return placed;
}
function boundParameterName(binding, operationParameters) {
  const bound = binding.parameter;
  if (bound?.name)
    return bound.name;
  const proxyURI = bound?.eProxyURI?.();
  if (!proxyURI)
    return void 0;
  const match = /@parameters\.(\d+)$/.exec(proxyURI.toString());
  if (!match)
    return void 0;
  return operationParameters[Number(match[1])]?.name;
}
function toArray3(list2) {
  if (!list2)
    return [];
  if (Array.isArray(list2))
    return list2;
  if (typeof list2.size === "function") {
    const size = list2.size();
    return Array.from({ length: size }, (_, i) => list2.get(i));
  }
  return [];
}
function httpMethodString(method) {
  switch (method) {
    case HttpMethod.GET:
      return "GET";
    case HttpMethod.POST:
      return "POST";
    case HttpMethod.PUT:
      return "PUT";
    case HttpMethod.DELETE:
      return "DELETE";
    case HttpMethod.PATCH:
      return "PATCH";
    default:
      return "GET";
  }
}
function appendQueryParams(url, params) {
  const entries = Object.entries(params).filter(([, v]) => v !== void 0 && v !== null);
  if (entries.length === 0)
    return url;
  const qs = entries.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join("&");
  return url + (url.includes("?") ? "&" : "?") + qs;
}
function withoutEObjects(params) {
  const result = {};
  for (const [k, v] of Object.entries(params)) {
    if (!(v && typeof v === "object" && "eClass" in v)) {
      result[k] = v;
    }
  }
  return result;
}
function findEObject(params) {
  for (const value of Object.values(params)) {
    if (value && typeof value === "object" && "eClass" in value && typeof value.eClass === "function") {
      return value;
    }
  }
  return void 0;
}

// ../emf.services/ddsr-ts-client/packages/ddsr-flavor-rest/dist/response-parser.js
async function parseResponse(response) {
  const contentType = response.headers.get("Content-Type") ?? "";
  if (contentType.includes("xml")) {
    const text = await response.text();
    if (!text.trim())
      return void 0;
    return deserializeFromXmi(text);
  }
  if (contentType.includes("json")) {
    return response.json();
  }
  return response.text();
}

// ../emf.services/ddsr-ts-client/packages/ddsr-flavor-rest/dist/rest-flavor-plugin.js
var RestFlavorPlugin = class {
  flavorKind = "REST";
  fetchFn;
  timeoutMillis;
  source;
  log;
  tracer;
  origin;
  constructor(fetchFnOrOptions) {
    const options = typeof fetchFnOrOptions === "function" ? { fetchFn: fetchFnOrOptions } : fetchFnOrOptions ?? {};
    this.fetchFn = options.fetchFn ?? globalThis.fetch.bind(globalThis);
    this.timeoutMillis = options.timeoutMillis ?? 1e4;
    this.source = `/consumer/${options.originLabel ?? "ts"}`;
    this.log = options.log ?? ((m) => console.error(`[ddsr-rest] ${m}`));
    this.tracer = options.tracer ?? NO_TRACER;
    this.origin = options.origin;
  }
  canHandle(flavor) {
    return flavor.kind === FlavorKind.REST || flavor.eClass?.()?.getName?.() === "RestFlavor";
  }
  async invoke(operation, params, flavor, operationFlavor) {
    const restFlavor = flavor;
    const restOpFlavor = operationFlavor;
    const request = buildRequest(operation, params, restFlavor, restOpFlavor);
    const envelope = newEnvelope(CE_TYPE_INVOKE, this.source);
    envelope.subject = operation.name ?? void 0;
    const context = {};
    const span = this.tracer.calling(spanNameOf(operation), carrierOver(context));
    span.attribute("rpc.system", "fennec.services").attribute("rpc.method", operation.name ?? void 0).attribute("server.address", request.url).attribute("fennec.flavor", "REST").attribute("fennec.origin", this.origin);
    const init = {
      ...request.init,
      headers: {
        ...toHeaders(envelope),
        ...this.origin ? { "X-DDSR-Origin": this.origin } : {},
        ...request.init.headers,
        ...context
      },
      ...this.timeoutMillis > 0 ? { signal: AbortSignal.timeout(this.timeoutMillis) } : {}
    };
    let response;
    try {
      response = await this.fetchFn(request.url, init);
      span.attribute("http.response.status_code", String(response.status));
    } catch (error2) {
      span.failed(error2);
      span.end();
      throw new DdsrTransportError(`invoking ${operation.name} at ${request.url} failed: ${describe(error2)}`, error2);
    }
    const correlation = response.headers.get(`${CE_HEADER_PREFIX}${CE_EXTENSION_CORRELATION_ID}`);
    if (correlation && correlation !== envelope.id) {
      this.log(`the answer to ${operation.name} correlates with ${correlation}, not with the request ${envelope.id}`);
    }
    if (!response.ok) {
      const body = await response.text();
      const declared = toArray2(restOpFlavor?.exceptionBindings).find((binding) => Number(binding.status) === response.status && binding.exception);
      const failed = declared ? new DdsrServiceError(body || `${declared.exception.name} (${response.status})`, declared.exception, response.status) : new Error(`REST call failed: ${response.status} ${response.statusText} \u2014 ${request.url}
${body}`);
      span.failed(failed);
      span.end();
      throw failed;
    }
    try {
      return await parseResponse(response);
    } finally {
      span.end();
    }
  }
};
function spanNameOf(operation) {
  const contract = operation.eContainer?.();
  return contract?.name ? `${contract.name}/${operation.name}` : String(operation.name);
}
function describe(error2) {
  if (error2 instanceof Error)
    return error2.name === "TimeoutError" || error2.name === "AbortError" ? `timeout after the configured limit (${error2.name})` : `${error2.name}: ${error2.message}`;
  return String(error2);
}

// consumer.ts
var ONOFF_SD1 = process.env.ONOFF_SD1;
var channel = process.argv[2] ?? "7";
var set = process.argv[3];
var client = DdsrClientImpl.create({
  brokerUrl: process.env.BROKER_URL ?? "http://192.168.50.10:8887/ddsr/rest",
  flavorPlugins: [new RestFlavorPlugin()],
  consumerId: "tasmota-probe"
});
var locator = await client.consumer.findOne("zigbee.OnOff", `(switch.channel=${channel})`, ONOFF_SD1);
if (!locator) {
  console.log(`no zigbee.OnOff with channel ${channel}`);
  await client.close();
  process.exit(1);
}
console.log(`found reference ${locator.reference.id}`);
console.log(`sd1 broker=${propertyOf(locator.reference, FINGERPRINT_PROPERTY)} local=${fingerprint(locator.serviceInterface)}`);
for (const [k, v] of propertiesOf(locator.reference)) if (!k.startsWith("ddsr.")) console.log(`  ${k} = ${JSON.stringify(v)}`);
var sw = serviceProxy(locator);
console.log(`getState() -> ${JSON.stringify(await sw.getState())}`);
if (set) console.log(`${set}() -> ${JSON.stringify(await (set === "on" ? sw.on() : sw.off()))}`);
await client.close();
/*! Bundled license information:

sax/lib/sax.js:
  (*! http://mths.be/fromcodepoint v0.1.0 by @mathias *)
*/
