// Minimal Set for old Kindle browsers. String and number values only.
if (typeof Set === "undefined") {
    var Set = function () { this.items = {}; this.size = 0; };
    Set.prototype.has = function (v) { return Object.prototype.hasOwnProperty.call(this.items, "k" + v); };
    Set.prototype.add = function (v) {
        if (!this.has(v)) { this.items["k" + v] = v; this.size++; }
        return this;
    };
    Set.prototype["delete"] = function (v) {
        if (!this.has(v)) { return false; }
        delete this.items["k" + v];
        this.size--;
        return true;
    };
    Set.prototype.forEach = function (fn) {
        for (var k in this.items) {
            if (Object.prototype.hasOwnProperty.call(this.items, k)) { fn(this.items[k], this.items[k], this); }
        }
    };
}

// Older Kindle browsers (WebKit 534) have no Function.prototype.bind
if (!Function.prototype.bind) {
    Function.prototype.bind = function (context) {
        var fn = this;
        var preset = Array.prototype.slice.call(arguments, 1);
        var bound = function () {
            var args = preset.concat(Array.prototype.slice.call(arguments));
            return fn.apply(this instanceof bound ? this : context, args);
        };
        if (fn.prototype) { bound.prototype = fn.prototype; }
        return bound;
    };
}

// Newer list, text and page methods used by the app and Readability
(function () {
    function add(target, name, fn) {
        if (target && !target[name]) {
            if (Object.defineProperty) {
                Object.defineProperty(target, name, { value: fn, writable: true, configurable: true, enumerable: false });
            } else { target[name] = fn; }
        }
    }
    add(Array, "from", function (list, map) {
        var out = [], i;
        if (list.forEach && typeof list.length !== "number") {
            list.forEach(function (v) { out.push(v); });
        } else {
            for (i = 0; i < list.length; i++) { out.push(list[i]); }
        }
        return map ? out.map(map) : out;
    });
    add(Array.prototype, "findIndex", function (test, context) {
        for (var i = 0; i < this.length; i++) {
            if (test.call(context, this[i], i, this)) { return i; }
        }
        return -1;
    });
    add(Array.prototype, "find", function (test, context) {
        // Readability calls this on NodeLists, so do not rely on findIndex
        for (var i = 0; i < this.length; i++) {
            if (test.call(context, this[i], i, this)) { return this[i]; }
        }
        return undefined;
    });
    add(Array.prototype, "includes", function (value) { return this.indexOf(value) !== -1; });
    add(String.prototype, "includes", function (s, from) { return this.indexOf(s, from || 0) !== -1; });
    add(String.prototype, "startsWith", function (s, from) { return this.substr(from || 0, s.length) === s; });
    add(String.prototype, "endsWith", function (s) { return this.slice(this.length - s.length) === s; });
    if (typeof Element !== "undefined") {
        var p = Element.prototype;
        add(p, "matches", p.webkitMatchesSelector || p.mozMatchesSelector || p.msMatchesSelector);
        add(p, "remove", function () {
            if (this.parentNode) { this.parentNode.removeChild(this); }
        });
    }
    if (typeof NodeList !== "undefined") { add(NodeList.prototype, "forEach", Array.prototype.forEach); }
})();
