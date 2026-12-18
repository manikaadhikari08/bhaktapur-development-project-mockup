/*
 * dc-runtime.js — tiny template runtime for the Bhaktapur Development Project site.
 * Each page ships its markup as a JSON template plus a `Component` class whose
 * renderVals() returns the values the template reads. Rendering uses Preact.
 *
 * Template syntax (already parsed into JSON at build time):
 *   {{ path }}                         dotted lookup in the render values
 *   <sc-if value="{{ cond }}">         render children when cond is truthy
 *   <sc-for list="{{ xs }}" as="x">    repeat children for each item ($index available)
 */
(function () {
  var h = preact.h, render = preact.render;
  var ASSETS = {"02e8cf85b1101671d6989a14f74641ca":"02e8cf85b1101671d6989a14f74641ca.jpg","036797dbff815c2441dc26347dcc284c":"036797dbff815c2441dc26347dcc284c.jpg","08f422a38015b25147b3e1fffa0911e1":"08f422a38015b25147b3e1fffa0911e1.jpg","0aeecfec06afd69f52101deed6125fa6":"0aeecfec06afd69f52101deed6125fa6.jpg","0e7141cab25ffa478812c79721f84d22":"0e7141cab25ffa478812c79721f84d22.jpg","0f84f23b2c1782a3bfb7c5bf6c5c1f6f":"0f84f23b2c1782a3bfb7c5bf6c5c1f6f.jpg","1804d13761ef20d812e1b0f64fa92b6b":"1804d13761ef20d812e1b0f64fa92b6b.jpg","18c12dd9f447d57a9d1525b89e6e6657":"18c12dd9f447d57a9d1525b89e6e6657.jpg","200af0f9ab507cbea0ecd7aec0a4b1ba":"200af0f9ab507cbea0ecd7aec0a4b1ba.jpg","27f5334dfc6aaf442a6744cf2e7456b7":"27f5334dfc6aaf442a6744cf2e7456b7.jpg","2cba00e5251220d7bf44d4593e9a455a":"2cba00e5251220d7bf44d4593e9a455a.jpg","34425c3e694cfe44a73b68d662d12eff":"34425c3e694cfe44a73b68d662d12eff.jpg","369859e040babb4c5dd0e42e2fd9bb4c":"369859e040babb4c5dd0e42e2fd9bb4c.jpg","36c83595afbe82a2bfc95af89d84bcfc":"36c83595afbe82a2bfc95af89d84bcfc.jpg","3730de8b8a655c6c8e55da0a59c8b467":"3730de8b8a655c6c8e55da0a59c8b467.jpg","37c7d439ff8e73785c814ec89d084d5a":"37c7d439ff8e73785c814ec89d084d5a.jpg","37e22c195afc3521fe4c3c1de9c34a18":"37e22c195afc3521fe4c3c1de9c34a18.svg","38aa6f73f26339a7310a6e337ab8d90a":"38aa6f73f26339a7310a6e337ab8d90a.png","3a220890d59521dc293ec3228b3c2df8":"3a220890d59521dc293ec3228b3c2df8.png","3ad3a1df6558fdcc72e3115f142391da":"3ad3a1df6558fdcc72e3115f142391da.jpg","3cfb07dd8bf6e0798b3e64c54ac191f4":"3cfb07dd8bf6e0798b3e64c54ac191f4.jpg","41b38d750ade5a290aecb089dffe31fe":"41b38d750ade5a290aecb089dffe31fe.jpg","42884ede9eb976b8cde15aed0e92fab1":"42884ede9eb976b8cde15aed0e92fab1.jpg","4695d4b39f4840aa0228419e4c884392":"4695d4b39f4840aa0228419e4c884392.jpg","4865e9e46313ec70e139bb3fa51d0933":"4865e9e46313ec70e139bb3fa51d0933.jpg","4a2f84918a144abf57413b14d0ab3417":"4a2f84918a144abf57413b14d0ab3417.jpg","4ce890394ac0f6e2a76f09aa95183687":"4ce890394ac0f6e2a76f09aa95183687.jpg","4dcac1709d452e4ec50970d61630cbf4":"4dcac1709d452e4ec50970d61630cbf4.jpg","5a383efe0f6a6ff27e764d300875a197":"5a383efe0f6a6ff27e764d300875a197.jpg","5a94f573bddf79ef2990bc235ff528fe":"5a94f573bddf79ef2990bc235ff528fe.jpg","5cb6dfef9bd8f788acbe03cdc0e93943":"5cb6dfef9bd8f788acbe03cdc0e93943.jpg","5d8166b467f27cc0daf1a2bd59e4b965":"5d8166b467f27cc0daf1a2bd59e4b965.jpg","5e039843500d143af20c8f47c3701bf2":"5e039843500d143af20c8f47c3701bf2.jpg","5fa60ac6ed3e9b0146e8437e5fee8f86":"5fa60ac6ed3e9b0146e8437e5fee8f86.jpg","608aa71ecf1521fe71e464f28b06479d":"608aa71ecf1521fe71e464f28b06479d.jpg","62e2b44a8b50429c2eaacd91bab82892":"62e2b44a8b50429c2eaacd91bab82892.jpg","66a775a097040c38d5d0e7be2778e138":"66a775a097040c38d5d0e7be2778e138.jpg","685bd5d29b6df125684ff713a6d64b6a":"685bd5d29b6df125684ff713a6d64b6a.jpg","6c27c6b6696eb098a2ef0d5c777c7488":"6c27c6b6696eb098a2ef0d5c777c7488.jpg","6c8aba48a3fc3abe575668440923aac1":"6c8aba48a3fc3abe575668440923aac1.jpg","6cc6a23e0e8733e191ccad581c33c3ea":"6cc6a23e0e8733e191ccad581c33c3ea.jpg","6cd24ed97c1f0296a00a132e6fdb5a42":"6cd24ed97c1f0296a00a132e6fdb5a42.gif","6d54d84f528e97f67c8f47333354d838":"6d54d84f528e97f67c8f47333354d838.jpg","6ec66b069db49a1787e2a2c8013c8b09":"6ec66b069db49a1787e2a2c8013c8b09.jpg","6fd347234c918bc39d467ddb9b624fd5":"6fd347234c918bc39d467ddb9b624fd5.jpg","747cd6a30fc2482098e50bf86ef9e2ff":"747cd6a30fc2482098e50bf86ef9e2ff.jpg","74bfe738f977211e21aba6a22cb12f89":"74bfe738f977211e21aba6a22cb12f89.jpg","7812f5e45be19f5b7b934156a9ffce22":"7812f5e45be19f5b7b934156a9ffce22.jpg","7dc1c37c0f7eeee4fa6ec574b611f71e":"7dc1c37c0f7eeee4fa6ec574b611f71e.jpg","7e791d7aaec4e8dd7200515010058de0":"7e791d7aaec4e8dd7200515010058de0.jpg","8202cd16ba6ac9285fefa15cd6dcf8f9":"8202cd16ba6ac9285fefa15cd6dcf8f9.jpg","824196dfb0deca88edbca05a14a94c99":"824196dfb0deca88edbca05a14a94c99.jpg","842420277eb1081bd8a7a7ed16173f9f":"842420277eb1081bd8a7a7ed16173f9f.png","862dbc6dcec45c27c03b09364c3cbe00":"862dbc6dcec45c27c03b09364c3cbe00.jpg","8855f1b815a6d53d6f3cbb2b0fa4e591":"8855f1b815a6d53d6f3cbb2b0fa4e591.jpg","88b2e014c4dbc6fe96fbd31f1f2bcbcd":"88b2e014c4dbc6fe96fbd31f1f2bcbcd.jpg","893a7afdc3ada5b2cd8aa1f4723ea53f":"893a7afdc3ada5b2cd8aa1f4723ea53f.png","8c5d104e3dd48c029e2f0a9d3a1c5308":"8c5d104e3dd48c029e2f0a9d3a1c5308.jpg","8c9132e485b21afc51e2512e815bc608":"8c9132e485b21afc51e2512e815bc608.jpg","8df8635ceaffbf86cb28e19d376dbec7":"8df8635ceaffbf86cb28e19d376dbec7.jpg","8e3961df7add885c6a116a83a3bd6bbb":"8e3961df7add885c6a116a83a3bd6bbb.jpg","93530a62587bf736f30dfda1be96302b":"93530a62587bf736f30dfda1be96302b.jpg","9441bd986d8d42a26d590c64deac8cd5":"9441bd986d8d42a26d590c64deac8cd5.jpg","965163343e9548d14c3e2361dce9f662":"965163343e9548d14c3e2361dce9f662.jpg","96cf8062a843b7d02be5c10ce432e104":"96cf8062a843b7d02be5c10ce432e104.jpg","971f8c8ad2c25dff4e4b30650f305665":"971f8c8ad2c25dff4e4b30650f305665.jpg","99be003579ff9898e8bbb58b2c658155":"99be003579ff9898e8bbb58b2c658155.jpg","99c86457314866e8cc86fc1d5ed75d14":"99c86457314866e8cc86fc1d5ed75d14.jpg","9a15bfcc86c817b4aa56871bb918a37c":"9a15bfcc86c817b4aa56871bb918a37c.jpg","9d4058022982e8813542f14ed295d246":"9d4058022982e8813542f14ed295d246.jpg","a1202085b7d3621fb2728b6fbe26e08b":"a1202085b7d3621fb2728b6fbe26e08b.jpg","a5247b35a5a7f4f3f7fc67063f1b68d4":"a5247b35a5a7f4f3f7fc67063f1b68d4.jpg","a6c204e20a6a6b3a5a8984673862c083":"a6c204e20a6a6b3a5a8984673862c083.jpg","a9a89027b53ed2be82ebe0cd22b8e336":"a9a89027b53ed2be82ebe0cd22b8e336.jpg","abc395d1513747b3796c88e4d370f3fd":"abc395d1513747b3796c88e4d370f3fd.jpg","abcbc7d7e42496b24d6e8c031863158c":"abcbc7d7e42496b24d6e8c031863158c.jpg","b6442532dc78999db815d43e2079cf30":"b6442532dc78999db815d43e2079cf30.jpg","b97dd5c4bd061f40ebeda5d1010dc5f6":"b97dd5c4bd061f40ebeda5d1010dc5f6.jpg","ba7fcb145356e2717d3a0e1763df6049":"ba7fcb145356e2717d3a0e1763df6049.jpg","baaff1172f1290b0f34b7d29ab42f844":"baaff1172f1290b0f34b7d29ab42f844.jpg","be5749e4cb4d80196c4e595bcebaad47":"be5749e4cb4d80196c4e595bcebaad47.jpg","bf746446913be23378ae9b6d3cece76f":"bf746446913be23378ae9b6d3cece76f.jpg","c1a57d33be1179986c467f81e8f4cb4e":"c1a57d33be1179986c467f81e8f4cb4e.png","c23a23c2793f61aac1a04946119749ec":"c23a23c2793f61aac1a04946119749ec.jpg","c4f791d5600fff0c8f8b4841391fdfb0":"c4f791d5600fff0c8f8b4841391fdfb0.jpg","c6f55857b80e8850b004d3077d4335c8":"c6f55857b80e8850b004d3077d4335c8.jpg","cb11d966606c723b60cf36d5d0be99b0":"cb11d966606c723b60cf36d5d0be99b0.jpg","d0394c2478fd910090e098a1b45abf99":"d0394c2478fd910090e098a1b45abf99.jpg","d55cf4a370b2eeb3643a4139dd35b929":"d55cf4a370b2eeb3643a4139dd35b929.jpg","dac4a46198dc0b453a45ed72e39731d3":"dac4a46198dc0b453a45ed72e39731d3.jpg","dcb95deffeea69f329e4a26855517854":"dcb95deffeea69f329e4a26855517854.jpg","de9526d41a363d681c921621f537a5a9":"de9526d41a363d681c921621f537a5a9.jpg","dead253c65d6c804d9189bef9c94aca8":"dead253c65d6c804d9189bef9c94aca8.png","deb902f11409c4c51749cc5131827ca4":"deb902f11409c4c51749cc5131827ca4.png","e19b0bbeabad4be4067c8ac63cdb495a":"e19b0bbeabad4be4067c8ac63cdb495a.jpg","e20f69a95a7a7aae25187c3bd594c8e7":"e20f69a95a7a7aae25187c3bd594c8e7.jpg","e357aa9ca18b1f42f9ec5f5fd6658f02":"e357aa9ca18b1f42f9ec5f5fd6658f02.jpg","e53705b66d763743e597ff0b5dbf4d75":"e53705b66d763743e597ff0b5dbf4d75.jpg","e56eb61bf08ee8903ae8cd8382b10762":"e56eb61bf08ee8903ae8cd8382b10762.jpg","ea54d9b8cc0b4677bc9a24989d2bb07a":"ea54d9b8cc0b4677bc9a24989d2bb07a.webp","ebf9cda0a4f1410f8da89b7e5e661183":"ebf9cda0a4f1410f8da89b7e5e661183.jpg","ed69c8939ba5f2bc52d119025f665741":"ed69c8939ba5f2bc52d119025f665741.png","f1003c9fa5483c4774477cb08d15b325":"f1003c9fa5483c4774477cb08d15b325.jpg","f19acfe21ed0a3024104079847e27d69":"f19acfe21ed0a3024104079847e27d69.jpg","f2909d0e13748a68a5b7f5d55bb3f006":"f2909d0e13748a68a5b7f5d55bb3f006.jpg","f7debd140986b79a54e5a86f0c32073d":"f7debd140986b79a54e5a86f0c32073d.jpg","f994e08e8ccdaba7ef7a1e91879ba290":"f994e08e8ccdaba7ef7a1e91879ba290.jpg","faec2c1a3ebeaffb2fd765b2baff332e":"faec2c1a3ebeaffb2fd765b2baff332e.jpg","fea728077e75fa8413f01eae69fcc89f":"fea728077e75fa8413f01eae69fcc89f.jpg"};
  var HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;
  var WHOLE = /^\{\{\s*([^}]*?)\s*\}\}$/;

  function lookup(p, scope) {
    if (p === 'true') return true;
    if (p === 'false') return false;
    if (p === 'null') return null;
    if (p === 'undefined' || p === '') return undefined;
    if (/^-?\d+(\.\d+)?$/.test(p)) return Number(p);
    var q = p.match(/^(['"])(.*)\1$/);
    if (q) return q[2];
    var parts = p.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }

  function attrValue(v, scope) {
    if (v.indexOf('{{') < 0) return v;
    var m = v.match(WHOLE);
    if (m) return lookup(m[1], scope);
    return v.replace(HOLE, function (_, p) {
      var x = lookup(p, scope);
      return x == null || x === false ? '' : String(x);
    });
  }

  function pushText(str, scope, out) {
    if (str.indexOf('{{') < 0) { out.push(str); return; }
    var last = 0, m;
    HOLE.lastIndex = 0;
    while ((m = HOLE.exec(str))) {
      if (m.index > last) out.push(str.slice(last, m.index));
      var x = lookup(m[1], scope);
      if (x != null && x !== false && x !== true) out.push(typeof x === 'object' ? x : String(x));
      last = HOLE.lastIndex;
    }
    if (last < str.length) out.push(str.slice(last));
  }

  function build(nodes, scope, out) {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (typeof n === 'string') { pushText(n, scope, out); continue; }
      var tag = n[0], attrs = n[1], kids = n[2];
      if (tag === 'sc-if') {
        if (attrValue(attrs.value || '', scope)) build(kids, scope, out);
        continue;
      }
      if (tag === 'sc-for') {
        var list = attrValue(attrs.list || '', scope) || [];
        var as = attrs.as || 'item';
        for (var j = 0; j < list.length; j++) {
          var s = Object.create(scope);
          s[as] = list[j];
          s.$index = j;
          build(kids, s, out);
        }
        continue;
      }
      var props = {};
      for (var k in attrs) {
        var val = attrValue(attrs[k], scope);
        if (val === undefined || val === null || val === false) continue;
        props[k === 'className' ? 'class' : k === 'htmlFor' ? 'for' : k] = val;
      }
      var children = [];
      build(kids, scope, children);
      out.push(h.apply(null, [tag, props].concat(children)));
    }
    return out;
  }

  window.DCLogic = class DCLogic extends preact.Component {
    render() {
      var vals = this.renderVals() || {};
      var out = build(this.constructor.__template, vals, []);
      // the root of each page is a single element; drop surrounding whitespace
      var els = out.filter(function (x) { return typeof x !== 'string' || x.trim(); });
      return els.length === 1 ? els[0] : h(preact.Fragment, null, els);
    }
  };

  window.DC = {
    asset: function (id) { return 'assets/' + (ASSETS[id] || id); },
    mount: function (template, Comp, defaults) {
      Comp.__template = template;
      var root = document.getElementById('app');
      // Strip whitespace / comments from any pre-rendered markup so Preact can adopt the nodes.
      for (var c = root.firstChild; c;) { var nx = c.nextSibling; if (c.nodeType !== 1) root.removeChild(c); c = nx; }
      render(h(Comp, defaults || {}), root);
      if (location.hash) {
        // re-run in-page anchor scrolling once the content exists
        var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (el) setTimeout(function () { el.scrollIntoView(); }, 0);
      }
    }
  };
})();
