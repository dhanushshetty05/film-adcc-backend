(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [229], {
        7183: function(e, t, n) {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/home", function() {
                return n(5549)
            }])
        },
        5549: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function() {
                    return a
                }
            });
            var r = n(5893),
                i = n(7294);
            let o = window.location.origin;

            function a() {
                let [e, t] = (0, i.useState)([]), [n, a] = (0, i.useState)(!0), [l, s] = (0, i.useState)("dashboard"), [d, c] = (0, i.useState)(null), [u, p] = (0, i.useState)("both"), [g, h] = (0, i.useState)(""), [x, f] = (0, i.useState)(""), [y, m] = (0, i.useState)("All"), [b, v] = (0, i.useState)("idle"), [j, w] = (0, i.useState)(20), [S, k] = (0, i.useState)(null), [C, A] = (0, i.useState)(""), [z, R] = (0, i.useState)(0), [W, B] = (0, i.useState)([]), [D, I] = (0, i.useState)(""), [F, L] = (0, i.useState)(0), [T, N] = (0, i.useState)(0), [_, M] = (0, i.useState)(0), [E, P] = (0, i.useState)(0), [H, O] = (0, i.useState)(!1), [K, X] = (0, i.useState)(null), [U, V] = (0, i.useState)(!1), [Y, G] = (0, i.useState)(!1), q = (0, i.useRef)(0), Q = (0, i.useRef)(!1), [Z, J] = (0, i.useState)(0), $ = (0, i.useRef)(0), ee = (0, i.useRef)(null), et = (0, i.useRef)([]), en = (0, i.useRef)(null), er = (0, i.useRef)(null), ei = (0, i.useRef)(null), eo = (0, i.useRef)(null), ea = (0, i.useRef)(!1), el = (0, i.useRef)(""), es = (0, i.useRef)(""), ed = (0, i.useRef)(""), ec = (0, i.useRef)([]), eu = (0, i.useRef)(0), ep = (0, i.useRef)(0), eg = (0, i.useRef)(!1), eh = (0, i.useRef)(null), ex = (0, i.useRef)(null), [ef, ey] = (0, i.useState)(!1);
                async function em() {
                    let e = K || window.__installPrompt;
                    if (e) try {
                        await e.prompt();
                        let {
                            outcome: t
                        } = await e.userChoice;
                        "accepted" === t && (V(!0), X(null), window.__installPrompt = null);
                        return
                    } catch (e) {
                        console.warn("[Install] Native prompt failed:", e)
                    }
                    G(!0)
                }
                async function eb() {
                    try {
                        "wakeLock" in navigator && (ex.current = await navigator.wakeLock.request("screen"), console.log("[WakeLock] Screen will stay awake"), ex.current.addEventListener("release", () => {
                            console.log("[WakeLock] Released")
                        }))
                    } catch (e) {
                        console.warn("[WakeLock] Not available:", e)
                    }
                }
                async function ev() {
                    a(!0);
                    try {
                        let e = await fetch("".concat(o, "/films/all"));
                        if (!e.ok) throw Error("HTTP ".concat(e.status));
                        let n = await e.json();
                        t(Array.isArray(n) ? n.map(f => ({ ...f, poster_url: (f.poster_url && f.poster_url.startsWith('/')) ? o + f.poster_url : f.poster_url })) : [])
                    } catch (e) {
                        A("Could not load films.")
                    } finally {
                        a(!1)
                    }
                }

                function ej(e) {
                    "ready" === e.status && (c(e), h(""), p("ad"), s("detail"))
                }

                function ew() {
                    Q.current = !0, eC(), "sync" === l ? s("detail") : "detail" === l && (s("dashboard"), c(null))
                }
                async function eS() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                    if (d && (e || (q.current = 0, Q.current = !1), !Q.current)) try {
                        if (eh.current || (eh.current = new(window.AudioContext || window.webkitAudioContext)), "suspended" === eh.current.state && await eh.current.resume(), /iPad|iPhone|iPod/.test(navigator.userAgent) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 1) {
                            if (en.current) en.current.paused && en.current.play().catch(() => {});
                            else {
                                let e = new Audio;
                                e.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA", e.volume = 0, e.play().catch(() => {}), en.current = e
                            }
                        }
                        let e = await navigator.mediaDevices.getUserMedia({
                                audio: {
                                    echoCancellation: !1,
                                    noiseSuppression: !1,
                                    autoGainControl: !1,
                                    sampleRate: 44100
                                }
                            }),
                            t = e;
                        if (H && eh.current) try {
                            let n = eh.current,
                                r = n.createMediaStreamSource(e),
                                i = n.createGain();
                            i.gain.value = 4;
                            let o = n.createMediaStreamDestination();
                            r.connect(i), i.connect(o), t = o.stream, console.log("[Boost] Mic boosted 4\xd7 (+12dB)")
                        } catch (n) {
                            console.warn("[Boost] GainNode failed, using raw stream:", n), t = e
                        }
                        v("listening"), w(20), A(H ? "Listening (Boost ON)…" : "Listening to theatre audio…"), et.current = [];
                        let n = Date.now(),
                            r = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : MediaRecorder.isTypeSupported("audio/mp4") ? "audio/mp4" : "",
                            i = new MediaRecorder(t, {
                                mimeType: r
                            });
                        ee.current = i, i.ondataavailable = e => {
                            e.data.size > 0 && et.current.push(e.data)
                        }, i.onstop = async () => {
                            e.getTracks().forEach(e => e.stop()), await ek(n)
                        }, i.start(100);
                        let o = 20;
                        er.current = setInterval(() => {
                            o -= 1, w(o), o <= 0 && (clearInterval(er.current), i.stop())
                        }, 1e3)
                    } catch (e) {
                        v("error"), A("Microphone access denied. Please allow mic permission in your browser.")
                    }
                }
                async function ek(e) {
                    v("processing"), A("Matching audio fingerprint…");
                    let t = 0,
                        n = setInterval(() => {
                            (t += 12 * Math.random()) > 90 && (t = 90), R(t)
                        }, 300),
                        r = new Blob(et.current, {
                            type: "audio/webm"
                        }),
                        i = new FormData;
                    i.append("film_id", d.id), i.append("audio_snippet", r, "snippet.webm"), i.append("mode", u);
                    try {
                        let t;
                        let r = await fetch("".concat(o, "/sync/match"), {
                                method: "POST",
                                body: i
                            }),
                            a = Date.now(),
                            l = await r.json();
                        if (clearInterval(n), R(100), !r.ok || l.error) {
                            let e = l.message || "Audio not audible. Hold device near speaker.";
                            q.current < 2 ? !Q.current && (q.current += 1, q.current <= 2 && (console.log("[AutoRetry] Attempt ".concat(q.current, "/2 in 1s...")), A("No match — auto-retrying (".concat(q.current, "/2)…")), v("idle"), setTimeout(() => {
                                Q.current || eS(!0)
                            }, 1e3))) : (v("error"), A(e));
                            return
                        }
                        k(l), v("matched");
                        let s = (a - e) / 1e3,
                            c = l.offset_seconds || 0,
                            p = c + s;
                        console.log("[FirstSync] raw=".concat(c.toFixed(2), "s elapsed=").concat(s.toFixed(2), "s compensated=").concat(p.toFixed(2), "s")), ed.current = d.id, el.current = l.ad_url || "", es.current = l.cc_url || "",
                            function(e, t, n) {
                                let r = en.current;
                                if (n && r && eg.current) {
                                    let n = ep.current + (Date.now() - eu.current) / 1e3,
                                        r = e - n;
                                    if (console.log("[Resync] wall=".concat(n.toFixed(2), "s server=").concat(e.toFixed(2), "s drift=").concat(r.toFixed(2), "s conf=").concat((100 * t).toFixed(0), "%")), t < .7) {
                                        console.log("[Resync] ⚠️ Low confidence — skipping");
                                        return
                                    }
                                    Math.abs(r) > 1.5 ? (console.log("[Resync] ✅ Updating wall clock by ".concat(r.toFixed(2), "s (audio NOT seeked — no cuts)")), ep.current = e, eu.current = Date.now(), P(r), M(e => e + 1)) : (ep.current = n, eu.current = Date.now())
                                } else ep.current = e, eu.current = Date.now()
                            }(p, l.confidence, !1), A("Synced at ".concat(eA(p))), ("ad" === u || "both" === u) && l.ad_url ? function(e, t) {
                                let n;
                                if (!e) return;
                                let r = /iPad|iPhone|iPod/.test(navigator.userAgent) || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 1;
                                r && en.current ? ((n = en.current).pause(), n.removeAttribute("src"), n.load()) : (en.current && (en.current.pause(), en.current.src = ""), (n = new Audio).preload = "auto", en.current = n), eh.current && "suspended" === eh.current.state && eh.current.resume().catch(e => console.warn("[AD] AudioContext resume:", e));
                                let i = () => ep.current + (Date.now() - eu.current) / 1e3;
                                eg.current = !0, ey(!1), r ? (n.src = e, n.load(), n.play().catch(e => console.warn("[AD iOS] play blocked:", e)), n.addEventListener("loadedmetadata", () => {
                                    let e = i();
                                    console.log("[AD iOS] loadedmetadata — seek to ".concat(e.toFixed(2), "s")), n.currentTime = e, n.play().catch(e => console.warn("[AD iOS] post-seek play blocked:", e))
                                }, {
                                    once: !0
                                })) : (n.addEventListener("loadedmetadata", () => {
                                    let e = i();
                                    console.log("[AD] loadedmetadata — seek to wall=".concat(e.toFixed(2), "s")), n.currentTime = e, n.play().catch(e => console.warn("[AD] play() blocked:", e))
                                }, {
                                    once: !0
                                }), n.src = e, n.load()), n.addEventListener("playing", () => {
                                    let e = i();
                                    console.log("[AD] ✅ Playing at ".concat(n.currentTime.toFixed(2), "s | wall=").concat(e.toFixed(2), "s | drift=").concat((e - n.currentTime).toFixed(2), "s"))
                                }, {
                                    once: !0
                                }), n.addEventListener("error", t => console.error("[AD] Load error:", e, t));
                                let o = setTimeout(() => {
                                    n.readyState < 1 && (console.warn("[AD] Fallback: forcing from wall clock"), n.currentTime = i(), n.play().catch(() => {}))
                                }, 8e3);
                                n.addEventListener("loadedmetadata", () => clearTimeout(o), {
                                    once: !0
                                })
                            }(l.ad_url, 0) : eg.current = !0, ei.current && clearInterval(ei.current), t = 0, ei.current = setInterval(() => {
                                let e;
                                let n = en.current,
                                    r = Date.now(),
                                    i = ep.current + (r - eu.current) / 1e3;
                                null != n && eg.current && !n.paused && n.currentTime >= i - .5 && n.currentTime <= i + 5 ? (e = n.currentTime, r - t >= 1e3 && (ep.current = n.currentTime, eu.current = r, t = r)) : e = i, L(e);
                                let o = i + $.current,
                                    a = ec.current;
                                if (a.length > 0) {
                                    let e = a.find(e => o >= e.start && o <= e.end);
                                    I(e ? e.text : "")
                                }
                            }, 100), ("cc" === u || "both" === u) && l.cc_url && (async () => {
                                try {
                                    console.log("[CC] Fetching in background:", l.cc_url);
                                    let e = await fetch(l.cc_url, {
                                        headers: {
                                            Accept: "text/plain, text/srt, */*"
                                        },
                                        cache: "no-cache",
                                        credentials: "omit"
                                    });
                                    if (e.ok) {
                                        let t = await e.arrayBuffer(),
                                            n = new TextDecoder("utf-8", {
                                                fatal: !1,
                                                ignoreBOM: !1
                                            }).decode(t),
                                            r = function(e) {
                                                let t = [],
                                                    n = e.replace(/^\uFEFF/, "").replace(/^\uFFFE/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n"),
                                                    r = /[\u0C80-\u0CFF]/.test(n),
                                                    i = /[\xc0-\xff]{3,}/.test(n);
                                                for (let e of (!r && i && console.warn("[CC] ⚠️ Text appears garbled — SRT file may need re-uploading with UTF-8 encoding"), r && console.log("[CC] ✅ Kannada Unicode text detected"), n.trim().split(/\n\s*\n/))) {
                                                    let n = e.trim().split("\n").map(e => e.trim()).filter(Boolean);
                                                    if (n.length < 2) continue;
                                                    let r = n.findIndex(e => /\d{1,2}:\d{2}:\d{2}[,.]\d{3}\s*-->/.test(e));
                                                    if (-1 === r) continue;
                                                    let i = n[r].match(/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{3})/);
                                                    if (!i) continue;
                                                    let o = (e, t, n, r) => 3600 * parseInt(e) + 60 * parseInt(t) + parseInt(n) + parseInt(r) / 1e3,
                                                        a = n.slice(r + 1).join("\n").replace(/<[^>]+>/g, "").replace(/\{[^}]+\}/g, "").trim();
                                                    a && t.push({
                                                        start: o(i[1], i[2], i[3], i[4]),
                                                        end: o(i[5], i[6], i[7], i[8]),
                                                        text: a
                                                    })
                                                }
                                                return console.log("[CC] Parsed ".concat(t.length, " cues | Kannada: ").concat(/[\u0C80-\u0CFF]/.test(n))), t
                                            }(n);
                                        B(r), ec.current = r, console.log("[CC] ✅ Loaded ".concat(r.length, " cues"))
                                    } else console.error("[CC] Fetch failed:", e.status)
                                } catch (e) {
                                    console.error("[CC] Fetch error:", e)
                                }
                            })()
                    } catch (e) {
                        clearInterval(n), v("error"), A("Connection error. Check your internet.")
                    }
                }

                function eC() {
                    var e;
                    (null === (e = ee.current) || void 0 === e ? void 0 : e.state) === "recording" && (clearInterval(er.current), ee.current.stop()), en.current && (en.current.pause(), en.current.src = "", en.current = null), ei.current && clearInterval(ei.current), eo.current && clearInterval(eo.current), eg.current = !1, ea.current = !1, ec.current = [], v("idle"), A(""), k(null), w(20), R(0), B([]), I(""), L(0), N(0), M(0), P(0), J(0)
                }

                function eA(e) {
                    return "".concat(Math.floor(e / 3600), ":").concat(String(Math.floor(e % 3600 / 60)).padStart(2, "0"), ":").concat(String(Math.floor(e % 60)).padStart(2, "0"))
                }(0, i.useEffect)(() => {
                    ev()
                }, []), (0, i.useEffect)(() => {
                    let e = e => e.preventDefault(),
                        t = e => {
                            if ("F12" === e.key || e.ctrlKey && e.shiftKey && ["I", "i", "J", "j", "C", "c"].includes(e.key) || e.ctrlKey && ["u", "U", "s", "S"].includes(e.key)) return e.preventDefault(), !1
                        };
                    return document.addEventListener("contextmenu", e), document.addEventListener("keydown", t), () => {
                        document.removeEventListener("contextmenu", e), document.removeEventListener("keydown", t)
                    }
                }, []), (0, i.useEffect)(() => {
                    if (window.navigator.standalone || window.matchMedia("(display-mode: standalone)").matches || window.__appInstalled) {
                        V(!0);
                        return
                    }
                    window.__installPrompt && X(window.__installPrompt);
                    let e = () => {
                            window.__installPrompt && X(window.__installPrompt)
                        },
                        t = () => {
                            V(!0), X(null)
                        };
                    return window.addEventListener("installpromptready", e), window.addEventListener("appinstalled_custom", t), window.addEventListener("beforeinstallprompt", e => {
                        e.preventDefault(), X(e)
                    }), () => {
                        window.removeEventListener("installpromptready", e), window.removeEventListener("appinstalled_custom", t)
                    }
                }, []), (0, i.useEffect)(() => {
                    $.current = Z
                }, [Z]), (0, i.useEffect)(() => (eb(), () => void(ex.current && (ex.current.release(), ex.current = null))), []), (0, i.useEffect)(() => {
                    function e() {
                        if ("visible" === document.visibilityState) {
                            let e = en.current;
                            eh.current && "suspended" === eh.current.state ? eh.current.resume().then(() => {
                                console.log("[Visibility] AudioContext resumed after interruption"), e && eg.current && e.paused && e.play().catch(e => {
                                    console.warn("[Visibility] audio.play() blocked after call — showing tap-to-resume:", e), ey(!0)
                                })
                            }) : e && eg.current && e.paused && e.play().catch(e => {
                                console.warn("[Visibility] audio paused after call — showing tap-to-resume:", e), ey(!0)
                            }), e && eg.current && e.currentTime > 0 && (ep.current = e.currentTime, eu.current = Date.now(), console.log("[Visibility] Re-anchored wall clock at ".concat(e.currentTime.toFixed(2), "s"))), eb()
                        }
                    }
                    return document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e)
                }, []);
                let ez = ["All", ...Array.from(new Set(e.map(e => e.language).filter(Boolean)))];
                e.filter(e => ("All" === y || e.language === y) && (!x || !!e.title.toLowerCase().includes(x.toLowerCase())));
                let eR = (null == d ? void 0 : d.ad_cc_languages) || [],
                    [eW, eB] = (0, i.useState)("home"),
                    [eD, eI] = (0, i.useState)(0),
                    eF = e.filter(e => "ready" === e.status),
                    eL = e.filter(e => "coming_soon" === e.status);
                return ((0, i.useEffect)(() => {
                    if (eF.length <= 1) return;
                    let e = setInterval(() => eI(e => (e + 1) % eF.length), 5e3);
return () => clearInterval(e)
                }, [eF.length]), "dashboard" === l) ? (0, r.jsxs)("div", {
                    style: {
                        background: "var(--navy-950)",
                        minHeight: "100vh",
                        paddingBottom: 80
                    },
                    children: [(0, r.jsx)("header", {
                        style: {
                            padding: "14px 20px",
                            borderBottom: "1px solid var(--border-subtle)",
                            background: "var(--navy-900)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            position: "sticky",
                            top: 0,
                            zIndex: 50
                        },
                        children: (0, r.jsx)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 10
                            },
                            children: [(0, r.jsx)("span", {
                                style: {
                                    fontWeight: 800,
                                    color: "var(--text-primary)",
                                    fontSize: 15,
                                    letterSpacing: .3
                                },
                                children: "Film ADCC by Arjun Doni"
                            })]
                        })
                    }), "home" === eW && eF.length > 0 && (0, r.jsxs)("div", {
                        style: {
                            position: "relative",
                            overflow: "hidden",
                            height: 240,
                            background: "#000"
                        },
                        children: [eF.map((e, t) => (0, r.jsxs)("div", {
                            onClick: () => {
                                t === eD && ej(e)
                            },
                            style: {
                                position: "absolute",
                                inset: 0,
                                opacity: t === eD ? 1 : 0,
                                transition: "opacity 0.8s ease",
                                cursor: t === eD ? "pointer" : "default",
                                pointerEvents: t === eD ? "auto" : "none"
                            },
                            children: [e.poster_url ? (0, r.jsx)("img", {
                                src: e.poster_url,
                                alt: e.title,
                                loading: "eager",
                                fetchPriority: "high",
                                style: {
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    filter: "brightness(0.45)"
                                }
                            }) : (0, r.jsx)("div", {
                                style: {
                                    width: "100%",
                                    height: "100%",
                                    background: "linear-gradient(135deg, #0f1d3a, #0d3458)"
                                }
                            }), (0, r.jsxs)("div", {
                                style: {
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    padding: "20px 20px 16px",
                                    background: "linear-gradient(to top, rgba(7,9,26,0.98) 0%, transparent 100%)"
                                },
                                children: [(0, r.jsx)("div", {
                                    style: {
                                        display: "inline-block",
                                        background: "var(--cyan-400)",
                                        color: "#07091a",
                                        fontSize: 9,
                                        fontWeight: 800,
                                        letterSpacing: 1.5,
                                        padding: "3px 8px",
                                        borderRadius: 4,
                                        marginBottom: 6
                                    },
                                    children: "NOW SHOWING"
                                }), (0, r.jsx)("p", {
                                    style: {
                                        color: "var(--text-primary)",
                                        fontWeight: 800,
                                        fontSize: 20,
                                        lineHeight: 1.2,
                                        marginBottom: 4
                                    },
                                    children: e.title
                                }), (0, r.jsxs)("p", {
                                    style: {
                                        color: "rgba(255,255,255,0.5)",
                                        fontSize: 12
                                    },
                                    children: [e.language || "", " ", e.genre ? "\xb7 ".concat(e.genre) : ""]
                                })]
                            })]
                        }, e.id)), (0, r.jsx)("div", {
                            style: {
                                position: "absolute",
                                bottom: 12,
                                right: 16,
                                display: "flex",
                                gap: 5,
                                zIndex: 10
                            },
                            children: eF.map((e, t) => (0, r.jsx)("button", {
                                onClick: e => {
                                    e.stopPropagation(), eI(t)
                                },
                                style: {
                                    width: t === eD ? 20 : 6,
                                    height: 6,
                                    borderRadius: 3,
                                    background: t === eD ? "var(--cyan-400)" : "rgba(255,255,255,0.3)",
                                    border: "none",
                                    cursor: "pointer",
                                    transition: "all 0.3s",
                                    padding: 0
                                }
                            }, t))
                        })]
                    }), (0, r.jsxs)("div", {
                        style: {
                            padding: "0 16px"
                        },
                        children: ["home" === eW && (0, r.jsxs)("div", {
                            style: {
                                position: "relative",
                                margin: "14px 0 14px"
                            },
                            children: [(0, r.jsxs)("svg", {
                                style: {
                                    position: "absolute",
                                    left: 14,
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    width: 16,
                                    height: 16,
                                    color: "var(--text-muted)"
                                },
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                viewBox: "0 0 24 24",
                                children: [(0, r.jsx)("circle", {
                                    cx: "11",
                                    cy: "11",
                                    r: "8"
                                }), (0, r.jsx)("path", {
                                    d: "m21 21-4.35-4.35"
                                })]
                            }), (0, r.jsx)("input", {
                                className: "search-input",
                                placeholder: "Search titles...",
                                value: x,
                                onChange: e => f(e.target.value),
                                style: {
                                    paddingLeft: 40
                                }
                            })]
                        }), "home" === eW && (0, r.jsx)("div", {
                            style: {
                                display: "flex",
                                gap: 8,
                                overflowX: "auto",
                                paddingBottom: 14,
                                marginBottom: 4
                            },
                            children: ez.map(e => (0, r.jsx)("button", {
                                className: "lang-pill ".concat(y === e ? "active" : ""),
                                onClick: () => m(e),
                                children: e
                            }, e))
                        }), "home" === eW && (0, r.jsxs)(r.Fragment, {
                            children: [n && (0, r.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: "60px 0"
                                },
                                children: [(0, r.jsx)("div", {
                                    style: {
                                        width: 28,
                                        height: 28,
                                        border: "3px solid var(--navy-600)",
                                        borderTopColor: "var(--cyan-400)",
                                        borderRadius: "50%",
                                        animation: "fp-spin 0.8s linear infinite",
                                        margin: "0 auto 12px"
                                    }
                                }), (0, r.jsx)("p", {
                                    style: {
                                        color: "var(--text-muted)",
                                        fontSize: 13
                                    },
                                    children: "Loading films…"
                                })]
                            }), !n && (0, r.jsxs)(r.Fragment, {
                                children: [eF.filter(e => !x || e.title.toLowerCase().includes(x.toLowerCase())).filter(e => "All" === y || e.language === y).length > 0 && (0, r.jsxs)("section", {
                                    style: {
                                        marginBottom: 28
                                    },
                                    children: [(0, r.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 10,
                                            marginBottom: 14
                                        },
                                        children: [(0, r.jsx)("div", {
                                            style: {
                                                width: 3,
                                                height: 18,
                                                background: "var(--cyan-400)",
                                                borderRadius: 2
                                            }
                                        }), (0, r.jsx)("h2", {
                                            style: {
                                                color: "var(--text-primary)",
                                                fontWeight: 800,
                                                fontSize: 16
                                            },
                                            children: "Now Showing"
                                        }), (0, r.jsxs)("span", {
                                            style: {
                                                fontSize: 11,
                                                color: "var(--cyan-400)",
                                                background: "rgba(34,211,238,0.1)",
                                                padding: "2px 8px",
                                                borderRadius: 10,
                                                fontWeight: 600
                                            },
                                            children: [eF.filter(e => !x || e.title.toLowerCase().includes(x.toLowerCase())).filter(e => "All" === y || e.language === y).length, " films"]
                                        })]
                                    }), (0, r.jsx)("div", {
                                        style: {
                                            display: "grid",
                                            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                                            gap: 14
                                        },
                                        children: eF.filter(e => !x || e.title.toLowerCase().includes(x.toLowerCase())).filter(e => "All" === y || e.language === y).map((e, t) => (0, r.jsxs)("div", {
                                            className: "poster-card fade-in",
                                            style: {
                                                animationDelay: "".concat(.05 * t, "s"),
                                                cursor: "pointer"
                                            },
                                            onClick: () => ej(e),
                                            children: [e.poster_url ? (0, r.jsx)("img", {
                                                src: e.poster_url,
                                                alt: e.title,
                                                loading: "lazy",
                                                style: {
                                                    width: "100%",
                                                    aspectRatio: "2/3",
                                                    objectFit: "cover",
                                                    display: "block"
                                                }
                                            }) : (0, r.jsx)("div", {
                                                style: {
                                                    width: "100%",
                                                    aspectRatio: "2/3",
                                                    background: "linear-gradient(135deg, #0f1d3a, #0d3458)",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center"
                                                },
                                                children: (0, r.jsx)("svg", {
                                                    style: {
                                                        width: 32,
                                                        height: 32,
                                                        opacity: .3
                                                    },
                                                    fill: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: (0, r.jsx)("path", {
                                                        d: "M18 4H6L2 8v8l4 4h12l4-4V8l-4-4zM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"
                                                    })
                                                })
                                            }), (0, r.jsx)("div", {
                                                style: {
                                                    position: "absolute",
                                                    top: 8,
                                                    left: 8
                                                },
                                                children: (0, r.jsx)("span", {
                                                    style: {
                                                        background: "#10b981",
                                                        color: "var(--text-primary)",
                                                        fontSize: 8,
                                                        fontWeight: 800,
                                                        letterSpacing: 1,
                                                        padding: "2px 6px",
                                                        borderRadius: 4
                                                    },
                                                    children: "READY"
                                                })
                                            }), (0, r.jsxs)("div", {
                                                style: {
                                                    padding: "10px 10px 12px"
                                                },
                                                children: [(0, r.jsx)("p", {
                                                    style: {
                                                        fontWeight: 700,
                                                        color: "var(--text-primary)",
                                                        fontSize: 12,
                                                        lineHeight: 1.3,
                                                        marginBottom: 2
                                                    },
                                                    children: e.title
                                                }), (0, r.jsx)("p", {
                                                    style: {
                                                        fontSize: 10,
                                                        color: "var(--text-muted)",
                                                        marginBottom: e.director ? 2 : 0
                                                    },
                                                    children: e.language || e.genre || ""
                                                }), e.director && (0, r.jsxs)("p", {
                                                    style: {
                                                        fontSize: 10,
                                                        color: "#94a3b8"
                                                    },
                                                    children: ["Dir. ", e.director]
                                                })]
                                            })]
                                        }, e.id))
                                    })]
                                }), eL.filter(e => !x || e.title.toLowerCase().includes(x.toLowerCase())).filter(e => "All" === y || e.language === y).length > 0 && (0, r.jsxs)("section", {
                                    style: {
                                        marginBottom: 24
                                    },
                                    children: [(0, r.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 10,
                                            marginBottom: 14
                                        },
                                        children: [(0, r.jsx)("div", {
                                            style: {
                                                width: 3,
                                                height: 18,
                                                background: "#f59e0b",
                                                borderRadius: 2
                                            }
                                        }), (0, r.jsx)("h2", {
                                            style: {
                                                color: "var(--text-primary)",
                                                fontWeight: 800,
                                                fontSize: 16
                                            },
                                            children: "Upcoming Films"
                                        }), (0, r.jsx)("span", {
                                            style: {
                                                fontSize: 11,
                                                color: "#f59e0b",
                                                background: "rgba(245,158,11,0.1)",
                                                padding: "2px 8px",
                                                borderRadius: 10,
                                                fontWeight: 600
                                            },
                                            children: "Coming Soon"
                                        })]
                                    }), (0, r.jsx)("div", {
                                        style: {
                                            display: "grid",
                                            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                                            gap: 14
                                        },
                                        children: eL.filter(e => !x || e.title.toLowerCase().includes(x.toLowerCase())).filter(e => "All" === y || e.language === y).map((e, t) => (0, r.jsxs)("div", {
                                            className: "poster-card fade-in",
                                            onClick: () => {
                                                let pwd = prompt("Enter password to unlock this upcoming film:");
                                                "arjun123" === pwd ? (c(e), h(""), p("ad"), s("detail")) : null !== pwd && alert("Incorrect password!")
                                            },
                                            style: {
                                                animationDelay: "".concat(.05 * t, "s"),
                                                opacity: .75,
                                                cursor: "pointer"
                                            },
                                            children: [e.poster_url ? (0, r.jsx)("img", {
                                                src: e.poster_url,
                                                alt: e.title,
                                                loading: "lazy",
                                                style: {
                                                    width: "100%",
                                                    aspectRatio: "2/3",
                                                    objectFit: "cover",
                                                    display: "block",
                                                    filter: "grayscale(30%)"
                                                }
                                            }) : (0, r.jsx)("div", {
                                                style: {
                                                    width: "100%",
                                                    aspectRatio: "2/3",
                                                    background: "linear-gradient(135deg, #1a1a2e, #2a2a4e)",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center"
                                                },
                                                children: (0, r.jsx)("svg", {
                                                    style: {
                                                        width: 32,
                                                        height: 32,
                                                        opacity: .3
                                                    },
                                                    fill: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: (0, r.jsx)("path", {
                                                        d: "M18 4H6L2 8v8l4 4h12l4-4V8l-4-4zM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"
                                                    })
                                                })
                                            }), (0, r.jsx)("div", {
                                                style: {
                                                    position: "absolute",
                                                    top: 8,
                                                    left: 8
                                                },
                                                children: (0, r.jsx)("span", {
                                                    style: {
                                                        background: "#f59e0b",
                                                        color: "#07091a",
                                                        fontSize: 8,
                                                        fontWeight: 800,
                                                        letterSpacing: 1,
                                                        padding: "2px 6px",
                                                        borderRadius: 4
                                                    },
                                                    children: "SOON"
                                                })
                                            }), (0, r.jsxs)("div", {
                                                style: {
                                                    padding: "10px 10px 12px"
                                                },
                                                children: [(0, r.jsx)("p", {
                                                    style: {
                                                        fontWeight: 700,
                                                        color: "var(--text-primary)",
                                                        fontSize: 12,
                                                        lineHeight: 1.3,
                                                        marginBottom: 2
                                                    },
                                                    children: e.title
                                                }), (0, r.jsx)("p", {
                                                    style: {
                                                        fontSize: 10,
                                                        color: "var(--text-muted)",
                                                        marginBottom: e.director ? 2 : 0
                                                    },
                                                    children: e.language || e.genre || ""
                                                }), e.director && (0, r.jsxs)("p", {
                                                    style: {
                                                        fontSize: 10,
                                                        color: "#94a3b8"
                                                    },
                                                    children: ["Dir. ", e.director]
                                                })]
                                            })]
                                        }, e.id))
                                    })]
                                }), 0 === eF.length && 0 === eL.length && (0, r.jsxs)("div", {
                                    style: {
                                        textAlign: "center",
                                        padding: "60px 20px"
                                    },
                                    children: [(0, r.jsx)("svg", {
                                        style: {
                                            width: 48,
                                            height: 48,
                                            opacity: .2,
                                            margin: "0 auto 16px",
                                            display: "block"
                                        },
                                        fill: "currentColor",
                                        viewBox: "0 0 24 24",
                                        children: (0, r.jsx)("path", {
                                            d: "M18 4H6L2 8v8l4 4h12l4-4V8l-4-4zM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"
                                        })
                                    }), (0, r.jsx)("p", {
                                        style: {
                                            fontWeight: 600,
                                            color: "var(--text-primary)",
                                            marginBottom: 4
                                        },
                                        children: "No Films Available"
                                    }), (0, r.jsx)("p", {
                                        style: {
                                            fontSize: 13,
                                            color: "var(--text-muted)"
                                        },
                                        children: "Check back soon."
                                    }), (0, r.jsx)("button", {
                                        onClick: ev,
                                        style: {
                                            marginTop: 16,
                                            background: "none",
                                            border: "1px solid var(--border-subtle)",
                                            borderRadius: 8,
                                            color: "var(--text-muted)",
                                            fontSize: 12,
                                            padding: "8px 16px",
                                            cursor: "pointer"
                                        },
                                        children: "Refresh"
                                    })]
                                })]
                            })]
                        }), "about" === eW && (0, r.jsxs)("div", {
                            style: {
                                padding: "20px 0",
                                maxWidth: 600
                            },
                            children: [(0, r.jsx)("h1", {
                                style: {
                                    color: "var(--text-primary)",
                                    fontWeight: 800,
                                    fontSize: 22,
                                    marginBottom: 6
                                },
                                children: "About Us"
                            }), (0, r.jsx)("div", {
                                style: {
                                    width: 40,
                                    height: 3,
                                    background: "var(--cyan-400)",
                                    borderRadius: 2,
                                    marginBottom: 20
                                }
                            }), (0, r.jsxs)("div", {
                                style: {
                                    background: "var(--navy-900)",
                                    borderRadius: 16,
                                    padding: "20px",
                                    border: "1px solid var(--border-subtle)",
                                    marginBottom: 16
                                },
                                children: [(0, r.jsx)("p", {
                                    style: {
                                        color: "var(--cyan-400)",
                                        fontWeight: 700,
                                        fontSize: 13,
                                        marginBottom: 10
                                    },
                                    children: "Who We Are"
                                }), (0, r.jsx)("p", {
                                    style: {
                                        color: "var(--text-secondary)",
                                        fontSize: 14,
                                        lineHeight: 1.7
                                    },
                                    children: "ADCCWORLD is a cinema accessibility platform dedicated to providing Audio Description (AD) and Closed Captions (CC) for film audiences across India. We believe every person deserves to fully experience the magic of cinema."
                                })]
                            }), (0, r.jsxs)("div", {
                                style: {
                                    background: "var(--navy-900)",
                                    borderRadius: 16,
                                    padding: "20px",
                                    border: "1px solid var(--border-subtle)",
                                    marginBottom: 16
                                },
                                children: [(0, r.jsx)("p", {
                                    style: {
                                        color: "var(--cyan-400)",
                                        fontWeight: 700,
                                        fontSize: 13,
                                        marginBottom: 10
                                    },
                                    children: "Our Mission"
                                }), (0, r.jsx)("p", {
                                    style: {
                                        color: "var(--text-secondary)",
                                        fontSize: 14,
                                        lineHeight: 1.7
                                    },
                                    children: "To make cinema inclusive for visually impaired and hearing-impaired audiences by delivering real-time, perfectly synchronised audio descriptions and closed captions directly to their personal devices — without disturbing other viewers."
                                })]
                            }), (0, r.jsxs)("div", {
                                style: {
                                    background: "var(--navy-900)",
                                    borderRadius: 16,
                                    padding: "20px",
                                    border: "1px solid var(--border-subtle)",
                                    marginBottom: 16
                                },
                                children: [(0, r.jsx)("p", {
                                    style: {
                                        color: "var(--cyan-400)",
                                        fontWeight: 700,
                                        fontSize: 13,
                                        marginBottom: 14
                                    },
                                    children: "How It Works"
                                }), [{
                                    step: "1",
                                    title: "Select Your Film",
                                    desc: "Choose the currently playing film from our catalogue."
                                }, {
                                    step: "2",
                                    title: "Start Sync",
                                    desc: "Hold your device near the cinema speaker for 20 seconds."
                                }, {
                                    step: "3",
                                    title: "Enjoy",
                                    desc: "Audio Description plays in your earphones. Captions appear on screen — perfectly in sync."
                                }].map(e => (0, r.jsxs)("div", {
                                    style: {
                                        display: "flex",
                                        gap: 14,
                                        marginBottom: 14
                                    },
                                    children: [(0, r.jsx)("div", {
                                        style: {
                                            width: 28,
                                            height: 28,
                                            borderRadius: "50%",
                                            background: "linear-gradient(135deg,#22d3ee,#2dd4bf)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: 12,
                                            fontWeight: 800,
                                            color: "#07091a",
                                            flexShrink: 0
                                        },
                                        children: e.step
                                    }), (0, r.jsxs)("div", {
                                        children: [(0, r.jsx)("p", {
                                            style: {
                                                color: "var(--text-primary)",
                                                fontWeight: 700,
                                                fontSize: 13,
                                                marginBottom: 3
                                            },
                                            children: e.title
                                        }), (0, r.jsx)("p", {
                                            style: {
                                                color: "var(--text-muted)",
                                                fontSize: 12,
                                                lineHeight: 1.5
                                            },
                                            children: e.desc
                                        })]
                                    })]
                                }, e.step))]
                            }), (0, r.jsx)("div", {
                                style: {
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: 12
                                },
                                children: [{
                                    label: "Languages Supported",
                                    value: "Kannada & more"
                                }, {
                                    label: "Technology",
                                    value: "Audio Fingerprinting"
                                }, {
                                    label: "Sync Accuracy",
                                    value: "< 1 second"
                                }, {
                                    label: "Platform",
                                    value: "Web & Mobile PWA"
                                }].map(e => (0, r.jsxs)("div", {
                                    style: {
                                        background: "var(--navy-900)",
                                        borderRadius: 12,
                                        padding: "14px 16px",
                                        border: "1px solid var(--border-subtle)"
                                    },
                                    children: [(0, r.jsx)("p", {
                                        style: {
                                            color: "var(--text-muted)",
                                            fontSize: 10,
                                            fontWeight: 600,
                                            textTransform: "uppercase",
                                            letterSpacing: .5,
                                            marginBottom: 4
                                        },
                                        children: e.label
                                    }), (0, r.jsx)("p", {
                                        style: {
                                            color: "var(--text-primary)",
                                            fontWeight: 700,
                                            fontSize: 13
                                        },
                                        children: e.value
                                    })]
                                }, e.label))
                            })]
                        }), "news" === eW && (0, r.jsxs)("div", {
                            style: {
                                padding: "20px 0",
                                maxWidth: 600
                            },
                            children: [(0, r.jsx)("h1", {
                                style: {
                                    color: "var(--text-primary)",
                                    fontWeight: 800,
                                    fontSize: 22,
                                    marginBottom: 6
                                },
                                children: "Cinema News"
                            }), (0, r.jsx)("div", {
                                style: {
                                    width: 40,
                                    height: 3,
                                    background: "var(--cyan-400)",
                                    borderRadius: 2,
                                    marginBottom: 20
                                }
                            }), [{
                                date: "May 2025",
                                title: "ADCCWORLD Launches in Karnataka",
                                summary: "We are proud to announce the launch of ADCCWORLD accessibility services for Kannada cinema audiences. Our platform is now live and serving theatres across Karnataka.",
                                tag: "Announcement",
                                tagColor: "#22d3ee"
                            }, {
                                date: "April 2025",
                                title: "Audio Description Now Available for New Releases",
                                summary: "ADCCWORLD has expanded its catalogue with audio descriptions for the latest Kannada film releases. Visually impaired audiences can now enjoy a fully narrated cinema experience.",
                                tag: "Feature",
                                tagColor: "#10b981"
                            }, {
                                date: "March 2025",
                                title: "Closed Captions Support Added",
                                summary: "Hearing-impaired cinema-goers can now use ADCCWORLD's real-time closed caption service, perfectly synchronised with the film's audio track.",
                                tag: "Feature",
                                tagColor: "#10b981"
                            }].map((e, t) => (0, r.jsxs)("div", {
                                style: {
                                    background: "var(--navy-900)",
                                    borderRadius: 16,
                                    padding: "18px 20px",
                                    border: "1px solid var(--border-subtle)",
                                    marginBottom: 14
                                },
                                children: [(0, r.jsxs)("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 8,
                                        marginBottom: 10
                                    },
                                    children: [(0, r.jsx)("span", {
                                        style: {
                                            fontSize: 10,
                                            fontWeight: 700,
                                            padding: "2px 8px",
                                            borderRadius: 10,
                                            background: "".concat(e.tagColor, "18"),
                                            color: e.tagColor,
                                            letterSpacing: .5
                                        },
                                        children: e.tag
                                    }), (0, r.jsx)("span", {
                                        style: {
                                            color: "var(--text-muted)",
                                            fontSize: 11
                                        },
                                        children: e.date
                                    })]
                                }), (0, r.jsx)("p", {
                                    style: {
                                        color: "var(--text-primary)",
                                        fontWeight: 700,
                                        fontSize: 15,
                                        marginBottom: 8,
                                        lineHeight: 1.3
                                    },
                                    children: e.title
                                }), (0, r.jsx)("p", {
                                    style: {
                                        color: "var(--text-secondary)",
                                        fontSize: 13,
                                        lineHeight: 1.6
                                    },
                                    children: e.summary
                                })]
                            }, t)), (0, r.jsx)("div", {
                                style: {
                                    background: "var(--navy-900)",
                                    borderRadius: 16,
                                    padding: "20px",
                                    border: "1px dashed var(--border-subtle)",
                                    textAlign: "center"
                                },
                                children: (0, r.jsx)("p", {
                                    style: {
                                        color: "var(--text-muted)",
                                        fontSize: 13
                                    },
                                    children: "More updates coming soon. Follow us for the latest cinema accessibility news."
                                })
                            })]
                        }), "contact" === eW && (0, r.jsxs)("div", {
                            style: {
                                padding: "20px 0",
                                maxWidth: 600
                            },
                            children: [(0, r.jsx)("h1", {
                                style: {
                                    color: "var(--text-primary)",
                                    fontWeight: 800,
                                    fontSize: 22,
                                    marginBottom: 6
                                },
                                children: "Contact Us"
                            }), (0, r.jsx)("div", {
                                style: {
                                    width: 40,
                                    height: 3,
                                    background: "var(--cyan-400)",
                                    borderRadius: 2,
                                    marginBottom: 20
                                }
                            }), (0, r.jsxs)("div", {
                                style: {
                                    background: "var(--navy-900)",
                                    borderRadius: 16,
                                    padding: "20px",
                                    border: "1px solid var(--border-subtle)",
                                    marginBottom: 14
                                },
                                children: [(0, r.jsx)("p", {
                                    style: {
                                        color: "var(--cyan-400)",
                                        fontWeight: 700,
                                        fontSize: 13,
                                        marginBottom: 14
                                    },
                                    children: "Get In Touch"
                                }), [{
                                    label: "Website",
                                    value: "www.adccworld.com",
                                    icon: "web"
                                }, {
                                    label: "Email",
                                    value: "support@adccworld.com",
                                    icon: "mail"
                                }, {
                                    label: "Phone",
                                    value: "+91 XXXXX XXXXX",
                                    icon: "phone"
                                }, {
                                    label: "Location",
                                    value: "Bengaluru, Karnataka, India",
                                    icon: "map"
                                }].map(e => (0, r.jsxs)("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 14,
                                        paddingBottom: 14,
                                        marginBottom: 14,
                                        borderBottom: "1px solid var(--border-subtle)"
                                    },
                                    children: [(0, r.jsxs)("div", {
                                        style: {
                                            width: 36,
                                            height: 36,
                                            borderRadius: 10,
                                            background: "rgba(34,211,238,0.1)",
                                            border: "1px solid rgba(34,211,238,0.2)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0
                                        },
                                        children: ["web" === e.icon && (0, r.jsxs)("svg", {
                                            style: {
                                                width: 16,
                                                height: 16,
                                                color: "var(--cyan-400)"
                                            },
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            viewBox: "0 0 24 24",
                                            children: [(0, r.jsx)("circle", {
                                                cx: "12",
                                                cy: "12",
                                                r: "10"
                                            }), (0, r.jsx)("path", {
                                                d: "M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                                            })]
                                        }), "mail" === e.icon && (0, r.jsxs)("svg", {
                                            style: {
                                                width: 16,
                                                height: 16,
                                                color: "var(--cyan-400)"
                                            },
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            viewBox: "0 0 24 24",
                                            children: [(0, r.jsx)("rect", {
                                                width: "20",
                                                height: "16",
                                                x: "2",
                                                y: "4",
                                                rx: "2"
                                            }), (0, r.jsx)("path", {
                                                d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
                                            })]
                                        }), "phone" === e.icon && (0, r.jsx)("svg", {
                                            style: {
                                                width: 16,
                                                height: 16,
                                                color: "var(--cyan-400)"
                                            },
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            viewBox: "0 0 24 24",
                                            children: (0, r.jsx)("path", {
                                                d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l.97-.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
                                            })
                                        }), "map" === e.icon && (0, r.jsxs)("svg", {
                                            style: {
                                                width: 16,
                                                height: 16,
                                                color: "var(--cyan-400)"
                                            },
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            viewBox: "0 0 24 24",
                                            children: [(0, r.jsx)("path", {
                                                d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"
                                            }), (0, r.jsx)("circle", {
                                                cx: "12",
                                                cy: "10",
                                                r: "3"
                                            })]
                                        })]
                                    }), (0, r.jsxs)("div", {
                                        children: [(0, r.jsx)("p", {
                                            style: {
                                                color: "var(--text-muted)",
                                                fontSize: 10,
                                                fontWeight: 600,
                                                textTransform: "uppercase",
                                                letterSpacing: .5,
                                                marginBottom: 2
                                            },
                                            children: e.label
                                        }), (0, r.jsx)("p", {
                                            style: {
                                                color: "var(--text-primary)",
                                                fontSize: 14,
                                                fontWeight: 600
                                            },
                                            children: e.value
                                        })]
                                    })]
                                }, e.label))]
                            }), (0, r.jsxs)("div", {
                                style: {
                                    background: "var(--navy-900)",
                                    borderRadius: 16,
                                    padding: "20px",
                                    border: "1px solid var(--border-subtle)",
                                    marginBottom: 14
                                },
                                children: [(0, r.jsx)("p", {
                                    style: {
                                        color: "var(--cyan-400)",
                                        fontWeight: 700,
                                        fontSize: 13,
                                        marginBottom: 12
                                    },
                                    children: "For Theatre Partnerships"
                                }), (0, r.jsx)("p", {
                                    style: {
                                        color: "var(--text-secondary)",
                                        fontSize: 13,
                                        lineHeight: 1.6,
                                        marginBottom: 12
                                    },
                                    children: "Are you a cinema owner or distributor interested in offering accessibility services to your audiences? We would love to hear from you."
                                }), (0, r.jsx)("div", {
                                    style: {
                                        background: "rgba(34,211,238,0.06)",
                                        borderRadius: 10,
                                        padding: "12px 14px",
                                        border: "1px solid rgba(34,211,238,0.15)"
                                    },
                                    children: (0, r.jsxs)("p", {
                                        style: {
                                            color: "var(--text-muted)",
                                            fontSize: 12
                                        },
                                        children: ["Contact us at ", (0, r.jsx)("span", {
                                            style: {
                                                color: "var(--cyan-400)",
                                                fontWeight: 600
                                            },
                                            children: "partnerships@adccworld.com"
                                        }), " to get started."]
                                    })
                                })]
                            }), (0, r.jsxs)("div", {
                                style: {
                                    background: "var(--navy-900)",
                                    borderRadius: 16,
                                    padding: "18px 20px",
                                    border: "1px solid var(--border-subtle)"
                                },
                                children: [(0, r.jsx)("p", {
                                    style: {
                                        color: "var(--cyan-400)",
                                        fontWeight: 700,
                                        fontSize: 13,
                                        marginBottom: 8
                                    },
                                    children: "About This App"
                                }), (0, r.jsxs)("p", {
                                    style: {
                                        color: "var(--text-secondary)",
                                        fontSize: 13,
                                        lineHeight: 1.6
                                    },
                                    children: ["ADCCWORLD v2.2 \xb7 Built for cinema accessibility", (0, r.jsx)("br", {}), "Platform: Web PWA (Progressive Web App)", (0, r.jsx)("br", {}), "Supported on Android & iOS"]
                                })]
                            })]
                        })]
                    }), (0, r.jsx)("nav", {
                        style: {
                            position: "fixed",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            background: "var(--navy-900)",
                            borderTop: "1px solid var(--border-subtle)",
                            display: "flex",
                            zIndex: 50,
                            backdropFilter: "blur(12px)"
                        },
                        children: [{
                            id: "home",
                            label: "Home",
                            icon: e => (0, r.jsxs)("svg", {
                                style: {
                                    width: 20,
                                    height: 20
                                },
                                fill: e ? "var(--cyan-400)" : "none",
                                stroke: e ? "var(--cyan-400)" : "currentColor",
                                strokeWidth: "2",
                                viewBox: "0 0 24 24",
                                children: [(0, r.jsx)("path", {
                                    d: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
                                }), (0, r.jsx)("polyline", {
                                    points: "9 22 9 12 15 12 15 22"
                                })]
                            })
                        }].map(e => {
                            let t = eW === e.id;
                            return (0, r.jsxs)("button", {
                                onClick: () => eB(e.id),
                                style: {
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    padding: "10px 0 12px",
                                    border: "none",
                                    background: "transparent",
                                    cursor: "pointer",
                                    color: t ? "var(--cyan-400)" : "var(--text-muted)",
                                    transition: "color 0.2s",
                                    gap: 3
                                },
                                children: [e.icon(t), (0, r.jsx)("span", {
                                    style: {
                                        fontSize: 10,
                                        fontWeight: t ? 700 : 500,
                                        letterSpacing: .3
                                    },
                                    children: e.label
                                }), t && (0, r.jsx)("div", {
                                    style: {
                                        width: 16,
                                        height: 2,
                                        background: "var(--cyan-400)",
                                        borderRadius: 1,
                                        position: "absolute",
                                        bottom: 0
                                    }
                                })]
                            }, e.id)
                        })
                    }), Y && (0, r.jsx)("div", {
                        style: {
                            position: "fixed",
                            inset: 0,
                            zIndex: 999,
                            background: "rgba(0,0,0,0.85)",
                            backdropFilter: "blur(8px)",
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "center"
                        },
                        onClick: () => G(!1),
                        children: (0, r.jsxs)("div", {
                            onClick: e => e.stopPropagation(),
                            style: {
                                background: "#0d1526",
                                borderRadius: "24px 24px 0 0",
                                border: "1px solid rgba(34,211,238,0.2)",
                                width: "100%",
                                maxWidth: 480,
                                padding: "20px 20px 44px"
                            },
                            children: [(0, r.jsx)("div", {
                                style: {
                                    width: 36,
                                    height: 4,
                                    background: "rgba(255,255,255,0.12)",
                                    borderRadius: 2,
                                    margin: "0 auto 20px"
                                }
                            }), (0, r.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 14,
                                    marginBottom: 24
                                },
                                children: [(0, r.jsx)("div", {
                                    style: {
                                        width: 56,
                                        height: 56,
                                        borderRadius: 14,
                                        background: "linear-gradient(135deg,#22d3ee,#2dd4bf)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontWeight: 900,
                                        color: "#07091a",
                                        fontSize: 26,
                                        flexShrink: 0
                                    },
                                    children: "A"
                                }), (0, r.jsxs)("div", {
                                    children: [(0, r.jsx)("p", {
                                        style: {
                                            color: "var(--text-primary)",
                                            fontWeight: 800,
                                            fontSize: 17,
                                            marginBottom: 2
                                        },
                                        children: "Install ADCCWORLD"
                                    }), (0, r.jsx)("p", {
                                        style: {
                                            color: "rgba(255,255,255,0.45)",
                                            fontSize: 12
                                        },
                                        children: "Add to Home Screen for instant access"
                                    })]
                                })]
                            }), /iphone|ipad|ipod/i.test("undefined" != typeof navigator ? navigator.userAgent : "") ? (0, r.jsx)(r.Fragment, {
                                children: (0, r.jsxs)("div", {
                                    style: {
                                        background: "rgba(34,211,238,0.07)",
                                        borderRadius: 16,
                                        padding: "16px 18px",
                                        marginBottom: 12,
                                        border: "1px solid rgba(34,211,238,0.15)"
                                    },
                                    children: [(0, r.jsx)("p", {
                                        style: {
                                            color: "#22d3ee",
                                            fontWeight: 700,
                                            fontSize: 13,
                                            marginBottom: 14
                                        },
                                        children: "\uD83D\uDCF1 iPhone / iPad"
                                    }), [{
                                        n: "1",
                                        text: "Open this page in Safari (not Chrome)"
                                    }, {
                                        n: "2",
                                        text: "Tap the Share icon ⎦↑ at the bottom of the screen"
                                    }, {
                                        n: "3",
                                        text: 'Scroll and tap "Add to Home Screen"'
                                    }, {
                                        n: "4",
                                        text: 'Tap "Add" — done!'
                                    }].map(e => (0, r.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: 12,
                                            marginBottom: 10
                                        },
                                        children: [(0, r.jsx)("div", {
                                            style: {
                                                width: 22,
                                                height: 22,
                                                borderRadius: "50%",
                                                background: "#22d3ee",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: 10,
                                                fontWeight: 800,
                                                color: "#07091a",
                                                flexShrink: 0,
                                                marginTop: 1
                                            },
                                            children: e.n
                                        }), (0, r.jsx)("p", {
                                            style: {
                                                color: "rgba(255,255,255,0.8)",
                                                fontSize: 13,
                                                lineHeight: 1.5
                                            },
                                            children: e.text
                                        })]
                                    }, e.n))]
                                })
                            }) : (0, r.jsx)(r.Fragment, {
                                children: (0, r.jsxs)("div", {
                                    style: {
                                        background: "rgba(74,222,128,0.07)",
                                        borderRadius: 16,
                                        padding: "16px 18px",
                                        marginBottom: 12,
                                        border: "1px solid rgba(74,222,128,0.15)"
                                    },
                                    children: [(0, r.jsx)("p", {
                                        style: {
                                            color: "#4ade80",
                                            fontWeight: 700,
                                            fontSize: 13,
                                            marginBottom: 14
                                        },
                                        children: "\uD83E\uDD16 Android"
                                    }), [{
                                        n: "1",
                                        text: "Open this page in Chrome browser"
                                    }, {
                                        n: "2",
                                        text: "Tap the 3-dot menu ⋮ in the top-right corner"
                                    }, {
                                        n: "3",
                                        text: 'Tap "Add to Home Screen" or "Install App"'
                                    }, {
                                        n: "4",
                                        text: 'Tap "Add" or "Install" to confirm — done!'
                                    }].map(e => (0, r.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: 12,
                                            marginBottom: 10
                                        },
                                        children: [(0, r.jsx)("div", {
                                            style: {
                                                width: 22,
                                                height: 22,
                                                borderRadius: "50%",
                                                background: "#4ade80",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: 10,
                                                fontWeight: 800,
                                                color: "#07091a",
                                                flexShrink: 0,
                                                marginTop: 1
                                            },
                                            children: e.n
                                        }), (0, r.jsx)("p", {
                                            style: {
                                                color: "rgba(255,255,255,0.8)",
                                                fontSize: 13,
                                                lineHeight: 1.5
                                            },
                                            children: e.text
                                        })]
                                    }, e.n))]
                                })
                            }), (0, r.jsx)("button", {
                                onClick: () => G(!1),
                                style: {
                                    width: "100%",
                                    padding: "15px",
                                    background: "rgba(255,255,255,0.06)",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    borderRadius: 14,
                                    color: "rgba(255,255,255,0.5)",
                                    fontWeight: 600,
                                    fontSize: 14,
                                    cursor: "pointer",
                                    marginTop: 4
                                },
                                children: "Close"
                            })]
                        })
                    })]
                }) : "detail" === l ? (0, r.jsxs)("div", {
                    style: {
                        background: "var(--navy-950)",
                        minHeight: "100vh",
                        display: "flex",
                        flexDirection: "column"
                    },
                    children: [(0, r.jsxs)("header", {
                        style: {
                            padding: "14px 20px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            borderBottom: "1px solid var(--border-subtle)"
                        },
                        children: [(0, r.jsx)("button", {
                            onClick: ew,
                            style: {
                                background: "none",
                                border: "none",
                                color: "var(--text-secondary)",
                                cursor: "pointer",
                                fontSize: 14,
                                display: "flex",
                                alignItems: "center",
                                gap: 6
                            },
                            children: "‹ Exit"
                        }), (0, r.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 6
                            },
                            children: [(0, r.jsx)("span", {
                                style: {
                                    fontWeight: 700,
                                    color: "var(--text-primary)",
                                    fontSize: 13
                                },
                                children: "Film ADCC by Arjun Doni"
                            })]
                        }), (0, r.jsxs)("div", {
                            style: {
                                display: "flex",
                                gap: 12
                            },
                            children: [(0, r.jsx)("span", {
                                style: {
                                    color: "var(--text-muted)",
                                    fontSize: 16
                                },
                                children: "⚙️"
                            }), (0, r.jsx)("span", {
                                style: {
                                    color: "var(--text-muted)",
                                    fontSize: 16
                                },
                                children: "⛶"
                            })]
                        })]
                    }), (0, r.jsxs)("div", {
                        style: {
                            flex: 1,
                            overflowY: "auto",
                            padding: "24px 20px"
                        },
                        className: "fade-in",
                        children: [(0, r.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                marginBottom: 20
                            },
                            children: [(null == d ? void 0 : d.poster_url) ? (0, r.jsx)("img", {
                                src: d.poster_url,
                                alt: d.title,
                                style: {
                                    width: 120,
                                    height: 160,
                                    objectFit: "cover",
                                    borderRadius: 12,
                                    border: "2px solid var(--border-glow)",
                                    margin: "0 auto"
                                }
                            }) : (0, r.jsx)("div", {
                                style: {
                                    width: 120,
                                    height: 160,
                                    borderRadius: 12,
                                    border: "2px solid var(--border-glow)",
                                    background: "var(--navy-700)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto"
                                },
                                children: (0, r.jsx)("span", {
                                    style: {
                                        fontSize: 40,
                                        opacity: .3
                                    },
                                    children: "\uD83C\uDFAC"
                                })
                            }), (0, r.jsx)("h2", {
                                style: {
                                    fontWeight: 800,
                                    color: "var(--text-primary)",
                                    fontSize: 20,
                                    marginTop: 14
                                },
                                children: null == d ? void 0 : d.title
                            }), (0, r.jsx)("p", {
                                style: {
                                    color: "var(--text-muted)",
                                    fontSize: 13,
                                    marginTop: 2
                                },
                                children: (null == d ? void 0 : d.language) || ""
                            })]
                        }), (0, r.jsx)("p", {
                            style: {
                                textAlign: "center",
                                fontSize: 10,
                                fontWeight: 600,
                                letterSpacing: 2,
                                color: "var(--text-muted)",
                                textTransform: "uppercase",
                                marginBottom: 12
                            },
                            children: "Select AD/CC Language"
                        }), (0, r.jsxs)("div", {
                            style: {
                                background: "var(--navy-800)",
                                borderRadius: 12,
                                border: "1px solid var(--border-subtle)",
                                overflow: "hidden",
                                marginBottom: 28
                            },
                            children: [(0, r.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    borderBottom: "1px solid var(--border-subtle)"
                                },
                                children: [(0, r.jsx)("button", {
                                    className: "adcc-tab ".concat("ad" === u ? "active" : ""),
                                    onClick: () => {
                                        p("ad"), h("")
                                    },
                                    children: "Audio Description"
                                }), (0, r.jsx)("button", {
                                    className: "adcc-tab ".concat("cc" === u ? "active" : ""),
                                    onClick: () => {
                                        p("cc"), h("")
                                    },
                                    children: "Closed Captions"
                                }), (0, r.jsx)("button", {
                                    className: "adcc-tab ".concat("both" === u ? "active" : ""),
                                    onClick: () => {
                                        p("both"), h("")
                                    },
                                    children: "Both AD+CC"
                                })]
                            }), (0, r.jsx)("div", {
                                style: {
                                    padding: "16px",
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 8,
                                    minHeight: 50
                                },
                                children: eR.length > 0 ? eR.map(e => (0, r.jsx)("button", {
                                    className: "lang-chip ".concat(g === e ? "selected" : ""),
                                    onClick: () => h(e),
                                    children: e
                                }, e)) : (0, r.jsx)("p", {
                                    style: {
                                        color: "var(--text-muted)",
                                        fontSize: 13,
                                        width: "100%",
                                        textAlign: "center",
                                        padding: "8px 0"
                                    },
                                    children: "No languages available"
                                })
                            })]
                        }), (0, r.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                marginBottom: 24
                            },
                            children: [(0, r.jsx)("div", {
                                style: {
                                    width: 56,
                                    height: 56,
                                    borderRadius: "50%",
                                    background: "var(--navy-800)",
                                    border: "1px solid var(--border-subtle)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 16px",
                                    fontSize: 24
                                },
                                children: "\uD83C\uDFA4"
                            }), (0, r.jsx)("h3", {
                                style: {
                                    fontWeight: 800,
                                    color: "var(--text-primary)",
                                    fontSize: 18,
                                    marginBottom: 6
                                },
                                children: g ? "Auto Sync Ready" : "Ready to Sync"
                            }), (0, r.jsx)("p", {
                                style: {
                                    color: "var(--text-muted)",
                                    fontSize: 13,
                                    lineHeight: 1.5
                                },
                                children: g ? "After entering screen, sync starts automatically from theatre audio." : "Press play on the theatre screen, then tap Start"
                            })]
                        }), C && (0, r.jsx)("div", {
                            style: {
                                background: "rgba(245,158,11,0.1)",
                                border: "1px solid rgba(245,158,11,0.25)",
                                borderRadius: 10,
                                padding: "10px 16px",
                                marginBottom: 16,
                                textAlign: "center"
                            },
                            children: (0, r.jsx)("p", {
                                style: {
                                    color: "#f59e0b",
                                    fontSize: 13
                                },
                                children: C
                            })
                        }), (0, r.jsx)("button", {
                            className: "sync-btn",
                            disabled: !g || 0 === eR.length,
                            onClick: function() {
                                if (!g) {
                                    A("Please select a language first");
                                    return
                                }
                                s("sync"), v("idle"), A(""), k(null), R(0)
                            },
                            children: g ? "Start Auto Sync" : "Start Sync"
                        })]
                    })]
                }) : (0, r.jsxs)("div", {
                    style: {
                        background: "var(--navy-950)",
                        minHeight: "100vh",
                        display: "flex",
                        flexDirection: "column"
                    },
                    children: [(0, r.jsxs)("header", {
                        style: {
                            padding: "14px 20px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            borderBottom: "1px solid var(--border-subtle)"
                        },
                        children: [(0, r.jsx)("button", {
                            onClick: ew,
                            style: {
                                background: "none",
                                border: "none",
                                color: "var(--text-secondary)",
                                cursor: "pointer",
                                fontSize: 14,
                                display: "flex",
                                alignItems: "center",
                                gap: 6
                            },
                            children: "‹ Back"
                        }), (0, r.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 6
                            },
                            children: [(0, r.jsx)("span", {
                                style: {
                                    fontWeight: 700,
                                    color: "var(--text-primary)",
                                    fontSize: 13
                                },
                                children: "Film ADCC by Arjun Doni"
                            })]
                        }), (0, r.jsxs)("span", {
                            style: {
                                color: "var(--text-muted)",
                                fontSize: 11
                            },
                            children: [u.toUpperCase(), " \xb7 ", g]
                        })]
                    }), (0, r.jsxs)("div", {
                        style: {
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "32px 20px"
                        },
                        className: "fade-in",
                        children: ["idle" === b && (0, r.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                width: "100%",
                                maxWidth: 380
                            },
                            children: [(0, r.jsx)("div", {
                                style: {
                                    width: 90,
                                    height: 90,
                                    borderRadius: "50%",
                                    background: H ? "rgba(34,211,238,0.15)" : "var(--navy-800)",
                                    border: "2px solid ".concat(H ? "var(--cyan-400)" : "var(--border-subtle)"),
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 20px",
                                    fontSize: 36,
                                    transition: "all 0.3s"
                                },
                                children: "\uD83C\uDFA4"
                            }), (0, r.jsx)("h2", {
                                style: {
                                    fontWeight: 800,
                                    color: "var(--text-primary)",
                                    fontSize: 20,
                                    marginBottom: 8
                                },
                                children: "Ready to Listen"
                            }), (0, r.jsx)("p", {
                                style: {
                                    color: "var(--text-muted)",
                                    fontSize: 13,
                                    lineHeight: 1.6,
                                    marginBottom: 28
                                },
                                children: "Press START SYNC and place your device close to the audio source or keep it near you inside the movie theatre while the film is playing."
                            }), (0, r.jsx)("button", {
                                className: "sync-btn",
                                onClick: () => eS(!1),
                                style: {
                                    marginBottom: 14
                                },
                                children: "\uD83C\uDFA4 Start Sync"
                            }), (0, r.jsxs)("button", {
                                onClick: () => O(e => !e),
                                style: {
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    background: H ? "rgba(34,211,238,0.12)" : "rgba(255,255,255,0.05)",
                                    border: "1px solid ".concat(H ? "var(--cyan-400)" : "rgba(255,255,255,0.12)"),
                                    borderRadius: 24,
                                    padding: "8px 16px",
                                    cursor: "pointer",
                                    color: H ? "var(--cyan-400)" : "var(--text-muted)",
                                    fontSize: 12,
                                    fontWeight: 600,
                                    letterSpacing: .5,
                                    transition: "all 0.2s"
                                },
                                children: [(0, r.jsx)("span", {
                                    style: {
                                        fontSize: 14
                                    },
                                    children: "⚡"
                                }), "Boost Mic Sensitivity", (0, r.jsx)("span", {
                                    style: {
                                        background: H ? "var(--cyan-400)" : "rgba(255,255,255,0.15)",
                                        color: H ? "#07091a" : "var(--text-muted)",
                                        borderRadius: 10,
                                        padding: "2px 7px",
                                        fontSize: 10,
                                        fontWeight: 700
                                    },
                                    children: H ? "ON" : "OFF"
                                })]
                            }), H && (0, r.jsx)("p", {
                                style: {
                                    color: "var(--cyan-400)",
                                    fontSize: 11,
                                    marginTop: 8,
                                    opacity: .8
                                },
                                children: "⚡ Mic boosted +12dB — good for far seats or quiet audio"
                            })]
                        }), "listening" === b && (0, r.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                width: "100%",
                                maxWidth: 380
                            },
                            children: [(0, r.jsx)("div", {
                                className: "mic-listening",
                                style: {
                                    width: 90,
                                    height: 90,
                                    borderRadius: "50%",
                                    background: "rgba(34,211,238,0.12)",
                                    border: "2px solid var(--cyan-400)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 20px"
                                },
                                children: (0, r.jsx)("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "end",
                                        gap: 3,
                                        height: 32
                                    },
                                    children: [0, 1, 2, 3, 4].map(e => (0, r.jsx)("div", {
                                        className: "wave-bar"
                                    }, e))
                                })
                            }), (0, r.jsx)("h2", {
                                style: {
                                    fontWeight: 800,
                                    color: "var(--text-primary)",
                                    fontSize: 20,
                                    marginBottom: 4
                                },
                                children: "Listening…"
                            }), (0, r.jsx)("p", {
                                style: {
                                    color: "var(--text-muted)",
                                    fontSize: 13,
                                    marginBottom: 24
                                },
                                children: "Keep your device near the speaker"
                            }), (0, r.jsx)("div", {
                                className: "progress-bar",
                                style: {
                                    width: "100%",
                                    marginBottom: 24
                                },
                                children: (0, r.jsx)("div", {
                                    className: "progress-fill",
                                    style: {
                                        width: "".concat((20 - j) / 20 * 100, "%"),
                                        transition: "width 1s linear"
                                    }
                                })
                            }), (0, r.jsx)("button", {
                                className: "sync-btn syncing",
                                onClick: ew,
                                children: "Cancel"
                            })]
                        }), "processing" === b && (0, r.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                width: "100%",
                                maxWidth: 380
                            },
                            children: [(0, r.jsx)("div", {
                                className: "fp-spinner",
                                style: {
                                    margin: "0 auto 20px"
                                },
                                children: (0, r.jsx)("span", {
                                    style: {
                                        fontSize: 20,
                                        fontWeight: 800,
                                        color: "var(--cyan-400)"
                                    },
                                    children: "C"
                                })
                            }), (0, r.jsx)("h2", {
                                style: {
                                    fontWeight: 800,
                                    color: "var(--text-primary)",
                                    fontSize: 18,
                                    marginBottom: 8
                                },
                                children: "Matching audio fingerprint..."
                            }), (0, r.jsx)("p", {
                                style: {
                                    color: "var(--text-muted)",
                                    fontSize: 12,
                                    lineHeight: 1.5,
                                    marginBottom: 20
                                },
                                children: "Searching 60,000+ fingerprint points across the full film."
                            }), (0, r.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12
                                },
                                children: [(0, r.jsx)("div", {
                                    className: "progress-bar",
                                    style: {
                                        flex: 1
                                    },
                                    children: (0, r.jsx)("div", {
                                        className: "progress-fill",
                                        style: {
                                            width: "".concat(z, "%")
                                        }
                                    })
                                }), (0, r.jsxs)("span", {
                                    style: {
                                        color: "var(--text-muted)",
                                        fontSize: 12,
                                        minWidth: 36
                                    },
                                    children: [Math.round(z), "%"]
                                })]
                            }), (0, r.jsx)("button", {
                                className: "sync-btn",
                                style: {
                                    marginTop: 24
                                },
                                onClick: ew,
                                children: "Cancel"
                            })]
                        }), "matched" === b && S && (0, r.jsxs)("div", {
                            style: {
                                position: "fixed",
                                inset: 0,
                                background: "#000",
                                display: "flex",
                                flexDirection: "column",
                                zIndex: 50
                            },
                            children: [(0, r.jsx)("style", {
                                children: "\n              @media (orientation: landscape) {\n                .matched-layout { flex-direction: row !important; }\n                .matched-cc { flex: 1; padding: 16px 24px !important; }\n                .matched-controls { width: 200px !important; flex-direction: column !important; border-top: none !important; border-left: 1px solid rgba(255,255,255,0.08) !important; padding: 20px 16px !important; justify-content: center !important; }\n                .matched-header { padding: 8px 14px !important; }\n                .matched-time { font-size: 18px !important; }\n                .matched-cc-text { font-size: clamp(18px, 3vw, 28px) !important; }\n              }\n              @media (orientation: portrait) {\n                .matched-controls { flex-direction: row !important; }\n              }\n            "
                            }), (0, r.jsxs)("div", {
                                className: "matched-header",
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "12px 16px",
                                    background: "rgba(0,0,0,0.6)",
                                    zIndex: 10,
                                    flexShrink: 0
                                },
                                children: [(0, r.jsx)("button", {
                                    onClick: ew,
                                    style: {
                                        background: "rgba(255,255,255,0.08)",
                                        border: "1px solid rgba(255,255,255,0.12)",
                                        borderRadius: 20,
                                        color: "var(--text-primary)",
                                        cursor: "pointer",
                                        fontSize: 13,
                                        fontWeight: 600,
                                        padding: "6px 14px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 5
                                    },
                                    children: "‹ Back"
                                }), (0, r.jsxs)("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 6
                                    },
                                    children: [(0, r.jsx)("div", {
                                        style: {
                                            width: 8,
                                            height: 8,
                                            borderRadius: "50%",
                                            background: "#22d3ee",
                                            boxShadow: "0 0 6px #22d3ee"
                                        }
                                    }), (0, r.jsx)("span", {
                                        style: {
                                            color: "#22d3ee",
                                            fontSize: 10,
                                            fontWeight: 700,
                                            letterSpacing: 2
                                        },
                                        children: "SYNC LOCKED"
                                    })]
                                }), (0, r.jsx)("span", {
                                    className: "matched-time",
                                    style: {
                                        color: "var(--text-primary)",
                                        fontSize: 16,
                                        fontWeight: 800,
                                        fontFamily: "monospace",
                                        letterSpacing: 1
                                    },
                                    children: eA(F > 0 ? F : S.offset_seconds)
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "matched-layout",
                                style: {
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    overflow: "hidden"
                                },
                                children: [(0, r.jsx)("div", {
                                    className: "matched-cc",
                                    style: {
                                        flex: 1,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        padding: "20px 32px"
                                    },
                                    children: D ? (0, r.jsx)("div", {
                                        style: {
                                            textAlign: "center",
                                            maxWidth: 700,
                                            width: "100%"
                                        },
                                        children: D.split("\n").map((e, t) => (0, r.jsx)("p", {
                                            className: "matched-cc-text",
                                            style: {
                                                color: "var(--text-primary)",
                                                fontSize: "clamp(20px, 4vw, 36px)",
                                                fontWeight: 700,
                                                lineHeight: 1.4,
                                                textShadow: "0 2px 12px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,0.8)",
                                                margin: "4px 0",
                                                fontFamily: "'Noto Sans Kannada', 'Noto Sans', system-ui, sans-serif"
                                            },
                                            children: e
                                        }, t))
                                    }) : (0, r.jsx)("div", {
                                        style: {
                                            textAlign: "center",
                                            opacity: .3
                                        },
                                        children: ("cc" === u || "both" === u) && W.length > 0 ? (0, r.jsx)("p", {
                                            style: {
                                                color: "var(--text-primary)",
                                                fontSize: 14
                                            },
                                            children: "● Waiting for dialogue…"
                                        }) : (0, r.jsx)("p", {
                                            style: {
                                                color: "var(--text-primary)",
                                                fontSize: 14
                                            },
                                            children: "AD Audio Playing"
                                        })
                                    })
                                }), (0, r.jsxs)("div", {
                                    className: "matched-controls",
                                    style: {
                                        background: "rgba(0,0,0,0.85)",
                                        borderTop: "1px solid rgba(255,255,255,0.08)",
                                        padding: "12px 20px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-around",
                                        gap: 12,
                                        flexShrink: 0
                                    },
                                    children: [ef && ("ad" === u || "both" === u) && (0, r.jsxs)("div", {
                                        style: {
                                            width: "100%",
                                            marginBottom: 10
                                        },
                                        children: [(0, r.jsx)("button", {
                                            onClick: () => {
                                                let e = en.current;
                                                e && (eh.current && "suspended" === eh.current.state && eh.current.resume(), e.play().then(() => ey(!1)).catch(e => console.warn("[TapResume] still blocked:", e)))
                                            },
                                            style: {
                                                width: "100%",
                                                padding: "14px",
                                                borderRadius: 12,
                                                background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                                                border: "none",
                                                color: "var(--text-primary)",
                                                fontWeight: 800,
                                                fontSize: 15,
                                                cursor: "pointer",
                                                letterSpacing: .5
                                            },
                                            children: "▶ Tap to Resume Audio Description"
                                        }), (0, r.jsx)("p", {
                                            style: {
                                                textAlign: "center",
                                                fontSize: 11,
                                                color: "#94a3b8",
                                                marginTop: 6
                                            },
                                            children: "AD paused after phone call — tap to continue"
                                        })]
                                    }), (0, r.jsx)("div", {
                                        style: {
                                            display: "flex",
                                            justifyContent: "center",
                                            marginBottom: 12
                                        },
                                        children: (0, r.jsxs)("button", {
                                            onClick: () => {
                                                eC(), setTimeout(eS, 300)
                                            },
                                            style: {
                                                width: 64,
                                                height: 64,
                                                borderRadius: "50%",
                                                background: "linear-gradient(135deg, #22d3ee, #2dd4bf)",
                                                border: "none",
                                                color: "#07091a",
                                                cursor: "pointer",
                                                fontSize: 11,
                                                fontWeight: 800,
                                                display: "flex",
                                                flexDirection: "column",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                gap: 2
                                            },
                                            children: [(0, r.jsx)("span", {
                                                style: {
                                                    fontSize: 20
                                                },
                                                children: "↺"
                                            }), (0, r.jsx)("span", {
                                                style: {
                                                    fontSize: 9,
                                                    fontWeight: 700
                                                },
                                                children: "Resync"
                                            })]
                                        })
                                    }), ("cc" === u || "both" === u) && (0, r.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            gap: 10,
                                            marginBottom: 10
                                        },
                                        children: [(0, r.jsx)("button", {
                                            onClick: () => J(e => Math.max(-5, e - .5)),
                                            style: {
                                                width: 32,
                                                height: 32,
                                                borderRadius: "50%",
                                                background: "rgba(255,255,255,0.08)",
                                                border: "1px solid rgba(255,255,255,0.12)",
                                                color: "var(--text-primary)",
                                                fontSize: 16,
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            },
                                            children: "−"
                                        }), (0, r.jsxs)("div", {
                                            style: {
                                                textAlign: "center",
                                                minWidth: 90
                                            },
                                            children: [(0, r.jsxs)("div", {
                                                style: {
                                                    color: "#22d3ee",
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    letterSpacing: 1
                                                },
                                                children: ["CC ", Z > 0 ? "+".concat(Z.toFixed(1), "s") : Z < 0 ? "".concat(Z.toFixed(1), "s") : "0.0s"]
                                            }), 0 !== Z && (0, r.jsx)("button", {
                                                onClick: () => J(0),
                                                style: {
                                                    background: "none",
                                                    border: "none",
                                                    color: "#555",
                                                    fontSize: 9,
                                                    cursor: "pointer",
                                                    letterSpacing: .5
                                                },
                                                children: "RESET"
                                            })]
                                        }), (0, r.jsx)("button", {
                                            onClick: () => J(e => Math.min(5, e + .5)),
                                            style: {
                                                width: 32,
                                                height: 32,
                                                borderRadius: "50%",
                                                background: "rgba(255,255,255,0.08)",
                                                border: "1px solid rgba(255,255,255,0.12)",
                                                color: "var(--text-primary)",
                                                fontSize: 16,
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            },
                                            children: "+"
                                        })]
                                    }), (0, r.jsx)("div", {
                                        style: {
                                            textAlign: "center"
                                        },
                                        children: (0, r.jsx)("span", {
                                            style: {
                                                fontSize: 10,
                                                color: "#444",
                                                letterSpacing: 2
                                            },
                                            children: "both" === u ? "".concat(g, " AD \xb7 ").concat(g, " CC") : "ad" === u ? "".concat(g, " AD") : "".concat(g, " CC")
                                        })
                                    })]
                                })]
                            })]
                        }), "error" === b && (0, r.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                width: "100%",
                                maxWidth: 380
                            },
                            children: [(0, r.jsx)("div", {
                                style: {
                                    width: 90,
                                    height: 90,
                                    borderRadius: "50%",
                                    background: "rgba(245,158,11,0.12)",
                                    border: "2px solid #f59e0b",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 20px",
                                    fontSize: 36
                                },
                                children: "⚠"
                            }), (0, r.jsx)("h2", {
                                style: {
                                    fontWeight: 800,
                                    color: "#f59e0b",
                                    fontSize: 18,
                                    marginBottom: 8
                                },
                                children: "Could Not Sync"
                            }), (0, r.jsx)("p", {
                                style: {
                                    color: "var(--text-muted)",
                                    fontSize: 13,
                                    lineHeight: 1.6,
                                    marginBottom: 16
                                },
                                children: C || "Please keep your device near the speaker and try again."
                            }), !H && (0, r.jsx)("div", {
                                style: {
                                    background: "rgba(34,211,238,0.08)",
                                    border: "1px solid rgba(34,211,238,0.2)",
                                    borderRadius: 10,
                                    padding: "10px 14px",
                                    marginBottom: 20
                                },
                                children: (0, r.jsxs)("p", {
                                    style: {
                                        color: "var(--cyan-400)",
                                        fontSize: 12
                                    },
                                    children: ["\uD83D\uDCA1 Try enabling ", (0, r.jsx)("strong", {
                                        children: "Boost Mic Sensitivity"
                                    }), " below for better results"]
                                })
                            }), (0, r.jsx)("button", {
                                className: "sync-btn",
                                onClick: () => {
                                    q.current = 0, eS(!1)
                                },
                                style: {
                                    marginBottom: 12
                                },
                                children: "\uD83C\uDFA4 Try Again"
                            }), (0, r.jsxs)("button", {
                                onClick: () => O(e => !e),
                                style: {
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    background: H ? "rgba(34,211,238,0.12)" : "rgba(255,255,255,0.05)",
                                    border: "1px solid ".concat(H ? "var(--cyan-400)" : "rgba(255,255,255,0.12)"),
                                    borderRadius: 24,
                                    padding: "8px 16px",
                                    cursor: "pointer",
                                    color: H ? "var(--cyan-400)" : "var(--text-muted)",
                                    fontSize: 12,
                                    fontWeight: 600,
                                    letterSpacing: .5,
                                    marginBottom: 16
                                },
                                children: [(0, r.jsx)("span", {
                                    children: "⚡"
                                }), " Boost Mic", (0, r.jsx)("span", {
                                    style: {
                                        background: H ? "var(--cyan-400)" : "rgba(255,255,255,0.15)",
                                        color: H ? "#07091a" : "var(--text-muted)",
                                        borderRadius: 10,
                                        padding: "2px 7px",
                                        fontSize: 10,
                                        fontWeight: 700
                                    },
                                    children: H ? "ON" : "OFF"
                                })]
                            }), (0, r.jsx)("br", {}), (0, r.jsx)("button", {
                                className: "sync-btn",
                                onClick: ew,
                                style: {
                                    background: "transparent",
                                    borderColor: "var(--border-subtle)",
                                    color: "var(--text-muted)"
                                },
                                children: "Go Back"
                            })]
                        })]
                    })]
                })
            }
        }
    },
    function(e) {
        e.O(0, [888, 774, 179], function() {
            return e(e.s = 7183)
        }), _N_E = e.O()
    }
]);
