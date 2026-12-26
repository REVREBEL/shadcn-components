import { s as __toESM, t as __commonJSMin } from "../../_runtime.mjs";
// node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	};
	var assign = Object.assign;
	var emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	};
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var thenable = (0, payload._result)();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.1";
}));
// node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
// node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_jsx_runtime_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	function jsxProd(type, config, maybeKey) {
		var key = null;
		void 0 !== maybeKey && (key = "" + maybeKey);
		void 0 !== config.key && (key = "" + config.key);
		if ("key" in config) {
			maybeKey = {};
			for (var propName in config) "key" !== propName && (maybeKey[propName] = config[propName]);
		} else maybeKey = config;
		config = maybeKey.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== config ? config : null,
			props: maybeKey
		};
	}
	exports.Fragment = Symbol.for("react.fragment");
	exports.jsx = jsxProd;
	exports.jsxs = jsxProd;
}));
// node_modules/react/jsx-runtime.js
var require_jsx_runtime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_jsx_runtime_production();
}));
// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
/**
* @license React
* use-sync-external-store-shim.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_use_sync_external_store_shim_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	var useState = React.useState;
	var useEffect = React.useEffect;
	var useLayoutEffect = React.useLayoutEffect;
	var useDebugValue = React.useDebugValue;
	function useSyncExternalStore$2(subscribe, getSnapshot) {
		var value = getSnapshot(), _useState = useState({ inst: {
			value,
			getSnapshot
		} }), inst = _useState[0].inst, forceUpdate = _useState[1];
		useLayoutEffect(function() {
			inst.value = value;
			inst.getSnapshot = getSnapshot;
			checkIfSnapshotChanged(inst) && forceUpdate({ inst });
		}, [
			subscribe,
			value,
			getSnapshot
		]);
		useEffect(function() {
			checkIfSnapshotChanged(inst) && forceUpdate({ inst });
			return subscribe(function() {
				checkIfSnapshotChanged(inst) && forceUpdate({ inst });
			});
		}, [subscribe]);
		useDebugValue(value);
		return value;
	}
	function checkIfSnapshotChanged(inst) {
		var latestGetSnapshot = inst.getSnapshot;
		inst = inst.value;
		try {
			var nextValue = latestGetSnapshot();
			return !objectIs(inst, nextValue);
		} catch (error) {
			return !0;
		}
	}
	function useSyncExternalStore$1(subscribe, getSnapshot) {
		return getSnapshot();
	}
	var shim = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
	exports.useSyncExternalStore = void 0 !== React.useSyncExternalStore ? React.useSyncExternalStore : shim;
}));
// node_modules/use-sync-external-store/shim/index.js
var require_shim = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_use_sync_external_store_shim_production();
}));
// node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js
/**
* @license React
* use-sync-external-store-shim/with-selector.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_with_selector_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	var shim = require_shim();
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	var useSyncExternalStore = shim.useSyncExternalStore;
	var useRef = React.useRef;
	var useEffect = React.useEffect;
	var useMemo = React.useMemo;
	var useDebugValue = React.useDebugValue;
	exports.useSyncExternalStoreWithSelector = function(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {
		var instRef = useRef(null);
		if (null === instRef.current) {
			var inst = {
				hasValue: !1,
				value: null
			};
			instRef.current = inst;
		} else inst = instRef.current;
		instRef = useMemo(function() {
			function memoizedSelector(nextSnapshot) {
				if (!hasMemo) {
					hasMemo = !0;
					memoizedSnapshot = nextSnapshot;
					nextSnapshot = selector(nextSnapshot);
					if (void 0 !== isEqual && inst.hasValue) {
						var currentSelection = inst.value;
						if (isEqual(currentSelection, nextSnapshot)) return memoizedSelection = currentSelection;
					}
					return memoizedSelection = nextSnapshot;
				}
				currentSelection = memoizedSelection;
				if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
				var nextSelection = selector(nextSnapshot);
				if (void 0 !== isEqual && isEqual(currentSelection, nextSelection)) return memoizedSnapshot = nextSnapshot, currentSelection;
				memoizedSnapshot = nextSnapshot;
				return memoizedSelection = nextSelection;
			}
			var hasMemo = !1, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
			return [function() {
				return memoizedSelector(getSnapshot());
			}, null === maybeGetServerSnapshot ? void 0 : function() {
				return memoizedSelector(maybeGetServerSnapshot());
			}];
		}, [
			getSnapshot,
			getServerSnapshot,
			selector,
			isEqual
		]);
		var value = useSyncExternalStore(subscribe, instRef[0], instRef[1]);
		useEffect(function() {
			inst.hasValue = !0;
			inst.value = value;
		}, [value]);
		useDebugValue(value);
		return value;
	};
}));
// node_modules/use-sync-external-store/shim/with-selector.js
var require_with_selector = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_with_selector_production();
}));
// node_modules/react-dom/cjs/react-dom.production.js
/**
* @license React
* react-dom.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function noop() {}
	var Internals = {
		d: {
			f: noop,
			r: function() {
				throw Error(formatProdErrorMessage(522));
			},
			D: noop,
			C: noop,
			L: noop,
			m: noop,
			X: noop,
			S: noop,
			M: noop
		},
		p: 0,
		findDOMNode: null
	};
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable");
	var REACT_OPTIMISTIC_KEY = Symbol.for("react.optimistic_key");
	function createPortal$1(children, containerInfo, implementation) {
		var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
		return {
			$$typeof: REACT_PORTAL_TYPE,
			key: null == key ? null : key === REACT_OPTIMISTIC_KEY ? REACT_OPTIMISTIC_KEY : "" + key,
			children,
			containerInfo,
			implementation
		};
	}
	var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function getCrossOriginStringAs(as, input) {
		if ("font" === as) return "";
		if ("string" === typeof input) return "use-credentials" === input ? input : "";
	}
	exports.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
	exports.browser = function(reason) {
		return {
			$$typeof: REACT_RECOVERABLE_TYPE,
			_reason: reason
		};
	};
	exports.createPortal = function(children, container) {
		var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
		if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType) throw Error(formatProdErrorMessage(299));
		return createPortal$1(children, container, null, key);
	};
	exports.flushSync = function(fn) {
		var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
		try {
			if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
		} finally {
			ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
		}
	};
	exports.preconnect = function(href, options) {
		"string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
	};
	exports.prefetchDNS = function(href) {
		"string" === typeof href && Internals.d.D(href);
	};
	exports.preinit = function(href, options) {
		if ("string" === typeof href && options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
			"style" === as ? Internals.d.S(href, "string" === typeof options.precedence ? options.precedence : void 0, {
				crossOrigin,
				integrity,
				fetchPriority
			}) : "script" === as && Internals.d.X(href, {
				crossOrigin,
				integrity,
				fetchPriority,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0
			});
		}
	};
	exports.preinitModule = function(href, options) {
		if ("string" === typeof href) if ("object" === typeof options && null !== options) {
			if (null == options.as || "script" === options.as) {
				var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
				Internals.d.M(href, {
					crossOrigin,
					integrity: "string" === typeof options.integrity ? options.integrity : void 0,
					nonce: "string" === typeof options.nonce ? options.nonce : void 0,
					fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
				});
			}
		} else options ?? Internals.d.M(href);
	};
	exports.preload = function(href, options) {
		if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
			Internals.d.L(href, as, {
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				type: "string" === typeof options.type ? options.type : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
				referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
				imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
				imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
				media: "string" === typeof options.media ? options.media : void 0
			});
		}
	};
	exports.preloadModule = function(href, options) {
		if ("string" === typeof href) if (options) {
			var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
			Internals.d.m(href, {
				as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
			});
		} else Internals.d.m(href);
	};
	exports.requestFormReset = function(form) {
		Internals.d.r(form);
	};
	exports.unstable_batchedUpdates = function(fn, a) {
		return fn(a);
	};
	exports.useFormState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useFormState(action, initialState, permalink);
	};
	exports.useFormStatus = function() {
		return ReactSharedInternals.H.useHostTransitionStatus();
	};
	exports.version = "19.3.1";
}));
// node_modules/react-dom/index.js
var require_react_dom = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_production();
}));
// node_modules/@base-ui/utils/mergeObjects.mjs
function mergeObjects(a, b) {
	if (a && !b) return a;
	if (!a && b) return b;
	if (a || b) return {
		...a,
		...b
	};
}
// node_modules/@base-ui/react/merge-props/mergeProps.mjs
var EMPTY_PROPS = {};
/**
* Merges multiple sets of React props. It follows the Object.assign pattern where the rightmost object's fields overwrite
* the conflicting ones from others. This doesn't apply to event handlers, `className` and `style` props.
*
* Event handlers are merged and called in right-to-left order (rightmost handler executes first, leftmost last).
* For React synthetic events, the rightmost handler can prevent prior (left-positioned) handlers from executing
* by calling `event.preventBaseUIHandler()`. For non-synthetic events (custom events with primitive/object values),
* all handlers always execute without prevention capability.
*
* The `className` prop is merged by concatenating classes in right-to-left order (rightmost class appears first in the string).
* The `style` prop is merged with rightmost styles overwriting the prior ones.
*
* Props can either be provided as objects or as functions that take the previous props as an argument.
* The function will receive the merged props up to that point (going from left to right):
* so in the case of `(obj1, obj2, fn, obj3)`, `fn` will receive the merged props of `obj1` and `obj2`.
* The function is responsible for chaining event handlers if needed (that is, we don't run the merge logic).
*
* Event handlers returned by the functions are not automatically prevented when `preventBaseUIHandler` is called.
* They must check `event.baseUIHandlerPrevented` themselves and bail out if it's true.
*
* @important **`ref` is not merged.**
* @param a Props object to merge.
* @param b Props object to merge. The function will overwrite conflicting props from `a`.
* @param c Props object to merge. The function will overwrite conflicting props from previous parameters.
* @param d Props object to merge. The function will overwrite conflicting props from previous parameters.
* @param e Props object to merge. The function will overwrite conflicting props from previous parameters.
* @returns The merged props.
* @public
*/
function mergeProps(a, b, c, d, e) {
	if (!c && !d && !e && !a) return createInitialMergedProps(b);
	let merged = createInitialMergedProps(a);
	if (b) merged = mergeInto(merged, b);
	if (c) merged = mergeInto(merged, c);
	if (d) merged = mergeInto(merged, d);
	if (e) merged = mergeInto(merged, e);
	return merged;
}
/**
* Merges an arbitrary number of React props using the same logic as {@link mergeProps}.
* This function accepts an array of props instead of individual arguments.
*
* This has slightly lower performance than {@link mergeProps} due to accepting an array
* instead of a fixed number of arguments. Prefer {@link mergeProps} when merging 5 or
* fewer prop sets for better performance.
*
* @param props Array of props to merge.
* @returns The merged props.
* @see mergeProps
* @public
*/
function mergePropsN(props) {
	if (props.length === 0) return EMPTY_PROPS;
	if (props.length === 1) return createInitialMergedProps(props[0]);
	let merged = createInitialMergedProps(props[0]);
	for (let i = 1; i < props.length; i += 1) merged = mergeInto(merged, props[i]);
	return merged;
}
function createInitialMergedProps(inputProps) {
	if (isPropsGetter(inputProps)) return { ...inputProps(EMPTY_PROPS) };
	const copiedProps = { ...inputProps };
	for (const propName in copiedProps) {
		const propValue = copiedProps[propName];
		if (isEventHandler(propName, propValue)) copiedProps[propName] = wrapEventHandler(propValue);
	}
	return copiedProps;
}
function mergeInto(merged, inputProps) {
	if (isPropsGetter(inputProps)) return inputProps(merged);
	return mutablyMergeInto(merged, inputProps);
}
/**
* Merges two sets of props. In case of conflicts, the external props take precedence.
*/
function mutablyMergeInto(mergedProps, externalProps) {
	if (!externalProps) return mergedProps;
	for (const propName in externalProps) {
		const externalPropValue = externalProps[propName];
		switch (propName) {
			case "style":
				mergedProps[propName] = mergeObjects(mergedProps.style, externalPropValue);
				break;
			case "className":
				mergedProps[propName] = mergeClassNames(mergedProps.className, externalPropValue);
				break;
			default: if (isEventHandler(propName, externalPropValue)) mergedProps[propName] = wrapEventHandler(externalPropValue, mergedProps[propName]);
			else mergedProps[propName] = externalPropValue;
		}
	}
	return mergedProps;
}
function isEventHandler(key, value) {
	if (!key.startsWith("on")) return false;
	const code = key.charCodeAt(2);
	return code >= 65 && code <= 90 && (typeof value === "function" || typeof value === "undefined");
}
function isPropsGetter(inputProps) {
	return typeof inputProps === "function";
}
function wrapEventHandler(handler, previousHandler) {
	if (!handler) return previousHandler;
	return (...args) => {
		const event = args[0];
		const baseUIEvent = isSyntheticEvent(event) ? makeEventPreventable(event) : null;
		const result = handler(...args);
		if (previousHandler && !baseUIEvent?.baseUIHandlerPrevented) previousHandler(...args);
		return result;
	};
}
function makeEventPreventable(event) {
	event.preventBaseUIHandler = () => {
		event.baseUIHandlerPrevented = true;
	};
	return event;
}
function mergeClassNames(ourClassName, theirClassName) {
	if (theirClassName) {
		if (ourClassName) return theirClassName + " " + ourClassName;
		return theirClassName;
	}
	return ourClassName;
}
function isSyntheticEvent(event) {
	return event != null && typeof event === "object" && "nativeEvent" in event;
}
// node_modules/@base-ui/utils/useRefWithInit.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var UNINITIALIZED = {};
/**
* A React.useRef() that is initialized with a function. Note that it accepts an optional
* initialization argument, so the initialization function doesn't need to be an inline closure.
*
* @usage
*   const ref = useRefWithInit(sortColumns, columns)
*/
function useRefWithInit(init, initArg) {
	const ref = import_react.useRef(UNINITIALIZED);
	if (ref.current === UNINITIALIZED) ref.current = init(initArg);
	return ref;
}
// node_modules/@base-ui/utils/useMergedRefs.mjs
/**
* Merges refs into a single memoized callback ref or `null`.
* This makes sure multiple refs are updated together and have the same value.
*
* This function accepts up to four refs. If you need to merge more, or have an unspecified number of refs to merge,
* use `useMergedRefsN` instead.
*/
function useMergedRefs(a, b, c, d) {
	const forkRef = useRefWithInit(createForkRef).current;
	if (didChange(forkRef, a, b, c, d)) update(forkRef, [
		a,
		b,
		c,
		d
	]);
	return forkRef.callback;
}
/**
* Merges an array of refs into a single memoized callback ref or `null`.
*
* If you need to merge a fixed number (up to four) of refs, use `useMergedRefs` instead for better performance.
*/
function useMergedRefsN(refs) {
	const forkRef = useRefWithInit(createForkRef).current;
	if (didChangeN(forkRef, refs)) update(forkRef, refs);
	return forkRef.callback;
}
function createForkRef() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function didChange(forkRef, a, b, c, d) {
	return forkRef.refs[0] !== a || forkRef.refs[1] !== b || forkRef.refs[2] !== c || forkRef.refs[3] !== d;
}
function didChangeN(forkRef, newRefs) {
	return forkRef.refs.length !== newRefs.length || forkRef.refs.some((ref, index) => ref !== newRefs[index]);
}
function update(forkRef, refs) {
	forkRef.refs = refs;
	if (refs.every((ref) => ref == null)) {
		forkRef.callback = null;
		return;
	}
	forkRef.callback = (instance) => {
		if (forkRef.cleanup) {
			forkRef.cleanup();
			forkRef.cleanup = null;
		}
		if (instance != null) {
			const cleanupCallbacks = Array(refs.length).fill(null);
			for (let i = 0; i < refs.length; i += 1) {
				const ref = refs[i];
				if (typeof ref === "function") {
					const refCleanup = ref(instance);
					if (typeof refCleanup === "function") cleanupCallbacks[i] = refCleanup;
				} else if (ref != null && typeof ref === "object") ref.current = instance;
			}
			forkRef.cleanup = () => {
				for (let i = 0; i < refs.length; i += 1) {
					const ref = refs[i];
					if (typeof ref === "function") {
						const cleanupCallback = cleanupCallbacks[i];
						if (typeof cleanupCallback === "function") cleanupCallback();
						else ref(null);
					} else if (ref != null && typeof ref === "object") ref.current = null;
				}
			};
		}
	};
}
// node_modules/@base-ui/utils/reactVersion.mjs
var majorVersion = parseInt("19.3.1", 10);
function isReactVersionAtLeast(reactVersionToCheck) {
	return majorVersion >= reactVersionToCheck;
}
// node_modules/@base-ui/utils/getReactElementRef.mjs
/**
* Extracts the `ref` from a React element, handling different React versions.
*/
function getReactElementRef(element) {
	if (!/*#__PURE__*/ import_react.isValidElement(element)) return null;
	const reactElement = element;
	const propsWithRef = reactElement.props;
	return (isReactVersionAtLeast(19) ? propsWithRef?.ref : reactElement.ref) ?? null;
}
// node_modules/@base-ui/utils/empty.mjs
function NOOP() {}
var EMPTY_ARRAY = Object.freeze([]);
var EMPTY_OBJECT = Object.freeze({});
// node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function getStateAttributesProps(state, customMapping) {
	const props = {};
	for (const key in state) {
		const value = state[key];
		if (customMapping?.hasOwnProperty(key)) {
			const customProps = customMapping[key](value);
			if (customProps != null) Object.assign(props, customProps);
			continue;
		}
		if (value) props[`data-${key.toLowerCase()}`] = value === true ? "" : value.toString();
	}
	return props;
}
// node_modules/@base-ui/react/utils/resolveClassName.mjs
/**
* If the provided className is a string, it will be returned as is.
* Otherwise, the function will call the className function with the state as the first argument.
*
* @param className
* @param state
*/
function resolveClassName(className, state) {
	return typeof className === "function" ? className(state) : className;
}
// node_modules/@base-ui/react/utils/resolveStyle.mjs
/**
* If the provided style is an object, it will be returned as is.
* Otherwise, the function will call the style function with the state as the first argument.
*
* @param style
* @param state
*/
function resolveStyle(style, state) {
	return typeof style === "function" ? style(state) : style;
}
// node_modules/@base-ui/react/internals/useRenderElement.mjs
/**
* Renders a Base UI element.
*
* @param element The default HTML element to render. Can be overridden by the `render` prop.
* @param componentProps An object containing the `render` and `className` props to be used for element customization. Other props are ignored.
* @param params Additional parameters for rendering the element.
*/
function useRenderElement(element, componentProps, params = {}) {
	const { ref, props } = params;
	const state = params.state ?? EMPTY_OBJECT;
	const canUseRefs = typeof document !== "undefined";
	if (params.enabled === false) {
		if (canUseRefs) useMergedRefs(null, null);
		return null;
	}
	const renderProp = unwrapLazyRenderProp(componentProps.render);
	const className = resolveClassName(componentProps.className, state);
	const style = resolveStyle(componentProps.style, state);
	const stateProps = getStateAttributesProps(state, params.stateAttributesMapping);
	const outProps = props ? {
		...stateProps,
		...resolveRenderFunctionProps(props)
	} : stateProps;
	if (canUseRefs) outProps.ref = Array.isArray(ref) ? useMergedRefsN([
		outProps.ref,
		getReactElementRef(renderProp),
		...ref
	]) : useMergedRefs(outProps.ref, getReactElementRef(renderProp), ref);
	if (className !== void 0) outProps.className = mergeClassNames(outProps.className, className);
	if (style !== void 0) outProps.style = mergeObjects(outProps.style, style);
	return evaluateRenderProp(element, renderProp, outProps, state);
}
function resolveRenderFunctionProps(props) {
	if (Array.isArray(props)) return mergePropsN(props);
	return mergeProps(void 0, props);
}
var REACT_LAZY_TYPE = Symbol.for("react.lazy");
function unwrapLazyRenderProp(render) {
	if (render?.$$typeof !== REACT_LAZY_TYPE) return render;
	let unwrapped;
	import_react.Children.forEach(render, (child) => {
		unwrapped ??= child;
	});
	return /*#__PURE__*/ import_react.isValidElement(unwrapped) ? unwrapped : render;
}
function evaluateRenderProp(element, render, props, state) {
	if (render) {
		if (typeof render === "function") return render(props, state);
		const mergedProps = mergeProps(props, render.props);
		mergedProps.ref = props.ref;
		return /*#__PURE__*/ import_react.cloneElement(render, mergedProps);
	}
	return renderTag(element, props);
}
function renderTag(Tag, props) {
	if (Tag === "button") return /*#__PURE__*/ (0, import_react.createElement)("button", {
		type: "button",
		...props,
		key: props.key
	});
	if (Tag === "img") return /*#__PURE__*/ (0, import_react.createElement)("img", {
		alt: "",
		...props,
		key: props.key
	});
	return /*#__PURE__*/ import_react.createElement(Tag, props);
}
// node_modules/@base-ui/react/use-render/useRender.mjs
/**
* Renders a Base UI element.
*
* @public
*/
function useRender(params) {
	return useRenderElement(params.defaultTagName ?? "div", params, params);
}
// node_modules/@base-ui/utils/useControlled.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_shim = require_shim();
var import_with_selector = require_with_selector();
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
function useControlled({ controlled, default: defaultProp, name, state = "value" }) {
	const { current: isControlled } = import_react.useRef(controlled !== void 0);
	const [valueState, setValue] = import_react.useState(() => defaultProp);
	return [isControlled && controlled !== void 0 ? controlled : valueState, import_react.useCallback((newValue) => {
		if (!isControlled) setValue(newValue);
	}, [])];
}
// node_modules/@base-ui/utils/safeReact.mjs
/**
* A clone of the React namespace for reading APIs that may be missing in older
* supported React versions. Bundlers can rewrite direct `React.someNewApi`
* reads into named imports, which breaks React 17. Reading from this cloned
* object keeps those lookups optional.
*
* @see https://github.com/mui/material-ui/issues/41190#issuecomment-2040873379
*/
var SafeReact = { ...import_react };
// node_modules/@base-ui/utils/useStableCallback.mjs
var useInsertionEffect = SafeReact.useInsertionEffect;
var useSafeInsertionEffect = useInsertionEffect && useInsertionEffect !== SafeReact.useLayoutEffect ? useInsertionEffect : (fn) => fn();
/**
* Stabilizes the function passed so it's always the same between renders.
*
* The function becomes non-reactive to any values it captures.
* It can safely be passed as a dependency of `React.useMemo` and `React.useEffect` without re-triggering them if its captured values change.
*
* The function must only be called inside effects and event handlers, never during render (which throws an error).
*
* This hook is a more permissive version of React 19.2's `React.useEffectEvent` in that it can be passed through contexts and called in event handler props, not just effects.
*/
function useStableCallback(callback) {
	const stable = useRefWithInit(createStableCallback).current;
	stable.next = callback;
	useSafeInsertionEffect(stable.effect);
	return stable.trampoline;
}
function createStableCallback() {
	const stable = {
		next: void 0,
		callback: assertNotCalled,
		trampoline: (...args) => stable.callback?.(...args),
		effect: () => {
			stable.callback = stable.next;
		}
	};
	return stable;
}
function assertNotCalled() {}
// node_modules/@base-ui/utils/useForcedRerendering.mjs
/**
* Returns a function that forces a rerender.
*/
function useForcedRerendering() {
	return import_react.useReducer(increment, 0)[1];
}
function increment(count) {
	return count + 1;
}
// node_modules/@base-ui/utils/useIsoLayoutEffect.mjs
var noop = () => {};
var useIsoLayoutEffect = typeof document !== "undefined" ? import_react.useLayoutEffect : noop;
// node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var CompositeListContext = /*#__PURE__*/ import_react.createContext({
	register: NOOP,
	unregister: NOOP,
	subscribeMapChange: () => NOOP,
	guessIndex: () => -1
});
function useCompositeListContext() {
	return import_react.useContext(CompositeListContext);
}
// node_modules/@base-ui/react/internals/composite/list/CompositeListModel.mjs
/** The items of one composite list, kept ordered by index in `elementsRef` and `labelsRef`. */
var CompositeListModel = class {
	/** Starts dirty so the mount commit flushes the registrations collected while mounting. */
	dirty = true;
	#contextValue = null;
	#registrations = null;
	/** Allocated by the first subscription. */
	#listeners = null;
	/** The last flushed snapshot, or `null` before the first flush. */
	#items = null;
	/** The render-order index reserved for the next item that guesses. */
	#nextIndex = 0;
	#observer = null;
	/** The automatically indexed nodes, in order, that `#observer` watches for reorders. */
	#observedNodes = EMPTY_ARRAY;
	constructor(params) {
		this.elementsRef = params.elementsRef;
		this.labelsRef = params.labelsRef;
		this.onMapChange = params.onMapChange;
		this.requestFlush = params.requestFlush;
	}
	/** The value items register through. Created on first access, as many lists never hold one. */
	get context() {
		this.#contextValue ??= {
			register: (node, registration) => {
				this.#registrations ??= /* @__PURE__ */ new Map();
				const shadowed = this.#registrations.get(node);
				this.#registrations.set(node, shadowed && shadowed.setIndex !== registration.setIndex ? shareIndex(shadowed, registration) : registration);
				this.#markDirty();
			},
			unregister: (node) => {
				if (this.#registrations?.delete(node)) this.#markDirty();
			},
			subscribeMapChange: (fn) => {
				this.#listeners ??= /* @__PURE__ */ new Set();
				const listeners = this.#listeners;
				listeners.add(fn);
				return () => {
					listeners.delete(fn);
				};
			},
			guessIndex: () => {
				const index = this.#nextIndex;
				this.#nextIndex += 1;
				return index;
			}
		};
		return this.#contextValue;
	}
	/** Moves the items to new refs on the next flush, emptying the previous ones. */
	setRefs(elementsRef, labelsRef) {
		if (this.elementsRef === elementsRef && this.labelsRef === labelsRef) return;
		this.#clearRefs();
		this.elementsRef = elementsRef;
		this.labelsRef = labelsRef;
		elementsRef.current.length = 0;
		if (labelsRef) labelsRef.current.length = 0;
		this.dirty = true;
	}
	/** Resolves pending registrations. Call it from the owner's layout effect. */
	flush() {
		this.dirty = false;
		if (!this.#registrations?.size) {
			this.#flushEmpty();
			return;
		}
		const previousItems = this.#items;
		const [items, automaticNodes] = getCompositeListSnapshot(this.#registrations);
		this.#items = items;
		this.#syncRefs(items);
		if (!isSameNodeOrder(this.#observedNodes, automaticNodes)) this.#observe(automaticNodes);
		if (previousItems && publishesSameMap(previousItems, items)) return;
		items.forEach((item) => {
			if (receivesIndex(item.registration)) item.registration.setIndex(item.index);
		});
		this.#publish(items);
	}
	/**
	* Disconnects the observer and empties the refs. The registrations are kept and the list marked
	* dirty: React 18 Strict Mode replays effects without replaying callback refs, so a replayed
	* mount rebuilds the refs and observation from them. The snapshot is dropped so the replayed
	* flush publishes the map again to owners that emptied what they derived from it.
	*/
	dispose() {
		this.#disconnectObserver();
		this.#clearRefs();
		this.#items = null;
		this.dirty = true;
	}
	#flushEmpty() {
		this.#nextIndex = 0;
		if (this.#items?.length === 0) return;
		this.#items = EMPTY_ARRAY;
		this.#disconnectObserver();
		this.elementsRef.current.length = 0;
		if (this.labelsRef) this.labelsRef.current.length = 0;
		this.#publish(EMPTY_ARRAY);
	}
	#publish(items) {
		if (!this.#listeners?.size && !this.onMapChange) return;
		const map = createMetadataMap(items);
		this.#listeners?.forEach((listener) => listener(map));
		this.onMapChange?.(map);
	}
	#markDirty() {
		if (this.dirty) return;
		this.dirty = true;
		this.requestFlush();
	}
	#syncRefs(items) {
		const elements = this.elementsRef.current;
		const labels = this.labelsRef?.current;
		elements.length = 0;
		if (labels) labels.length = 0;
		items.forEach((item) => {
			elements[item.index] = item.element;
			if (labels) labels[item.index] = getLabel(item);
		});
		this.#nextIndex = elements.length;
	}
	#clearRefs() {
		this.elementsRef.current = [];
		if (this.labelsRef) this.labelsRef.current = [];
	}
	#observe(sortedNodes) {
		this.#disconnectObserver();
		this.#observedNodes = sortedNodes;
		if (typeof MutationObserver !== "function" || sortedNodes.length < 2) return;
		const observer = new MutationObserver((entries) => {
			if (hasMovedNode(entries) && !isInDocumentOrder(sortedNodes)) {
				this.#disconnectObserver();
				this.#markDirty();
			}
		});
		this.#observer = observer;
		const roots = /* @__PURE__ */ new Set();
		for (let i = 1; i < sortedNodes.length; i += 1) {
			const root = getCommonAncestor(sortedNodes[i - 1], sortedNodes[i]);
			if (root) roots.add(root);
		}
		roots.forEach((root) => observer.observe(root, { childList: true }));
	}
	#disconnectObserver() {
		this.#observer?.disconnect();
		this.#observer = null;
		this.#observedNodes = EMPTY_ARRAY;
	}
};
var sharedRegistrations = /* @__PURE__ */ new WeakSet();
function shareIndex(shadowed, registration) {
	const shared = {
		...registration,
		setIndex(index) {
			if (receivesIndex(shadowed)) shadowed.setIndex(index);
			if (registration.index === null) registration.setIndex(index);
		}
	};
	sharedRegistrations.add(shared);
	return shared;
}
function receivesIndex(registration) {
	return registration.index === null || sharedRegistrations.has(registration);
}
function getLabel(item) {
	const { label, textRef } = item.registration;
	if (label !== void 0) return label;
	return textRef?.current?.textContent ?? item.element.textContent;
}
function publishesSameMap(previousItems, items) {
	return previousItems.length === items.length && items.every((item, index) => {
		const previousItem = previousItems[index];
		return item.index === previousItem.index && item.element === previousItem.element && item.registration.index === previousItem.registration.index && item.registration.metadata === previousItem.registration.metadata;
	});
}
function createMetadataMap(items) {
	const map = /* @__PURE__ */ new Map();
	items.forEach((item) => {
		map.set(item.element, {
			...item.registration.metadata,
			index: item.index
		});
	});
	return map;
}
function getCompositeListSnapshot(registrations) {
	const items = [];
	const automaticItems = [];
	registrations.forEach((registration, node) => {
		if (!node.isConnected) return;
		const index = registration.index;
		const item = {
			index: index ?? -1,
			element: node,
			registration
		};
		if (index === null) automaticItems.push(item);
		else if (index >= 0) items.push(item);
	});
	automaticItems.sort((a, b) => sortByDocumentPosition(a.element, b.element));
	const automaticNodes = automaticItems.map((item) => item.element);
	if (items.length === 0) {
		automaticItems.forEach((item, index) => {
			item.index = index;
		});
		return [automaticItems, automaticNodes];
	}
	const reservedIndices = new Set(items.map((item) => item.index));
	let nextAutomaticIndex = 0;
	automaticItems.forEach((item) => {
		while (reservedIndices.has(nextAutomaticIndex)) nextAutomaticIndex += 1;
		item.index = nextAutomaticIndex;
		items.push(item);
		nextAutomaticIndex += 1;
	});
	items.sort((a, b) => a.index - b.index);
	return [items, automaticNodes];
}
function isSameNodeOrder(a, b) {
	return a.length === b.length && a.every((node, index) => node === b[index]);
}
function isInDocumentOrder(sortedNodes) {
	let previousConnectedNode = null;
	for (const node of sortedNodes) {
		if (!node.isConnected) continue;
		if (previousConnectedNode && sortByDocumentPosition(previousConnectedNode, node) > 0) return false;
		previousConnectedNode = node;
	}
	return true;
}
function getCommonAncestor(firstNode, lastNode) {
	let ancestor = firstNode.parentElement;
	while (ancestor && !ancestor.contains(lastNode)) ancestor = ancestor.parentElement;
	return ancestor;
}
function hasMovedNode(entries) {
	for (const entry of entries) for (let i = 0; i < entry.removedNodes.length; i += 1) if (entry.removedNodes[i].isConnected) return true;
	return false;
}
function sortByDocumentPosition(a, b) {
	if (a.nextElementSibling === b) return -1;
	if (b.nextElementSibling === a) return 1;
	return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
/**
* Tracks the items registered through the returned context and keeps `elementsRef` and
* `labelsRef` ordered by index. Render the value with `CompositeListContext.Provider`.
*/
function useCompositeList(params) {
	const { elementsRef, labelsRef, onMapChange } = params;
	const requestFlush = useForcedRerendering();
	const list = useRefWithInit(() => new CompositeListModel({
		elementsRef,
		labelsRef,
		requestFlush
	})).current;
	useIsoLayoutEffect(() => {
		list.onMapChange = onMapChange;
		list.setRefs(elementsRef, labelsRef);
		if (list.dirty) list.flush();
	});
	useIsoLayoutEffect(() => () => list.dispose(), [list]);
	return list.context;
}
/**
* Provides context for a list of items in a composite component.
*/
function CompositeList(props) {
	const context = useCompositeList(props);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CompositeListContext.Provider, {
		value: context,
		children: props.children
	});
}
// node_modules/@base-ui/utils/formatErrorMessage.mjs
/**
* Creates a formatErrorMessage function with a custom URL and prefix.
* @param baseUrl - The base URL for the error page (e.g., 'https://base-ui.com/production-error')
* @param prefix - The prefix for the error message (e.g., 'Base UI')
* @returns A function that formats error messages with the given URL and prefix
*/
function createFormatErrorMessage(baseUrl, prefix) {
	return function formatErrorMessage(code, ...args) {
		const url = new URL(baseUrl);
		url.searchParams.set("code", code.toString());
		args.forEach((arg) => url.searchParams.append("args[]", arg));
		return `${prefix} error #${code}; visit ${url} for the full message.`;
	};
}
/**
* WARNING: Don't import this directly. It's imported by the code generated by
* `@mui/internal-babel-plugin-minify-errors`. Make sure to always use string literals in `Error`
* constructors to ensure the plugin works as expected. Supported patterns include:
*   throw new Error('My message');
*   throw new Error(`My message: ${foo}`);
*   throw new Error(`My message: ${foo}` + 'another string');
*   ...
*/
var formatErrorMessage = createFormatErrorMessage("https://base-ui.com/production-error", "Base UI");
// node_modules/@base-ui/utils/useId.mjs
var globalId = 0;
function useGlobalId(idOverride, prefix = "base-ui") {
	const defaultId = import_react.useRef(void 0);
	const forceRerender = useForcedRerendering();
	const id = idOverride ?? defaultId.current;
	import_react.useEffect(() => {
		if (defaultId.current == null) {
			globalId += 1;
			defaultId.current = `${prefix}-${globalId}`;
			if (idOverride == null) forceRerender();
		}
	}, [
		idOverride,
		prefix,
		forceRerender
	]);
	return id;
}
var maybeReactUseId = SafeReact.useId;
/**
*
* @example <div id={useId()} />
* @param {string | undefined} idOverride overrides the generated id when provided
* @param {string | undefined} prefix prefixes the generated id when provided
* @returns {string | undefined}
*/
function useId(idOverride, prefix) {
	if (maybeReactUseId !== void 0) {
		const reactId = maybeReactUseId();
		return idOverride ?? (prefix ? `${prefix}-${reactId}` : reactId);
	}
	return useGlobalId(idOverride, prefix);
}
// node_modules/@base-ui/react/internals/useBaseUiId.mjs
/**
* Wraps `useId` and prefixes generated `id`s with `base-ui-`
* @param {string | undefined} idOverride overrides the generated id when provided
* @returns {string | undefined}
*/
function useBaseUiId(idOverride) {
	return useId(idOverride, "base-ui");
}
// node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
/**
* Maps a change `reason` string to the corresponding native event type.
*/
/**
* Details of custom change events emitted by Base UI components.
*/
/**
* Details of custom generic events emitted by Base UI components.
*/
/** Highlight navigation uses mouse events for hover and pointer events for leaving an item. */
/**
* Creates a Base UI event details object with the given reason and utilities
* for preventing Base UI's internal event handling.
*/
function createChangeEventDetails(reason, event, trigger, customProperties) {
	let canceled = false;
	let allowPropagation = false;
	const custom = customProperties ?? EMPTY_OBJECT;
	return {
		reason,
		event: event ?? new Event("base-ui"),
		cancel() {
			canceled = true;
		},
		allowPropagation() {
			allowPropagation = true;
		},
		get isCanceled() {
			return canceled;
		},
		get isPropagationAllowed() {
			return allowPropagation;
		},
		trigger,
		...custom
	};
}
function createGenericEventDetails(reason, event, customProperties) {
	const custom = customProperties ?? EMPTY_OBJECT;
	return {
		reason,
		event: event ?? new Event("base-ui"),
		...custom
	};
}
// node_modules/@base-ui/react/internals/reason-parts.mjs
var none = "none";
var triggerPress = "trigger-press";
var triggerHover = "trigger-hover";
var outsidePress = "outside-press";
var itemPress = "item-press";
var closePress = "close-press";
var clearPress = "clear-press";
var inputChange = "input-change";
var inputClear = "input-clear";
var inputPress = "input-press";
var focusOut = "focus-out";
var escapeKey = "escape-key";
var listNavigation = "list-navigation";
var keyboard = "keyboard";
var pointer = "pointer";
var cancelOpen = "cancel-open";
var siblingOpen = "sibling-open";
var imperativeAction = "imperative-action";
// node_modules/@base-ui/utils/useOnMount.mjs
/**
* A React.useEffect equivalent that runs once, when the component is mounted.
*/
function useOnMount(fn) {
	import_react.useEffect(fn, EMPTY_ARRAY);
}
// node_modules/@base-ui/utils/useAnimationFrame.mjs
/** Unlike `setTimeout`, rAF doesn't guarantee a positive integer return value, so we can't have
* a monomorphic `uint` type with `0` meaning empty.
* See warning note at:
* https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame#return_value */
var EMPTY$1 = null;
globalThis.requestAnimationFrame;
var Scheduler = class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = false;
	tick = (timestamp) => {
		this.isScheduled = false;
		const currentCallbacks = this.callbacks;
		const currentCallbacksCount = this.callbacksCount;
		this.callbacks = [];
		this.callbacksCount = 0;
		this.startId = this.nextId;
		if (currentCallbacksCount > 0) for (let i = 0; i < currentCallbacks.length; i += 1) currentCallbacks[i]?.(timestamp);
	};
	request(fn) {
		const id = this.nextId;
		this.nextId += 1;
		this.callbacks.push(fn);
		this.callbacksCount += 1;
		if (!this.isScheduled || false) {
			requestAnimationFrame(this.tick);
			this.isScheduled = true;
		}
		return id;
	}
	cancel(id) {
		const index = id - this.startId;
		if (index < 0 || index >= this.callbacks.length) return;
		if (this.callbacks[index] === null) return;
		this.callbacks[index] = null;
		this.callbacksCount -= 1;
	}
};
var scheduler = new Scheduler();
var AnimationFrame = class AnimationFrame {
	static create() {
		return new AnimationFrame();
	}
	static request(fn) {
		return scheduler.request(fn);
	}
	static cancel(id) {
		return scheduler.cancel(id);
	}
	currentId = EMPTY$1;
	/**
	* Executes `fn` after `delay`, clearing any previously scheduled call.
	*/
	request(fn) {
		this.cancel();
		this.currentId = scheduler.request(() => {
			this.currentId = EMPTY$1;
			fn();
		});
	}
	cancel = () => {
		if (this.currentId !== EMPTY$1) {
			scheduler.cancel(this.currentId);
			this.currentId = EMPTY$1;
		}
	};
	disposeEffect = () => {
		return this.cancel;
	};
};
/**
* A `requestAnimationFrame` with automatic cleanup and guard.
*/
function useAnimationFrame() {
	const timeout = useRefWithInit(AnimationFrame.create).current;
	useOnMount(timeout.disposeEffect);
	return timeout;
}
// node_modules/@base-ui/react/internals/useTransitionStatus.mjs
/**
* Provides a status string for CSS animations.
* @param open - a boolean that determines if the element is open.
* @param enableIdleState - a boolean that enables the `'idle'` state between `'starting'` and `'ending'`
* @param deferEndingState - a boolean that delays the `'ending'` state by a frame
* @param animateInitialOpen - a boolean that makes an element which mounts already open still go
*   through `'starting'`. Off by default so content that was open on the first render (a
*   `defaultOpen` popup on page load, SSR'd markup) doesn't animate in.
*/
function useTransitionStatus(open, enableIdleState = false, deferEndingState = false, animateInitialOpen) {
	const [transitionStatus, setTransitionStatus] = import_react.useState(open && enableIdleState ? "idle" : void 0);
	const [mounted, setMounted] = import_react.useState(open && !animateInitialOpen);
	if (open && !mounted) {
		setMounted(true);
		setTransitionStatus("starting");
	}
	if (!open && mounted && transitionStatus !== "ending" && !deferEndingState) setTransitionStatus("ending");
	if (!open && !mounted && transitionStatus === "ending") setTransitionStatus(void 0);
	useIsoLayoutEffect(() => {
		if (!open && mounted && transitionStatus !== "ending" && deferEndingState) {
			const frame = AnimationFrame.request(() => {
				setTransitionStatus("ending");
			});
			return () => {
				AnimationFrame.cancel(frame);
			};
		}
	}, [
		open,
		mounted,
		transitionStatus,
		deferEndingState
	]);
	useIsoLayoutEffect(() => {
		if (!open || enableIdleState || transitionStatus === void 0) return;
		const frame = AnimationFrame.request(() => {
			setTransitionStatus(void 0);
		});
		return () => {
			AnimationFrame.cancel(frame);
		};
	}, [
		enableIdleState,
		open,
		transitionStatus
	]);
	useIsoLayoutEffect(() => {
		if (!open || !enableIdleState) return;
		if (mounted && transitionStatus !== "idle") setTransitionStatus("starting");
		const frame = AnimationFrame.request(() => {
			setTransitionStatus("idle");
		});
		return () => {
			AnimationFrame.cancel(frame);
		};
	}, [
		enableIdleState,
		open,
		mounted,
		transitionStatus
	]);
	return {
		mounted,
		setMounted,
		transitionStatus
	};
}
// node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
/**
* Used to register a list item and its index (DOM position) in the `CompositeList`.
*/
function useCompositeListItem(params = {}) {
	const { guess, label, metadata, textRef, index: externalIndex, list } = params;
	const contextList = useCompositeListContext();
	const { register, unregister, guessIndex } = list ?? contextList;
	let guessedIndex = -1;
	const [internalIndex, setInternalIndex] = import_react.useState(externalIndex == null && guess ? () => {
		if (guessedIndex === -1) guessedIndex = guessIndex();
		return guessedIndex;
	} : -1);
	const index = externalIndex ?? internalIndex;
	const handle = useRefWithInit(() => createHandle(internalIndex, setInternalIndex)).current;
	return {
		ref: import_react.useCallback((node) => {
			if (handle.element) unregister(handle.element);
			handle.element = node;
			if (node) register(node, {
				metadata: metadata ?? null,
				index: externalIndex ?? null,
				label,
				textRef,
				setIndex: handle.setIndex
			});
		}, [
			externalIndex,
			register,
			unregister,
			metadata,
			label,
			textRef,
			handle
		]),
		index
	};
}
function createHandle(initialIndex, setInternalIndex) {
	const handle = {
		element: null,
		index: initialIndex,
		setIndex(index) {
			if (handle.index !== index) {
				handle.index = index;
				setInternalIndex(index);
			}
		}
	};
	return handle;
}
// node_modules/@base-ui/react/internals/TransitionStatusDataAttributes.mjs
/**
* Present when the component begins animating in.
*/
var startingStyle = "data-starting-style";
/**
* Present when the component is animating out.
*/
var endingStyle = "data-ending-style";
// node_modules/@base-ui/react/internals/stateAttributesMapping.mjs
var STARTING_HOOK = { [startingStyle]: "" };
var ENDING_HOOK = { [endingStyle]: "" };
var transitionStatusMapping = { transitionStatus(value) {
	if (value === "starting") return STARTING_HOOK;
	if (value === "ending") return ENDING_HOOK;
	return null;
} };
// node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function hasWindow() {
	return typeof window !== "undefined";
}
function getNodeName(node) {
	if (isNode(node)) return (node.nodeName || "").toLowerCase();
	return "#document";
}
function getWindow(node) {
	var _node$ownerDocument;
	return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
}
function getDocumentElement(node) {
	var _ref;
	return (_ref = (isNode(node) ? node.ownerDocument : node.document) || window.document) == null ? void 0 : _ref.documentElement;
}
function isNode(value) {
	if (!hasWindow()) return false;
	return value instanceof Node || value instanceof getWindow(value).Node;
}
function isElement(value) {
	if (!hasWindow()) return false;
	return value instanceof Element || value instanceof getWindow(value).Element;
}
function isHTMLElement(value) {
	if (!hasWindow()) return false;
	return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
}
function isShadowRoot(value) {
	if (!hasWindow() || typeof ShadowRoot === "undefined") return false;
	return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
}
function isOverflowElement(element) {
	const { overflow, overflowX, overflowY, display } = getComputedStyle$1(element);
	return /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) && display !== "inline" && display !== "contents";
}
function isTableElement(element) {
	return /^(table|td|th)$/.test(getNodeName(element));
}
function isTopLayer(element) {
	try {
		if (element.matches(":popover-open")) return true;
	} catch (_e) {}
	try {
		return element.matches(":modal");
	} catch (_e) {
		return false;
	}
}
var willChangeRe = /transform|translate|scale|rotate|perspective|filter/;
var containRe = /paint|layout|strict|content/;
var isNotNone = (value) => !!value && value !== "none";
var isWebKitValue;
function isContainingBlock(elementOrCss) {
	const css = isElement(elementOrCss) ? getComputedStyle$1(elementOrCss) : elementOrCss;
	return isNotNone(css.transform) || isNotNone(css.translate) || isNotNone(css.scale) || isNotNone(css.rotate) || isNotNone(css.perspective) || !isWebKit() && (isNotNone(css.backdropFilter) || isNotNone(css.filter)) || willChangeRe.test(css.willChange || "") || containRe.test(css.contain || "");
}
function getContainingBlock(element) {
	let currentNode = getParentNode(element);
	while (isHTMLElement(currentNode) && !isLastTraversableNode(currentNode)) {
		if (isContainingBlock(currentNode)) return currentNode;
		else if (isTopLayer(currentNode)) return null;
		currentNode = getParentNode(currentNode);
	}
	return null;
}
function isWebKit() {
	if (isWebKitValue == null) isWebKitValue = typeof CSS !== "undefined" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
	return isWebKitValue;
}
function isLastTraversableNode(node) {
	return /^(html|body|#document)$/.test(getNodeName(node));
}
function getComputedStyle$1(element) {
	return getWindow(element).getComputedStyle(element);
}
function getNodeScroll(element) {
	if (isElement(element)) return {
		scrollLeft: element.scrollLeft,
		scrollTop: element.scrollTop
	};
	return {
		scrollLeft: element.scrollX,
		scrollTop: element.scrollY
	};
}
function getParentNode(node) {
	if (getNodeName(node) === "html") return node;
	const result = node.assignedSlot || node.parentNode || isShadowRoot(node) && node.host || getDocumentElement(node);
	return isShadowRoot(result) ? result.host : result;
}
function getNearestOverflowAncestor(node) {
	const parentNode = getParentNode(node);
	if (isLastTraversableNode(parentNode)) return (node.ownerDocument || node).body;
	if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) return parentNode;
	return getNearestOverflowAncestor(parentNode);
}
function getOverflowAncestors(node, list, traverseIframes) {
	var _node$ownerDocument2;
	if (list === void 0) list = [];
	if (traverseIframes === void 0) traverseIframes = true;
	const scrollableAncestor = getNearestOverflowAncestor(node);
	const isBody = scrollableAncestor === ((_node$ownerDocument2 = node.ownerDocument) == null ? void 0 : _node$ownerDocument2.body);
	const win = getWindow(scrollableAncestor);
	if (isBody) {
		const frameElement = getFrameElement(win);
		return list.concat(win, win.visualViewport || [], isOverflowElement(scrollableAncestor) ? scrollableAncestor : [], frameElement && traverseIframes ? getOverflowAncestors(frameElement) : []);
	} else return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, [], traverseIframes));
}
function getFrameElement(win) {
	return win.parent && Object.getPrototypeOf(win.parent) ? win.frameElement : null;
}
// node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
var CompositeRootContext = /*#__PURE__*/ import_react.createContext(void 0);
function useCompositeRootContext(optional) {
	const context = import_react.useContext(CompositeRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(16));
	return context;
}
// node_modules/@base-ui/utils/platform/shared.mjs
/**
* Reads `navigator.userAgent` / `navigator.platform` (legacy but universally
* supported) into a normalized shape. In development, prefers the modern
* `navigator.userAgentData` API on Chromium to avoid DevTools warnings about
* the deprecated reads; that branch is dead-code-eliminated in production
* builds to keep the bundle small.
*
* Returns empty/zero values when `navigator` is undefined (SSR), so every
* derived flag safely evaluates to `false`.
*/
function readRawData() {
	if (typeof navigator === "undefined") return {
		userAgent: "",
		platform: "",
		maxTouchPoints: 0
	};
	return {
		userAgent: navigator.userAgent,
		platform: navigator.platform ?? "",
		maxTouchPoints: navigator.maxTouchPoints ?? 0
	};
}
var { userAgent, platform: platform$1, maxTouchPoints } = readRawData();
var lowerUserAgent = userAgent.toLowerCase();
var lowerPlatform = platform$1.toLowerCase();
// node_modules/@base-ui/utils/platform/os.mjs
/** iPhone, iPad (including iPadOS 13+ reporting as macOS), iPod. */
var ios = /^i(os$|p)/.test(lowerPlatform) || lowerPlatform === "macintel" && maxTouchPoints > 1;
/** Android phones, tablets, and embedded Android browsers. */
var ANDROID_STRING = "android";
var android = lowerPlatform === ANDROID_STRING || lowerUserAgent.includes(ANDROID_STRING);
/** macOS desktop. Excludes iPadOS, which reports as `MacIntel`. */
var mac = !ios && lowerPlatform.startsWith("mac");
lowerPlatform.startsWith("win");
!android && /^(linux|chrome os)/.test(lowerPlatform);
/** Any Apple OS (`mac || ios`). */
var apple = mac || ios;
// node_modules/@base-ui/utils/platform/engine.mjs
/** WebKit: Safari, all iOS browsers, GNOME Web. Excludes Blink. */
var webkit = typeof CSS !== "undefined" && !!CSS.supports?.("-webkit-backdrop-filter:none");
/** Gecko: Firefox. */
var gecko = !webkit && lowerUserAgent.includes("firefox");
!webkit && lowerUserAgent.includes("chrom");
// node_modules/@base-ui/utils/platform/screen-reader.mjs
/**
* The user *may* be using VoiceOver — actual activation is not detectable.
* True on any Apple platform (macOS, iOS, iPadOS).
*/
var voiceOver = apple;
// node_modules/@base-ui/utils/platform/env.mjs
/** Running in jsdom or HappyDOM (used by unit tests). */
var jsdom = /jsdom|happydom/.test(lowerUserAgent);
// node_modules/@base-ui/utils/owner.mjs
function ownerDocument(node) {
	return node?.ownerDocument || document;
}
// node_modules/@base-ui/utils/shadowDom.mjs
/**
* Finds the focused element through open shadow roots. Pass an element to start in its
* own root, which can be a closed shadow root that the document can't enter.
*/
function activeElement(node) {
	let root;
	if (isElement(node)) {
		const rootNode = node.getRootNode();
		root = isShadowRoot(rootNode) ? rootNode : ownerDocument(node);
	} else root = node;
	let element = root.activeElement;
	while (element?.shadowRoot?.activeElement != null) element = element.shadowRoot.activeElement;
	return element;
}
function contains(parent, child) {
	if (!parent || !child) return false;
	const rootNode = child.getRootNode?.();
	if (parent.contains(child)) return true;
	if (rootNode && isShadowRoot(rootNode)) {
		let next = child;
		while (next) {
			if (parent === next) return true;
			next = next.parentNode || next.host;
		}
	}
	return false;
}
/**
* Finds the closest matching element in the composed tree, crossing slots and shadow roots.
* `:scope` is not supported.
*/
function closest(node, selector) {
	let current = node;
	while (current) {
		if (isElement(current) && current.matches(selector)) return current;
		current = current.assignedSlot ?? current.parentNode ?? (isShadowRoot(current) ? current.host : null);
	}
	return null;
}
function getTarget(event) {
	if ("composedPath" in event) return event.composedPath()[0] ?? event.target;
	return event.target;
}
// node_modules/@base-ui/react/utils/popups/constants.mjs
var FOCUSABLE_ATTRIBUTE = "data-base-ui-focusable";
var TYPEABLE_SELECTOR = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
var ARROW_LEFT$1 = "ArrowLeft";
var ARROW_RIGHT$1 = "ArrowRight";
var ARROW_UP$1 = "ArrowUp";
var ARROW_DOWN$1 = "ArrowDown";
// node_modules/@base-ui/react/utils/popups/CommonPopupDataAttributes.mjs
/**
* Present when the popup is open.
*/
var open = "data-open";
/**
* Present when the popup is closed.
*/
var closed = "data-closed";
/**
* Present when the anchor is hidden.
*/
var anchorHidden = "data-anchor-hidden";
// node_modules/@base-ui/react/utils/popups/CommonTriggerDataAttributes.mjs
/**
* Present when the popup is open.
*/
var popupOpen$2 = "data-popup-open";
/**
* Present when a pressable trigger is pressed.
*/
var pressed$1 = "data-pressed";
// node_modules/@base-ui/react/utils/popups/popupStateMapping.mjs
var TRIGGER_HOOK = { [popupOpen$2]: "" };
var PRESSABLE_TRIGGER_HOOK = {
	[popupOpen$2]: "",
	[pressed$1]: ""
};
var POPUP_OPEN_HOOK = { [open]: "" };
var POPUP_CLOSED_HOOK = { [closed]: "" };
var ANCHOR_HIDDEN_HOOK = { [anchorHidden]: "" };
var triggerOpenStateMapping = { open(value) {
	if (value) return TRIGGER_HOOK;
	return null;
} };
var pressableTriggerOpenStateMapping = { open(value) {
	if (value) return PRESSABLE_TRIGGER_HOOK;
	return null;
} };
var popupStateMapping = {
	open(value) {
		if (value) return POPUP_OPEN_HOOK;
		return POPUP_CLOSED_HOOK;
	},
	anchorHidden(value) {
		if (value) return ANCHOR_HIDDEN_HOOK;
		return null;
	}
};
var popupTransitionStateMapping = {
	...popupStateMapping,
	...transitionStatusMapping
};
/**
* Present when the trigger is disabled, either by the `disabled` prop or by a parent `<Tooltip.Root>` component.
*/
var triggerDisabled = "data-trigger-disabled";
// node_modules/@base-ui/react/utils/popups/element.mjs
function isTargetInsideEnabledTrigger(target, triggerElements) {
	if (!isElement(target)) return false;
	const targetElement = target;
	if (triggerElements.hasElement(targetElement)) return !targetElement.hasAttribute(triggerDisabled);
	for (const [, trigger] of triggerElements.entries()) if (contains(trigger, targetElement)) return !trigger.hasAttribute(triggerDisabled);
	return false;
}
function isEventTargetWithin(event, node) {
	if (node == null) return false;
	if ("composedPath" in event) return event.composedPath().includes(node);
	const eventAgain = event;
	return eventAgain.target != null && contains(node, eventAgain.target);
}
function isEventFromCurrentTarget(event) {
	return event.target === event.currentTarget || isEventTargetWithin(event.nativeEvent, event.currentTarget);
}
function isRootElement(element) {
	return element.matches("html,body");
}
function isTypeableElement(element) {
	return isHTMLElement(element) && element.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function isInteractiveElement(element, boundary) {
	const interactiveElement = closest(element, `button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${TYPEABLE_SELECTOR}`);
	if (!interactiveElement) return false;
	if (!boundary) return true;
	return interactiveElement !== boundary && contains(boundary, interactiveElement);
}
function isTypeableCombobox(element) {
	if (!element) return false;
	return element.getAttribute("role") === "combobox" && isTypeableElement(element);
}
function getFloatingFocusElement(positionerElement) {
	if (!positionerElement) return null;
	return positionerElement.hasAttribute("data-base-ui-focusable") ? positionerElement : positionerElement.querySelector(`[data-base-ui-focusable]`) || positionerElement;
}
// node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function useFocusableWhenDisabled(parameters) {
	const { focusableWhenDisabled, disabled, composite = false, disabledKeys = "all", tabIndex: tabIndexProp = 0, isNativeButton } = parameters;
	const isFocusableComposite = composite && focusableWhenDisabled !== false;
	const isNonFocusableComposite = composite && focusableWhenDisabled === false;
	return { props: import_react.useMemo(() => {
		const additionalProps = { onKeyDown(event) {
			if (disabled && focusableWhenDisabled && event.key !== "Tab" && (disabledKeys === "all" || event.key === " " || event.key === "Enter") && isEventFromCurrentTarget(event)) event.preventDefault();
		} };
		if (!composite) {
			additionalProps.tabIndex = tabIndexProp;
			if (!isNativeButton && disabled) additionalProps.tabIndex = focusableWhenDisabled ? tabIndexProp : -1;
		}
		if (isNativeButton && (focusableWhenDisabled || isFocusableComposite) || !isNativeButton && disabled) additionalProps["aria-disabled"] = disabled;
		if (isNativeButton && (!focusableWhenDisabled || isNonFocusableComposite)) additionalProps.disabled = disabled;
		return additionalProps;
	}, [
		composite,
		disabled,
		disabledKeys,
		focusableWhenDisabled,
		isFocusableComposite,
		isNonFocusableComposite,
		isNativeButton,
		tabIndexProp
	]) };
}
// node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
/**
* Dispatches a constructed click on the target so it carries the source event's
* modifier state, which `click()` always reports as unpressed. Like `click()`,
* the untrusted click still runs native activation behavior (form submission,
* link navigation).
* `detail` defaults to 0 and `pointerType` to `''` (the native convention for
* keyboard-generated clicks). When the click represents a mouse gesture, pass
* `detail: 1` and `pointerType: 'mouse'` so consumers don't classify it as a
* keyboard activation.
*/
function dispatchClickWithModifiers(target, sourceEvent, { detail = 0, pointerType = "" } = {}) {
	target.dispatchEvent(new (getWindow(target)).PointerEvent("click", {
		bubbles: true,
		cancelable: true,
		composed: true,
		detail,
		pointerType,
		shiftKey: sourceEvent.shiftKey,
		ctrlKey: sourceEvent.ctrlKey,
		altKey: sourceEvent.altKey,
		metaKey: sourceEvent.metaKey
	}));
}
// node_modules/@base-ui/react/internals/use-button/useButton.mjs
function useButton(parameters = {}) {
	const { disabled = false, focusableWhenDisabled, tabIndex = 0, native: isNativeButton = true, composite: compositeProp } = parameters;
	const elementRef = import_react.useRef(null);
	const compositeRootContext = useCompositeRootContext(true);
	const isCompositeItem = compositeProp ?? compositeRootContext !== void 0;
	const { props: focusableWhenDisabledProps } = useFocusableWhenDisabled({
		focusableWhenDisabled,
		disabledKeys: parameters.disabledKeys,
		disabled,
		composite: isCompositeItem,
		tabIndex,
		isNativeButton
	});
	const updateDisabled = import_react.useCallback(() => {
		const element = elementRef.current;
		if (!isButtonElement(element)) return;
		if (isCompositeItem && disabled && focusableWhenDisabledProps.disabled === void 0 && element.disabled) element.disabled = false;
	}, [
		disabled,
		focusableWhenDisabledProps.disabled,
		isCompositeItem
	]);
	useIsoLayoutEffect(updateDisabled, [updateDisabled]);
	return {
		getButtonProps: import_react.useCallback((externalProps = {}) => {
			const { onClick: externalOnClick, onMouseDown: externalOnMouseDown, onKeyUp: externalOnKeyUp, onKeyDown: externalOnKeyDown, onPointerDown: externalOnPointerDown, ...otherExternalProps } = externalProps;
			return mergeProps({
				onClick(event) {
					if (disabled) {
						if (isEventFromCurrentTarget(event)) event.preventDefault();
						return;
					}
					externalOnClick?.(event);
				},
				onMouseDown(event) {
					if (!disabled) externalOnMouseDown?.(event);
				},
				onKeyDown(event) {
					if (disabled) return;
					makeEventPreventable(event);
					externalOnKeyDown?.(event);
					if (event.baseUIHandlerPrevented) return;
					const isCurrentTarget = event.target === event.currentTarget;
					const currentTarget = event.currentTarget;
					const isButton = isButtonElement(currentTarget);
					const isLink = !isNativeButton && isValidLinkElement(currentTarget);
					const isEnterKey = event.key === "Enter";
					const isSpaceKey = event.key === " ";
					const role = currentTarget.getAttribute("role");
					const isTextNavigationRole = role?.startsWith("menuitem") || role === "option" || role === "gridcell";
					if (isCurrentTarget && isCompositeItem && isSpaceKey) {
						if (event.defaultPrevented && isTextNavigationRole) return;
						event.preventDefault();
						if (!isNativeButton || isButton) {
							event.preventBaseUIHandler();
							dispatchClickWithModifiers(currentTarget, event);
						}
						return;
					}
					if (isNativeButton || !isCurrentTarget || isLink || !isSpaceKey && !isEnterKey) {
						if (isCurrentTarget && isLink && isSpaceKey) event.preventDefault();
						return;
					}
					if (event.defaultPrevented) return;
					event.preventDefault();
					if (isEnterKey) {
						event.preventBaseUIHandler();
						dispatchClickWithModifiers(currentTarget, event);
					}
				},
				onKeyUp(event) {
					if (disabled) return;
					makeEventPreventable(event);
					externalOnKeyUp?.(event);
					if (event.target === event.currentTarget && isNativeButton && isCompositeItem && isButtonElement(event.currentTarget) && event.key === " ") {
						event.preventDefault();
						return;
					}
					if (event.baseUIHandlerPrevented) return;
					if (event.target === event.currentTarget && !isNativeButton && !isCompositeItem && !event.defaultPrevented && event.key === " ") {
						event.preventBaseUIHandler();
						dispatchClickWithModifiers(event.currentTarget, event);
					}
				},
				onPointerDown(event) {
					if (disabled) {
						if (isEventFromCurrentTarget(event)) event.preventDefault();
						return;
					}
					externalOnPointerDown?.(event);
				}
			}, isNativeButton ? { type: "button" } : { role: "button" }, focusableWhenDisabledProps, otherExternalProps);
		}, [
			disabled,
			focusableWhenDisabledProps,
			isCompositeItem,
			isNativeButton
		]),
		buttonRef: useStableCallback((element) => {
			elementRef.current = element;
			updateDisabled();
		})
	};
}
function isButtonElement(elem) {
	return isHTMLElement(elem) && elem.tagName === "BUTTON";
}
function isValidLinkElement(elem) {
	return isHTMLElement(elem) && elem.tagName === "A" && Boolean(elem.href);
}
// node_modules/@base-ui/react/internals/resolveRenderedId.mjs
/**
* Resolves an element's id using the same precedence as `useRenderElement`.
* Returns `''` when the element renders with an explicitly empty id, which consumers must treat
* as "no id" rather than falling back to the generated one, so ARIA relationships never reference
* an id no element carries. Render callbacks are opaque and are expected to use the id passed to
* them.
*/
function resolveRenderedId(props, fallbackId) {
	const render = unwrapLazyRenderProp(props.render);
	if (/*#__PURE__*/ import_react.isValidElement(render)) {
		const renderProps = render.props;
		if (Object.hasOwn(renderProps, "id")) return renderProps.id ?? "";
	}
	return props.id ?? fallbackId;
}
/**
* Resolves the element's id and returns a ref that publishes it to the owner while mounted.
* A generated fallback is never published as an override, so removing an explicit id lets the
* element return to the generated one.
*/
function useRenderedId(props, defaultId, setId) {
	const id = resolveRenderedId(props, defaultId);
	const registeredId = id === defaultId ? void 0 : id;
	return [id, import_react.useCallback((element) => setId?.(element ? registeredId : void 0), [registeredId, setId])];
}
// node_modules/@base-ui/utils/addEventListener.mjs
/**
* Adds an event listener and returns a cleanup function to remove it.
*/
function addEventListener(target, type, listener, options) {
	target.addEventListener(type, listener, options);
	return () => {
		target.removeEventListener(type, listener, options);
	};
}
// node_modules/@base-ui/utils/useTimeout.mjs
var EMPTY = 0;
var Timeout = class Timeout {
	static create() {
		return new Timeout();
	}
	currentId = EMPTY;
	/**
	* Executes `fn` after `delay`, clearing any previously scheduled call.
	*/
	start(delay, fn) {
		this.clear();
		this.currentId = setTimeout(() => {
			this.currentId = EMPTY;
			fn();
		}, delay);
	}
	isStarted() {
		return this.currentId !== EMPTY;
	}
	clear = () => {
		if (this.currentId !== EMPTY) {
			clearTimeout(this.currentId);
			this.currentId = EMPTY;
		}
	};
	disposeEffect = () => {
		return this.clear;
	};
};
/**
* A `setTimeout` with automatic cleanup and guard.
*/
function useTimeout() {
	const timeout = useRefWithInit(Timeout.create).current;
	useOnMount(timeout.disposeEffect);
	return timeout;
}
// node_modules/@base-ui/utils/useValueAsRef.mjs
/**
* Untracks the provided value by turning it into a ref to remove its reactivity.
*
* Used to access the passed value inside `React.useEffect` without causing the effect to re-run when the value changes.
*/
function useValueAsRef(value) {
	const latest = useRefWithInit(createLatestRef, value).current;
	latest.next = value;
	useIsoLayoutEffect(latest.effect);
	return latest;
}
function createLatestRef(value) {
	const latest = {
		current: value,
		next: value,
		effect: () => {
			latest.current = latest.next;
		}
	};
	return latest;
}
// node_modules/@base-ui/react/utils/resolveRef.mjs
/**
* If the provided argument is a ref object, returns its `current` value.
* Otherwise, returns the argument itself.
*/
function resolveRef(maybeRef) {
	if (maybeRef == null) return maybeRef;
	return "current" in maybeRef ? maybeRef.current : maybeRef;
}
// node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function isFiniteAnimation(animation) {
	const timing = animation.effect?.getTiming();
	return timing?.duration !== 1e400 && timing?.iterations !== 1e400;
}
// node_modules/@base-ui/react/internals/createFlushBeforePaint.mjs
/**
* Creates a queue that runs callbacks in a synchronous flush before the browser paints, so that
* the browser doesn't paint an intermediate frame: https://github.com/mui/base-ui/issues/979
* Callbacks that become ready within the same microtask checkpoint are batched into a single
* commit: https://github.com/mui/base-ui/issues/5481
* A callback runs before the React updates of earlier callbacks in its batch commit, so callers
* that read DOM or state another caller can change need their own queue.
*/
function createFlushBeforePaint() {
	let pendingCallbacks = null;
	return function flushBeforePaint(fn) {
		if (!pendingCallbacks) {
			const callbacks = [];
			pendingCallbacks = callbacks;
			queueMicrotask(() => {
				pendingCallbacks = null;
				import_react_dom.flushSync(() => {
					for (const callback of callbacks) callback();
				});
			});
		}
		pendingCallbacks.push(fn);
	};
}
// node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
/**
* Returns a function that queues items and flushes them together in a microtask.
*/
function createMicrotaskQueue(flush) {
	let pending = [];
	return (item) => {
		if (!pending.length) queueMicrotask(() => {
			const items = pending;
			pending = [];
			flush(items);
		});
		pending.push(item);
	};
}
/**
* Passes each element's animations to its callback in a microtask.
* In Blink, `element.getAnimations()` returns early for an element without animations, but
* otherwise sorts every animation in the tree. Once an element with animations is found, the
* remaining elements of its tree are served by a single `getAnimations()` call on the tree's root.
* A root scan for a single remaining element cannot save a sort, so it is skipped.
*/
var getAnimationsBatched = createMicrotaskQueue((lookups) => {
	const animationsByElement = /* @__PURE__ */ new Map();
	for (const [element] of lookups) animationsByElement.set(element, void 0);
	let remaining = animationsByElement.size;
	let animatedRoot;
	let animationsByTarget;
	for (const [element, callback] of lookups) {
		let animations = animationsByElement.get(element);
		if (!animations) {
			remaining -= 1;
			const root = element.getRootNode();
			if (root === animatedRoot && !animationsByTarget) {
				animationsByTarget = /* @__PURE__ */ new Map();
				for (const animation of root.getAnimations()) {
					const effect = animation.effect;
					if (!effect.pseudoElement) animationsByTarget.set(effect.target, [...animationsByTarget.get(effect.target) ?? [], animation]);
				}
			}
			animations = root === animatedRoot ? animationsByTarget.get(element) ?? [] : element.getAnimations();
			if (remaining > 1 && animations.length && element.isConnected && root.getAnimations) animatedRoot ??= root;
			animationsByElement.set(element, animations);
		}
		callback(animations);
	}
});
var flushBeforePaint = createFlushBeforePaint();
/**
* Executes a function once all animations have finished on the provided element.
* If an animation is canceled, waits for any replacement animations before executing.
* @param elementOrRef - The element to watch for animations.
* @param waitForStartingStyleRemoved - Whether to wait for [data-starting-style] to be removed before checking for animations.
* @param batch - Whether completions ready in the same microtask may be coalesced into a single
* commit. A batched callback runs before earlier callbacks' React updates have committed, so only
* opt in when the callback doesn't read state that another completion can change.
* @returns A function that takes a callback to execute once all animations have finished, and an optional AbortSignal to abort the callback
*/
function useAnimationsFinished(elementOrRef, waitForStartingStyleRemoved, batch) {
	const frame = useAnimationFrame();
	return useStableCallback((fnToExecute, signal) => {
		frame.cancel();
		const element = resolveRef(elementOrRef);
		if (element == null) return;
		const resolvedElement = element;
		const done = () => {
			if (!batch) {
				import_react_dom.flushSync(fnToExecute);
				return;
			}
			flushBeforePaint(() => {
				if (!signal?.aborted) fnToExecute();
			});
		};
		if (typeof resolvedElement.getAnimations !== "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			fnToExecute();
			return;
		}
		function exec() {
			getAnimationsBatched([resolvedElement, waitForAnimations]);
		}
		function waitForAnimations(animations) {
			Promise.all(animations.filter(isFiniteAnimation).map((animation) => animation.finished.then(NOOP))).then(() => {
				if (!signal?.aborted) done();
			}, () => {
				if (!signal?.aborted) exec();
			});
		}
		if (waitForStartingStyleRemoved) {
			const startingStyleAttribute = startingStyle;
			if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
				frame.request(exec);
				return;
			}
			const attributeObserver = new MutationObserver(() => {
				if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
					attributeObserver.disconnect();
					exec();
				}
			});
			attributeObserver.observe(resolvedElement, {
				attributes: true,
				attributeFilter: [startingStyleAttribute]
			});
			signal?.addEventListener("abort", () => attributeObserver.disconnect(), { once: true });
			return;
		}
		frame.request(exec);
	});
}
// node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
/**
* Calls the provided function when the CSS open/close animation or transition completes.
*/
function useOpenChangeComplete(parameters) {
	const { enabled = true, open, ref, batch, restartKey, onComplete: onCompleteParam } = parameters;
	const onComplete = useStableCallback(onCompleteParam);
	const runOnceAnimationsFinish = useAnimationsFinished(ref, open, batch);
	import_react.useEffect(() => {
		if (!enabled) return;
		const abortController = new AbortController();
		runOnceAnimationsFinish(onComplete, abortController.signal);
		return () => {
			abortController.abort();
		};
	}, [
		enabled,
		open,
		onComplete,
		runOnceAnimationsFinish,
		restartKey
	]);
}
// node_modules/@base-ui/utils/useScrollLock.mjs
var originalHtmlStyles = {};
var originalBodyStyles = {};
var originalHtmlScrollBehavior = "";
function getViewportScroller(html, body) {
	return isOverflowElement(html) ? html : body;
}
function isPageScrollLocked(win, html, body) {
	return /hidden|clip/.test(win.getComputedStyle(getViewportScroller(html, body)).overflowY);
}
function hasInsetScrollbars(referenceElement) {
	if (typeof document === "undefined") return false;
	const doc = ownerDocument(referenceElement);
	return getWindow(doc).innerWidth - doc.documentElement.clientWidth > 0;
}
function supportsStableScrollbarGutter(html, body) {
	if (!(typeof CSS !== "undefined" && CSS.supports && CSS.supports("scrollbar-gutter", "stable"))) return false;
	const scrollContainer = getViewportScroller(html, body);
	const originalScrollContainerOverflowY = scrollContainer.style.overflowY;
	const originalHtmlStyleGutter = html.style.scrollbarGutter;
	html.style.scrollbarGutter = "stable";
	scrollContainer.style.overflowY = "scroll";
	const before = scrollContainer.offsetWidth;
	scrollContainer.style.overflowY = "hidden";
	const after = scrollContainer.offsetWidth;
	scrollContainer.style.overflowY = originalScrollContainerOverflowY;
	html.style.scrollbarGutter = originalHtmlStyleGutter;
	return before === after;
}
function preventScrollOverlayScrollbars(html, body) {
	const elementToLock = getViewportScroller(html, body);
	const originalElementToLockStyles = {
		overflowY: elementToLock.style.overflowY,
		overflowX: elementToLock.style.overflowX
	};
	Object.assign(elementToLock.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	});
	return () => {
		Object.assign(elementToLock.style, originalElementToLockStyles);
	};
}
function preventScrollInsetScrollbars(win, html, body) {
	let scrollTop = 0;
	let scrollLeft = 0;
	let updateGutterOnly = false;
	const resizeFrame = AnimationFrame.create();
	if (webkit && (win.visualViewport?.scale ?? 1) !== 1) return () => {};
	function lockScroll() {
		const htmlStyles = win.getComputedStyle(html);
		const bodyStyles = win.getComputedStyle(body);
		const scrollbarGutterValue = (htmlStyles.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		scrollTop = html.scrollTop;
		scrollLeft = html.scrollLeft;
		originalHtmlStyles = {
			scrollbarGutter: html.style.scrollbarGutter,
			overflowY: html.style.overflowY,
			overflowX: html.style.overflowX
		};
		originalHtmlScrollBehavior = html.style.scrollBehavior;
		originalBodyStyles = {
			position: body.style.position,
			height: body.style.height,
			width: body.style.width,
			boxSizing: body.style.boxSizing,
			overflowY: body.style.overflowY,
			overflowX: body.style.overflowX,
			scrollBehavior: body.style.scrollBehavior
		};
		const isScrollableY = html.scrollHeight > html.clientHeight;
		const isScrollableX = html.scrollWidth > html.clientWidth;
		const hasConstantOverflowY = htmlStyles.overflowY === "scroll" || bodyStyles.overflowY === "scroll";
		const hasConstantOverflowX = htmlStyles.overflowX === "scroll" || bodyStyles.overflowX === "scroll";
		const scrollbarWidth = Math.max(0, win.innerWidth - body.clientWidth);
		const scrollbarHeight = Math.max(0, win.innerHeight - body.clientHeight);
		const marginY = parseFloat(bodyStyles.marginTop) + parseFloat(bodyStyles.marginBottom);
		const marginX = parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight);
		const elementToLock = getViewportScroller(html, body);
		updateGutterOnly = supportsStableScrollbarGutter(html, body);
		if (updateGutterOnly) {
			html.style.scrollbarGutter = scrollbarGutterValue;
			elementToLock.style.overflowY = "hidden";
			elementToLock.style.overflowX = "hidden";
			return;
		}
		Object.assign(html.style, {
			scrollbarGutter: scrollbarGutterValue,
			overflowY: "hidden",
			overflowX: "hidden"
		});
		if (isScrollableY || hasConstantOverflowY) html.style.overflowY = "scroll";
		if (isScrollableX || hasConstantOverflowX) html.style.overflowX = "scroll";
		Object.assign(body.style, {
			position: "relative",
			height: marginY || scrollbarHeight ? `calc(100dvh - ${marginY + scrollbarHeight}px)` : "100dvh",
			width: marginX || scrollbarWidth ? `calc(100vw - ${marginX + scrollbarWidth}px)` : "100vw",
			boxSizing: "border-box",
			overflowY: "hidden",
			overflowX: "hidden",
			scrollBehavior: "unset"
		});
		body.scrollTop = scrollTop;
		body.scrollLeft = scrollLeft;
		html.setAttribute("data-base-ui-scroll-locked", "");
		html.style.scrollBehavior = "unset";
	}
	function cleanup() {
		Object.assign(html.style, originalHtmlStyles);
		Object.assign(body.style, originalBodyStyles);
		if (!updateGutterOnly) {
			html.scrollTop = scrollTop;
			html.scrollLeft = scrollLeft;
			html.removeAttribute("data-base-ui-scroll-locked");
			html.style.scrollBehavior = originalHtmlScrollBehavior;
		}
	}
	function handleResize() {
		cleanup();
		resizeFrame.request(lockScroll);
	}
	lockScroll();
	const unsubscribeResize = addEventListener(win, "resize", handleResize);
	return () => {
		resizeFrame.cancel();
		cleanup();
		if (typeof win.removeEventListener === "function") unsubscribeResize();
	};
}
var ScrollLocker = class {
	lockCount = 0;
	restore = null;
	timeoutLock = Timeout.create();
	timeoutUnlock = Timeout.create();
	acquire(referenceElement) {
		this.lockCount += 1;
		if (this.lockCount === 1 && this.restore === null) this.timeoutLock.start(0, () => this.lock(referenceElement));
		return this.release;
	}
	release = () => {
		this.lockCount -= 1;
		if (this.lockCount === 0 && this.restore) this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		if (this.lockCount === 0 && this.restore) {
			this.restore();
			this.restore = null;
		}
	};
	lock(referenceElement) {
		if (this.lockCount === 0 || this.restore !== null) return;
		const doc = ownerDocument(referenceElement);
		const html = doc.documentElement;
		const body = doc.body;
		const win = getWindow(html);
		if (isPageScrollLocked(win, html, body)) {
			const observer = new win.MutationObserver(() => {
				if (isPageScrollLocked(win, html, body)) return;
				observer.disconnect();
				this.restore = null;
				this.lock(referenceElement);
			});
			const options = { attributes: true };
			observer.observe(html, options);
			observer.observe(body, options);
			this.restore = () => observer.disconnect();
			return;
		}
		const hasOverlayScrollbars = ios || !hasInsetScrollbars(referenceElement);
		this.restore = hasOverlayScrollbars ? preventScrollOverlayScrollbars(html, body) : preventScrollInsetScrollbars(win, html, body);
	}
};
var SCROLL_LOCKER = new ScrollLocker();
/**
* Locks the scroll of the document when enabled.
*
* @param enabled - Whether to enable the scroll lock.
* @param referenceElement - Element to use as a reference for lock calculations.
*/
function useScrollLock(enabled = true, referenceElement = null) {
	useIsoLayoutEffect(() => {
		if (!enabled) return;
		return SCROLL_LOCKER.acquire(referenceElement);
	}, [enabled, referenceElement]);
}
// node_modules/@base-ui/utils/mergeCleanups.mjs
/**
* Combines multiple cleanup functions into a single cleanup function.
*/
function mergeCleanups(...cleanups) {
	return () => {
		for (let i = 0; i < cleanups.length; i += 1) {
			const cleanup = cleanups[i];
			if (cleanup) cleanup();
		}
	};
}
// node_modules/@base-ui/react/utils/popups/createAttribute.mjs
function createAttribute(name) {
	return `data-base-ui-${name}`;
}
// node_modules/@base-ui/react/utils/popups/event.mjs
function stopEvent(event) {
	event.preventDefault();
	event.stopPropagation();
}
function isReactEvent(event) {
	return "nativeEvent" in event;
}
function isVirtualClick(event) {
	if (event.pointerType === "" && event.isTrusted) return true;
	if (android && event.pointerType) return event.type === "click" && event.buttons === 1;
	return event.detail === 0 && !event.pointerType;
}
function isVirtualPointerEvent(event) {
	if (jsdom) return false;
	return !android && event.width === 0 && event.height === 0 || event.type === "pointerdown" && event.width === 1 && event.height === 1 && event.pressure === 0 && event.detail === 0 && event.pointerType === "mouse" && (android || event.buttons === 0) || event.width < 1 && event.height < 1 && event.pressure === 0 && event.detail === 0 && event.pointerType === "touch";
}
function isMouseLikePointerType(pointerType, strict) {
	const values = ["mouse", "pen"];
	if (!strict) values.push("", void 0);
	return values.includes(pointerType);
}
function isClickLikeEvent(event) {
	const type = event.type;
	return type === "click" || type === "mousedown" || type === "keydown" || type === "keyup";
}
function isStationaryWebKitPointer(event) {
	return webkit && event.movementX === 0 && event.movementY === 0;
}
// node_modules/@base-ui/react/utils/popups/interactions/useDismiss.mjs
var openCount = 0;
var escapeLayers = /* @__PURE__ */ new WeakMap();
var pressLayers = /* @__PURE__ */ new WeakMap();
var alwaysTrue = () => true;
/**
* Closes the floating element when a dismissal is requested — by default, when
* the user presses the `escape` key or outside of the floating element.
* @see https://floating-ui.com/docs/useDismiss
*/
function useDismiss(store, props = {}) {
	const { enabled = true, escapeKey: escapeKey$1 = true, outsidePress: outsidePressProp = alwaysTrue, outsidePressEvent = "sloppy", referencePress, bubbles } = props;
	const open = store.useState("open");
	const positionerElement = store.useState("positionerElement");
	const storeContext = store.context;
	const { events } = storeContext;
	const tree = store.useState("popupTree");
	const outsidePress$1 = useStableCallback(outsidePressProp);
	const getOutsidePressEventProp = useStableCallback(() => outsidePressEvent);
	const escapeKeyBubbles = typeof bubbles === "boolean" ? bubbles : bubbles?.escapeKey ?? false;
	const outsidePressBubbles = bubbles !== false;
	const pressStartedInsideRef = import_react.useRef(false);
	const pressStartPreventedRef = import_react.useRef(false);
	const suppressNextOutsideClickRef = import_react.useRef(false);
	const sawPressWhileOpenRef = import_react.useRef(false);
	const compositionEndPendingRef = import_react.useRef(false);
	const currentPointerTypeRef = import_react.useRef("");
	const touchStateRef = import_react.useRef(null);
	const cancelDismissOnEndTimeout = useTimeout();
	const clearInsideReactTreeTimeout = useTimeout();
	const compositionTimeout = useTimeout();
	const clearInsideReactTree = useStableCallback(() => {
		clearInsideReactTreeTimeout.clear();
		storeContext.insideReactTree = false;
	});
	const isEventWithinOwnElements = useStableCallback((event) => {
		return isEventTargetWithin(event, store.select("positionerElement")) || isEventTargetWithin(event, store.select("anchorElement"));
	});
	const closeOnReferencePress = useStableCallback((event) => {
		if (!referencePress?.()) return;
		store.setOpen(false, createChangeEventDetails(triggerPress, event.nativeEvent));
	});
	const closeOnEscapeKeyDown = useStableCallback((event) => {
		if (!open || !enabled || !escapeKey$1 || event.key !== "Escape") return;
		const native = isReactEvent(event) ? event.nativeEvent : event;
		const isImeKey = native.keyCode === 229;
		if (compositionEndPendingRef.current || native.isComposing || isImeKey) return;
		if (!escapeKeyBubbles && tree?.hasBlockingChild(store.select("popupNodeId"), "escapeKeyBubbles")) return;
		const eventDetails = createChangeEventDetails(escapeKey, native);
		store.setOpen(false, eventDetails);
		if (!eventDetails.isCanceled) event.preventDefault();
		if (!escapeKeyBubbles && !eventDetails.isPropagationAllowed) event.stopPropagation();
	});
	const layer = import_react.useMemo(() => {
		if (!open) return 0;
		openCount += 1;
		return openCount;
	}, [open]);
	const markInsideReactTree = useStableCallback(() => {
		storeContext.insideReactTree = true;
		clearInsideReactTreeTimeout.start(0, clearInsideReactTree);
	});
	const markPressStartedInsideReactTree = useStableCallback((event) => {
		if (!open || !enabled || event.button !== 0) return;
		const target = getTarget(event.nativeEvent);
		if (!contains(store.select("positionerElement"), target)) return;
		if (!pressStartedInsideRef.current) {
			pressStartedInsideRef.current = true;
			pressStartPreventedRef.current = false;
		}
	});
	const markInsidePressStartPrevented = useStableCallback((event) => {
		if (!open || !enabled) return;
		if (!(event.defaultPrevented || event.nativeEvent.defaultPrevented)) return;
		if (pressStartedInsideRef.current) pressStartPreventedRef.current = true;
	});
	import_react.useEffect(() => {
		function handleOpenChange(details) {
			if (!details.open) sawPressWhileOpenRef.current = false;
		}
		events.on("openChange", handleOpenChange);
		return () => {
			events.off("openChange", handleOpenChange);
		};
	}, [events]);
	import_react.useEffect(() => clearInsideReactTree, [clearInsideReactTree]);
	import_react.useEffect(() => {
		if (!open || !enabled) {
			if (!open) {
				sawPressWhileOpenRef.current = false;
				compositionEndPendingRef.current = false;
				currentPointerTypeRef.current = "";
				touchStateRef.current = null;
			}
			return clearInsideReactTree;
		}
		storeContext.escapeKeyBubbles = escapeKeyBubbles;
		storeContext.outsidePressBubbles = outsidePressBubbles;
		const preventedPressSuppressionTimeout = new Timeout();
		const doc = ownerDocument(positionerElement);
		function handleCompositionEnd() {
			compositionEndPendingRef.current = true;
			compositionTimeout.start(webkit ? 5 : 0, () => {
				compositionEndPendingRef.current = false;
			});
		}
		function suppressImmediateOutsideClickAfterPreventedStart() {
			suppressNextOutsideClickRef.current = true;
			preventedPressSuppressionTimeout.start(0, () => {
				suppressNextOutsideClickRef.current = false;
			});
		}
		function resetPressStartState() {
			pressStartedInsideRef.current = false;
			pressStartPreventedRef.current = false;
		}
		function getOutsidePressEvent() {
			const type = currentPointerTypeRef.current;
			const computedType = type === "pen" || !type ? "mouse" : type;
			const outsidePressEventValue = getOutsidePressEventProp();
			const resolved = typeof outsidePressEventValue === "function" ? outsidePressEventValue() : outsidePressEventValue;
			if (typeof resolved === "string") return resolved;
			return resolved[computedType];
		}
		function shouldIgnoreEvent(event) {
			const computedOutsidePressEvent = getOutsidePressEvent();
			return computedOutsidePressEvent === "intentional" && event.type !== "click" || computedOutsidePressEvent === "sloppy" && event.type === "click";
		}
		function isEventWithinFloatingTree(event) {
			return isEventWithinOwnElements(event) || tree?.descendants(store.select("popupNodeId")).some((node) => isEventTargetWithin(event, node.context?.elements.floating));
		}
		function closeOnPressOutside(event) {
			if (shouldIgnoreEvent(event)) {
				if (event.type !== "click" && !isEventWithinOwnElements(event)) {
					preventedPressSuppressionTimeout.clear();
					suppressNextOutsideClickRef.current = false;
				}
				clearInsideReactTree();
				return;
			}
			if (storeContext.insideReactTree) {
				clearInsideReactTree();
				return;
			}
			if ((pressLayers.get(event) ?? 0) > layer) return;
			const target = getTarget(event);
			const inertSelector = `[${createAttribute("inert")}]`;
			const targetRoot = isElement(target) ? target.getRootNode() : null;
			const markers = Array.from((isShadowRoot(targetRoot) ? targetRoot : ownerDocument(store.select("positionerElement"))).querySelectorAll(inertSelector));
			if (store.context.triggerElements.hasMatchingElement((trigger) => contains(trigger, target))) return;
			let targetRootAncestor = isElement(target) ? target : null;
			while (targetRootAncestor && !isLastTraversableNode(targetRootAncestor)) {
				const nextParent = getParentNode(targetRootAncestor);
				if (isLastTraversableNode(nextParent) || !isElement(nextParent)) break;
				targetRootAncestor = nextParent;
			}
			if (markers.length && isElement(target) && !isRootElement(target) && !contains(target, store.select("positionerElement")) && markers.every((marker) => !contains(targetRootAncestor, marker))) return;
			if (isHTMLElement(target) && !("touches" in event)) {
				const lastTraversableNode = isLastTraversableNode(target);
				const style = getComputedStyle$1(target);
				const scrollRe = /auto|scroll/;
				const isScrollableX = lastTraversableNode || scrollRe.test(style.overflowX);
				const isScrollableY = lastTraversableNode || scrollRe.test(style.overflowY);
				const canScrollX = isScrollableX && target.clientWidth > 0 && target.scrollWidth > target.clientWidth;
				const canScrollY = isScrollableY && target.clientHeight > 0 && target.scrollHeight > target.clientHeight;
				const isRTL = style.direction === "rtl";
				const pressedVerticalScrollbar = canScrollY && (isRTL ? event.offsetX <= target.offsetWidth - target.clientWidth : event.offsetX > target.clientWidth);
				const pressedHorizontalScrollbar = canScrollX && event.offsetY > target.clientHeight;
				if (pressedVerticalScrollbar || pressedHorizontalScrollbar) return;
			}
			if (isEventWithinFloatingTree(event)) return;
			if (getOutsidePressEvent() === "intentional") {
				if (event.detail !== 0 && !isVirtualClick(event) && !sawPressWhileOpenRef.current) return;
				if (suppressNextOutsideClickRef.current) {
					preventedPressSuppressionTimeout.clear();
					suppressNextOutsideClickRef.current = false;
					return;
				}
			}
			if (!outsidePress$1(event)) return;
			if (tree?.hasBlockingChild(store.select("popupNodeId"), "outsidePressBubbles")) return;
			store.setOpen(false, createChangeEventDetails(outsidePress, event));
			clearInsideReactTree();
		}
		function handlePointerDown(event) {
			if (getOutsidePressEvent() !== "sloppy" || event.pointerType === "touch" || !store.select("open") || isEventWithinOwnElements(event)) return;
			closeOnPressOutside(event);
		}
		function handleTouchStart(event) {
			if (getOutsidePressEvent() !== "sloppy" || !store.select("open") || isEventWithinOwnElements(event)) return;
			const touch = event.touches[0];
			if (touch) {
				touchStateRef.current = {
					startTime: Date.now(),
					startX: touch.clientX,
					startY: touch.clientY,
					dismissOnTouchEnd: false,
					dismissOnMouseDown: true
				};
				cancelDismissOnEndTimeout.start(1e3, () => {
					if (touchStateRef.current) {
						touchStateRef.current.dismissOnTouchEnd = false;
						touchStateRef.current.dismissOnMouseDown = false;
					}
				});
			}
		}
		function addTargetEventListenerOnce(event, listener) {
			const target = getTarget(event);
			if (!target) return;
			const unsubscribe = addEventListener(target, event.type, (currentEvent) => {
				unsubscribe();
				if (currentEvent === event) listener(event);
			});
		}
		function handleTouchStartCapture(event) {
			currentPointerTypeRef.current = "touch";
			addTargetEventListenerOnce(event, handleTouchStart);
		}
		function closeOnPressOutsideCapture(event) {
			cancelDismissOnEndTimeout.clear();
			if (event.type === "pointerdown") {
				if (event.button === 0) sawPressWhileOpenRef.current = true;
				currentPointerTypeRef.current = event.pointerType;
			}
			if (event.type === "mousedown" && touchStateRef.current && !touchStateRef.current.dismissOnMouseDown) return;
			addTargetEventListenerOnce(event, (targetEvent) => {
				if (targetEvent.type === "pointerdown") handlePointerDown(targetEvent);
				else closeOnPressOutside(targetEvent);
			});
		}
		function handlePressEndCapture(event) {
			if (event.type === "pointercancel") sawPressWhileOpenRef.current = false;
			if (!pressStartedInsideRef.current) return;
			const pressStartedInsideDefaultPrevented = pressStartPreventedRef.current;
			resetPressStartState();
			if (getOutsidePressEvent() !== "intentional") return;
			if (event.type === "pointercancel") {
				if (pressStartedInsideDefaultPrevented) suppressImmediateOutsideClickAfterPreventedStart();
				return;
			}
			if (isEventWithinFloatingTree(event)) return;
			if (pressStartedInsideDefaultPrevented) {
				suppressImmediateOutsideClickAfterPreventedStart();
				return;
			}
			if (!outsidePress$1(event)) return;
			preventedPressSuppressionTimeout.clear();
			suppressNextOutsideClickRef.current = true;
			clearInsideReactTree();
		}
		function handleTouchMove(event) {
			if (getOutsidePressEvent() !== "sloppy" || !touchStateRef.current || isEventWithinOwnElements(event)) return;
			const touch = event.touches[0];
			if (!touch) return;
			const deltaX = Math.abs(touch.clientX - touchStateRef.current.startX);
			const deltaY = Math.abs(touch.clientY - touchStateRef.current.startY);
			const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
			if (distance > 5) touchStateRef.current.dismissOnTouchEnd = true;
			if (distance > 10) {
				closeOnPressOutside(event);
				cancelDismissOnEndTimeout.clear();
				touchStateRef.current = null;
			}
		}
		function handleTouchMoveCapture(event) {
			addTargetEventListenerOnce(event, handleTouchMove);
		}
		function handleTouchEnd(event) {
			if (getOutsidePressEvent() !== "sloppy" || !touchStateRef.current || isEventWithinOwnElements(event)) return;
			if (touchStateRef.current.dismissOnTouchEnd) closeOnPressOutside(event);
			cancelDismissOnEndTimeout.clear();
			touchStateRef.current = null;
		}
		function handleTouchEndCapture(event) {
			addTargetEventListenerOnce(event, handleTouchEnd);
		}
		function recordPressLayer(event) {
			if (isEventTargetWithin(event, store.select("positionerElement"))) pressLayers.set(event, Math.max(pressLayers.get(event) ?? 0, layer));
		}
		const unsubscribe = mergeCleanups(addEventListener(doc, "pointerdown", recordPressLayer, true), addEventListener(doc, "mousedown", recordPressLayer, true), addEventListener(doc, "click", recordPressLayer, true), addEventListener(doc, "touchmove", recordPressLayer, {
			capture: true,
			passive: true
		}), addEventListener(doc, "touchend", recordPressLayer, {
			capture: true,
			passive: true
		}), escapeKey$1 && mergeCleanups(addEventListener(doc, "keydown", (event) => {
			if (!escapeKeyBubbles) escapeLayers.set(event, Math.max(escapeLayers.get(event) ?? 0, layer));
		}, true), addEventListener(doc, "keydown", (event) => {
			if (layer >= (escapeLayers.get(event) ?? 0)) closeOnEscapeKeyDown(event);
		}), addEventListener(doc, "compositionend", handleCompositionEnd)), addEventListener(doc, "click", closeOnPressOutsideCapture, true), addEventListener(doc, "pointerdown", closeOnPressOutsideCapture, true), addEventListener(doc, "pointerup", handlePressEndCapture, true), addEventListener(doc, "pointercancel", handlePressEndCapture, true), addEventListener(doc, "mousedown", closeOnPressOutsideCapture, true), addEventListener(doc, "mouseup", handlePressEndCapture, true), addEventListener(doc, "touchstart", handleTouchStartCapture, {
			capture: true,
			passive: true
		}), addEventListener(doc, "touchmove", handleTouchMoveCapture, {
			capture: true,
			passive: true
		}), addEventListener(doc, "touchend", handleTouchEndCapture, {
			capture: true,
			passive: true
		}));
		return () => {
			unsubscribe();
			preventedPressSuppressionTimeout.clear();
			resetPressStartState();
			suppressNextOutsideClickRef.current = false;
		};
	}, [
		storeContext,
		positionerElement,
		escapeKey$1,
		outsidePress$1,
		open,
		enabled,
		escapeKeyBubbles,
		outsidePressBubbles,
		closeOnEscapeKeyDown,
		layer,
		clearInsideReactTree,
		getOutsidePressEventProp,
		isEventWithinOwnElements,
		tree,
		store,
		cancelDismissOnEndTimeout,
		compositionTimeout
	]);
	const reference = import_react.useMemo(() => ({
		onKeyDown: closeOnEscapeKeyDown,
		onPointerDown: closeOnReferencePress,
		onClick: closeOnReferencePress
	}), [closeOnEscapeKeyDown, closeOnReferencePress]);
	const floating = import_react.useMemo(() => ({
		onKeyDown: closeOnEscapeKeyDown,
		onPointerDown: markInsidePressStartPrevented,
		onMouseDown: markInsidePressStartPrevented,
		onClickCapture: markInsideReactTree,
		onMouseDownCapture(event) {
			markInsideReactTree();
			markPressStartedInsideReactTree(event);
		},
		onPointerDownCapture(event) {
			markInsideReactTree();
			markPressStartedInsideReactTree(event);
		},
		onMouseUpCapture: markInsideReactTree,
		onTouchEndCapture: markInsideReactTree,
		onTouchMoveCapture: markInsideReactTree
	}), [
		closeOnEscapeKeyDown,
		markInsideReactTree,
		markPressStartedInsideReactTree,
		markInsidePressStartPrevented
	]);
	return import_react.useMemo(() => enabled ? {
		reference,
		floating,
		trigger: reference
	} : {}, [
		enabled,
		reference,
		floating
	]);
}
// node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var FOCUSABLE_POPUP_PROPS = {
	tabIndex: -1,
	[FOCUSABLE_ATTRIBUTE]: ""
};
/**
* Returns the default `initialFocus` resolver for a popup. When opened by touch it focuses the
* popup element itself to prevent the virtual keyboard from opening (required for Android
* specifically; iOS handles this automatically). Otherwise it falls back to the default behavior.
*/
function createDefaultInitialFocus(popupRef) {
	return (interactionType) => interactionType === "touch" ? popupRef.current : true;
}
function syncTriggerCount(store) {
	if (store.select("open")) store.set("triggerCount", store.context.triggerElements.size);
}
/**
* Returns a stable callback ref that registers/unregisters the trigger element in the store.
*
* Stable so a downstream ref merger that retains the callback it was first given still reaches the
* trigger's current store. The registration is tracked as a `(store, id, element)` triple, so
* unregistering targets the store the element was actually registered in.
*
* Since the callback never changes, the caller must re-run it from a layout effect keyed on
* `[store, id]` to migrate an already-registered element. That effect is also what registers the
* element in the first place when `id` only resolves after the first commit (React 17's `useId`
* fallback), because the register call made while the id is still `undefined` does nothing.
*
* @param id Id of the trigger.
* @param store The Store instance where the trigger should be registered.
*/
function useTriggerRegistration(id, store) {
	const registrationRef = import_react.useRef(null);
	return useStableCallback((element) => {
		const registration = registrationRef.current;
		if (registration !== null) {
			if (registration.element === element && registration.store === store && registration.id === id) return;
			registrationRef.current = null;
			const registeredStore = registration.store;
			if (registeredStore.context.triggerElements.getById(registration.id) === registration.element) {
				registeredStore.context.triggerElements.delete(registration.id);
				syncTriggerCount(registeredStore);
			}
		}
		if (element !== null && id !== void 0) {
			registrationRef.current = {
				store,
				id,
				element
			};
			store.context.triggerElements.add(id, element);
			syncTriggerCount(store);
		}
	});
}
/**
* Sets up trigger data forwarding to the store.
*
* @param triggerId Id of the trigger.
* @param triggerElementRef Ref for the trigger DOM element.
* @param store The Store instance managing the popup state.
* @param stateUpdates An object with state updates to apply when the trigger is active.
*/
function useTriggerDataForwarding(triggerId, triggerElementRef, store, stateUpdates) {
	const isMountedByThisTrigger = store.useState("isMountedByTrigger", triggerId);
	const baseRegisterTrigger = useTriggerRegistration(triggerId, store);
	const applyTriggerData = useStableCallback((element) => {
		const open = store.select("open");
		const activeTriggerId = store.select("activeTriggerId");
		if (activeTriggerId === triggerId) {
			const changes = {
				activeTriggerElement: element,
				...open ? stateUpdates : null
			};
			store.update(changes);
			return;
		}
		if (activeTriggerId == null && open && !store.state.openedWithoutTrigger) {
			const changes = {
				activeTriggerId: triggerId ?? null,
				activeTriggerElement: element,
				...stateUpdates
			};
			store.update(changes);
		}
	});
	const registerTrigger = useStableCallback((element) => {
		baseRegisterTrigger(element);
		if (element) applyTriggerData(element);
	});
	useIsoLayoutEffect(() => {
		registerTrigger(triggerElementRef.current);
		return () => registerTrigger(null);
	}, [
		registerTrigger,
		triggerElementRef,
		store,
		triggerId
	]);
	useIsoLayoutEffect(() => {
		if (isMountedByThisTrigger) {
			const changes = {
				activeTriggerElement: triggerElementRef.current,
				...stateUpdates
			};
			store.update(changes);
		}
	}, [
		isMountedByThisTrigger,
		store,
		triggerElementRef,
		...Object.values(stateUpdates)
	]);
	return {
		registerTrigger,
		isMountedByThisTrigger
	};
}
function usePopupInteractionProps(store, statePart) {
	store.useSyncedValues(statePart);
	useIsoLayoutEffect(() => () => {
		store.update({
			activeTriggerProps: EMPTY_OBJECT,
			inactiveTriggerProps: EMPTY_OBJECT,
			popupProps: EMPTY_OBJECT
		});
	}, [store]);
}
// node_modules/@base-ui/utils/fastHooks.mjs
var hooks = [];
var currentInstance = void 0;
function getInstance() {
	return currentInstance;
}
function register(hook) {
	hooks.push(hook);
}
/**
* Wraps a component function to enable performance optimizations for internal hooks.
*
* **Performance Optimization:**
* Components wrapped with `fastComponent` have access to a shared "instance" context that enables
* specialized hook implementations to batch operations and reduce overhead. The wrapper creates a
* stable instance object that persists across renders, sets it as the current context, calls
* registered hooks before and after rendering, then clears the context. The primary benefit is
* with `useStore`, where multiple store subscriptions within the same component are collapsed into
* a single `useSyncExternalStore` subscription per store, significantly reducing re-render overhead.
* This optimization is only active on React 19+; on earlier versions `useStore` falls back to a
* separate subscription per call.
*
* **Requirements:**
* - The component function should follow standard React component patterns
* - `useStore` calls must keep a stable order and count across renders, as batched hooks are
*   matched by call index
* - Do not rely on the instance context outside of specialized hooks
*
* @param fn - The component function to wrap
* @returns A wrapped component with the same signature as the input function
*
* @example
* ```tsx
* // Wrapping a component to enable optimized useStore batching
* export const TooltipRoot = fastComponent(function TooltipRoot(props) {
*   // These useStore calls share a single subscription
*   const open = useStore(store, (state) => state.open);
*   const disabled = useStore(store, (state) => state.disabled);
*   const value = useStore(store, (state) => state.value);
*   // ...
* });
* ```
*/
function fastComponent(fn) {
	const FastComponent = (props, forwardedRef) => {
		const instance = useRefWithInit(createInstance).current;
		let result;
		try {
			currentInstance = instance;
			for (const hook of hooks) hook.before(instance);
			result = fn(props, forwardedRef);
			for (const hook of hooks) hook.after(instance);
			instance.didInitialize = true;
		} finally {
			currentInstance = void 0;
		}
		return result;
	};
	FastComponent.displayName = fn.displayName || fn.name;
	return FastComponent;
}
/**
* Wraps a component function with ref forwarding to enable performance optimizations for internal hooks.
*
* This is a convenience wrapper that combines `fastComponent` with `React.forwardRef`, enabling
* both performance optimizations and proper ref forwarding. See `fastComponent` for details on
* the performance benefits.
*
* @param fn - The component function that accepts props and a forwarded ref
* @returns A wrapped component with ref forwarding enabled
*
* @example
* ```tsx
* // Wrapping a component with ref forwarding and optimized hooks
* export const TooltipTrigger = fastComponentRef(function TooltipTrigger(
*   props,
*   forwardedRef
* ) {
*   const store = useContext(TooltipContext);
*   const open = useStore(store, (state) => state.open);
*   // ... component logic with ref
*   return <button ref={forwardedRef} {...props} />;
* });
* ```
*/
function fastComponentRef(fn) {
	return /*#__PURE__*/ import_react.forwardRef(fastComponent(fn));
}
function createInstance() {
	return { didInitialize: false };
}
// node_modules/@base-ui/utils/store/useStore.mjs
var useStoreImplementation = isReactVersionAtLeast(19) ? useStoreFast : useStoreLegacy;
function useStore(store, selector, a1, a2, a3) {
	return useStoreImplementation(store, selector, a1, a2, a3);
}
function useStoreR19(store, selector, a1, a2, a3) {
	const getSelection = import_react.useCallback(() => selector(store.getSnapshot(), a1, a2, a3), [
		store,
		selector,
		a1,
		a2,
		a3
	]);
	return (0, import_shim.useSyncExternalStore)(store.subscribe, getSelection, getSelection);
}
register({
	before(instance) {
		instance.syncIndex = 0;
		if (!instance.didInitialize) {
			instance.syncTick = 1;
			instance.syncHooks = [];
			instance.didChangeStore = true;
			instance.getSnapshot = () => {
				let didChange = false;
				for (let i = 0; i < instance.syncHooks.length; i += 1) {
					const hook = instance.syncHooks[i];
					const value = hook.selector(hook.store.state, hook.a1, hook.a2, hook.a3);
					if (!Object.is(hook.value, value)) {
						didChange = true;
						hook.value = value;
					}
				}
				if (didChange) instance.syncTick += 1;
				return instance.syncTick;
			};
		}
	},
	after(instance) {
		if (instance.syncHooks.length > 0) {
			if (instance.didChangeStore) {
				instance.didChangeStore = false;
				instance.subscribe = (onStoreChange) => {
					const stores = /* @__PURE__ */ new Set();
					for (const hook of instance.syncHooks) stores.add(hook.store);
					const unsubscribes = [];
					for (const store of stores) unsubscribes.push(store.subscribe(onStoreChange));
					return () => {
						for (const unsubscribe of unsubscribes) unsubscribe();
					};
				};
			}
			(0, import_shim.useSyncExternalStore)(instance.subscribe, instance.getSnapshot, instance.getSnapshot);
		}
	}
});
function useStoreFast(store, selector, a1, a2, a3) {
	const instance = getInstance();
	if (!instance) return useStoreR19(store, selector, a1, a2, a3);
	const index = instance.syncIndex;
	instance.syncIndex += 1;
	let hook;
	if (!instance.didInitialize) {
		hook = {
			store,
			selector,
			a1,
			a2,
			a3,
			value: selector(store.getSnapshot(), a1, a2, a3)
		};
		instance.syncHooks.push(hook);
	} else {
		hook = instance.syncHooks[index];
		if (hook.store !== store || hook.selector !== selector || !Object.is(hook.a1, a1) || !Object.is(hook.a2, a2) || !Object.is(hook.a3, a3)) {
			if (hook.store !== store) instance.didChangeStore = true;
			hook.store = store;
			hook.selector = selector;
			hook.a1 = a1;
			hook.a2 = a2;
			hook.a3 = a3;
			hook.value = selector(store.getSnapshot(), a1, a2, a3);
		}
	}
	return hook.value;
}
function useStoreLegacy(store, selector, a1, a2, a3) {
	return (0, import_with_selector.useSyncExternalStoreWithSelector)(store.subscribe, store.getSnapshot, store.getSnapshot, (state) => selector(state, a1, a2, a3));
}
// node_modules/@base-ui/utils/store/Store.mjs
/**
* A data store implementation that allows subscribing to state changes and updating the state.
* It uses an observer pattern to notify subscribers when the state changes.
*/
var Store = class {
	/**
	* Creates a store with the given initial state, constructing the class it is called on.
	* Calling it on a generic base class (e.g. `ReactStore.create(...)`) constructs that
	* class but degrades the inferred instance type to `Store`; use `new` there instead.
	*/
	static create(state) {
		return new this(state);
	}
	/**
	* The current state of the store.
	* This property is updated immediately when the state changes as a result of calling {@link setState}, {@link update}, or {@link set}.
	* To subscribe to state changes, use the {@link useState} method. The value returned by {@link useState} is updated after the component renders (similarly to React's useState).
	* The values can be used directly (to avoid subscribing to the store) in effects or event handlers.
	*
	* Do not modify properties in state directly. Instead, use the provided methods to ensure proper state management and listener notification.
	*/
	constructor(state) {
		this.state = state;
		this.listeners = /* @__PURE__ */ new Set();
		this.updateTick = 0;
	}
	/**
	* Registers a listener that will be called whenever the store's state changes.
	*
	* @param fn The listener function to be called on state changes.
	* @returns A function to unsubscribe the listener.
	*/
	subscribe = (fn) => {
		this.listeners.add(fn);
		return () => {
			this.listeners.delete(fn);
		};
	};
	/**
	* Returns the current state of the store.
	*/
	getSnapshot = () => {
		return this.state;
	};
	/**
	* Updates the entire store's state and notifies all registered listeners.
	*
	* @param newState The new state to set for the store.
	*/
	setState(newState) {
		if (this.state === newState) return;
		this.state = newState;
		this.updateTick += 1;
		const currentTick = this.updateTick;
		for (const listener of this.listeners) {
			if (currentTick !== this.updateTick) return;
			listener(newState);
		}
	}
	/**
	* Merges the provided changes into the current state and notifies listeners if there are changes.
	* Each value must match its state key. Pass an exact known subset rather than a broad
	* `Partial<State>`, which may contain `undefined` for required state fields.
	*
	* @param changes An object containing the changes to apply to the current state.
	*/
	update(changes) {
		for (const key in changes) if (!Object.is(this.state[key], changes[key])) {
			this.setState({
				...this.state,
				...changes
			});
			return;
		}
	}
	/**
	* Sets a specific key in the store's state to a new value and notifies listeners if the value has changed.
	*
	* @param key The key in the store's state to update.
	* @param value The new value to set for the specified key.
	*/
	set(key, value) {
		if (!Object.is(this.state[key], value)) this.setState({
			...this.state,
			[key]: value
		});
	}
	/**
	* Gives the state a new reference and updates all registered listeners.
	*/
	notifyAll() {
		const newState = { ...this.state };
		this.setState(newState);
	}
	use(selector, a1, a2, a3) {
		return useStore(this, selector, a1, a2, a3);
	}
};
// node_modules/@base-ui/utils/store/ReactStore.mjs
/**
* A Store that supports controlled state keys, non-reactive values and provides utility methods for React.
*/
var ReactStore = class extends Store {
	/**
	* Creates a new ReactStore instance.
	*
	* @param state Initial state of the store.
	* @param context Non-reactive context values.
	* @param selectors Optional selectors for use with `useState`.
	*/
	constructor(state, context = {}, selectors) {
		super(state);
		this.context = context;
		this.selectors = selectors;
	}
	/**
	* Non-reactive values such as refs, callbacks, etc.
	*/
	/**
	* Synchronizes a single external value into the store.
	*
	* Note that the while the value in `state` is updated immediately, the value returned
	* by `useState` is updated before the next render (similarly to React's `useState`).
	*/
	useSyncedValue(key, value) {
		import_react.useDebugValue(key);
		const store = this;
		useIsoLayoutEffect(() => {
			if (store.state[key] !== value) store.set(key, value);
		}, [
			store,
			key,
			value
		]);
	}
	/**
	* Synchronizes a single external value into the store and
	* cleans it up (sets to `undefined`) on unmount.
	*
	* Note that the while the value in `state` is updated immediately, the value returned
	* by `useState` is updated before the next render (similarly to React's `useState`).
	*/
	useSyncedValueWithCleanup(key, value) {
		const store = this;
		useIsoLayoutEffect(() => {
			if (store.state[key] !== value) store.set(key, value);
			return () => {
				store.set(key, void 0);
			};
		}, [
			store,
			key,
			value
		]);
	}
	/**
	* Synchronizes multiple external values into the store.
	* Each value must match its state key. Pass an exact known subset rather than a broad
	* `Partial<State>`, which may contain `undefined` for required state fields.
	*
	* Note that the while the values in `state` are updated immediately, the values returned
	* by `useState` are updated before the next render (similarly to React's `useState`).
	*
	* @param statePart An exact subset of state fields to synchronize. Unknown keys are not accepted.
	*/
	useSyncedValues(statePart) {
		const store = this;
		useIsoLayoutEffect(() => {
			store.update(statePart);
		}, [store, ...Object.values(statePart)]);
	}
	/**
	* Registers a controllable prop pair (`controlled`, `defaultValue`) for a specific key. If `controlled`
	* is non-undefined, the store's state at `key` is updated to match `controlled`.
	*/
	useControlledProp(key, controlled) {
		import_react.useDebugValue(key);
		const store = this;
		const isControlled = controlled !== void 0;
		useIsoLayoutEffect(() => {
			if (isControlled && !Object.is(store.state[key], controlled)) store.setState({
				...store.state,
				[key]: controlled
			});
		}, [
			store,
			key,
			controlled,
			isControlled
		]);
	}
	/** Gets the current value from the store using a selector with the provided key.
	*
	* @param key Key of the selector to use.
	*/
	select(key, a1, a2, a3) {
		return (0, this.selectors[key])(this.state, a1, a2, a3);
	}
	/**
	* Returns a value from the store's state using a selector function.
	* Used to subscribe to specific parts of the state.
	* This methods causes a rerender whenever the selected state changes.
	*
	* @param key Key of the selector to use.
	*/
	useState(key, a1, a2, a3) {
		import_react.useDebugValue(key);
		return useStore(this, this.selectors[key], a1, a2, a3);
	}
	/**
	* Wraps a function with `useStableCallback` to ensure it has a stable reference
	* and assigns it to the context.
	*
	* @param key Key of the event callback. Must be a function in the context.
	* @param fn Function to assign.
	*/
	useContextCallback(key, fn) {
		import_react.useDebugValue(key);
		const stableFunction = useStableCallback(fn ?? NOOP);
		this.context[key] = stableFunction;
	}
	/**
	* Returns a stable setter function for a specific key in the store's state.
	* It's commonly used to pass as a ref callback to React elements.
	*
	* @param key Key of the state to set.
	*/
	useStateSetter(key) {
		const ref = import_react.useRef(void 0);
		if (ref.current === void 0) ref.current = (value) => {
			this.set(key, value);
		};
		return ref.current;
	}
	/**
	* Observes changes derived from the store's selectors and calls the listener when the selected value changes.
	*
	* @param key Key of the selector to observe.
	* @param listener Listener function called when the selector result changes.
	*/
	observe(selector, listener) {
		let selectFn;
		if (typeof selector === "function") selectFn = selector;
		else selectFn = this.selectors[selector];
		let prevValue = selectFn(this.state);
		listener(prevValue, prevValue, this);
		return this.subscribe((nextState) => {
			const nextValue = selectFn(nextState);
			if (!Object.is(prevValue, nextValue)) {
				const oldValue = prevValue;
				prevValue = nextValue;
				listener(nextValue, oldValue, this);
			}
		});
	}
};
// node_modules/@base-ui/react/utils/popups/createEventEmitter.mjs
/**
* An event emitter whose events and payloads are listed in `EventMap`.
*/
function createEventEmitter() {
	const map = /* @__PURE__ */ new Map();
	return {
		emit(event, data) {
			map.get(event)?.forEach((listener) => listener(data));
		},
		on(event, listener) {
			if (!map.has(event)) map.set(event, /* @__PURE__ */ new Set());
			map.get(event).add(listener);
		},
		off(event, listener) {
			map.get(event)?.delete(listener);
		}
	};
}
// node_modules/@base-ui/react/utils/popups/floating-root/dispatchOpenChange.mjs
/**
* Tells a popup's interaction hooks about an accepted open change: records the event that opened
* it, then emits `openchange`.
*
* @param context The context of the interaction hooks' store.
* @param open Whether the popup is open before the change.
* @param newOpen Whether the popup is open after the change.
* @param eventDetails Details about the event that caused the change.
* @param triggerChanged Whether the change moves the open popup to another trigger.
*/
function dispatchOpenChange(context, open, newOpen, eventDetails, triggerChanged = false) {
	const event = eventDetails.event;
	if (!newOpen || !open || triggerChanged || event != null && isClickLikeEvent(event)) context.openEvent = newOpen ? event : void 0;
	const details = {
		open: newOpen,
		reason: eventDetails.reason,
		nativeEvent: event,
		triggerElement: eventDetails.trigger
	};
	context.events.emit("openChange", details);
}
// node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
/**
* Data structure to keep track of popup trigger elements by their IDs.
*
* Element lookups iterate the id map rather than maintaining a parallel Set. Registration is O(1),
* while `hasElement` and `hasMatchingElement` are linear in the number of triggers.
*/
var PopupTriggerMap = class {
	idMap = /* @__PURE__ */ new Map();
	/**
	* Adds a trigger element with the given ID.
	*
	* Note: The provided element is assumed to not be registered under multiple IDs.
	*/
	add(id, element) {
		this.idMap.set(id, element);
	}
	/**
	* Removes the trigger element with the given ID.
	*/
	delete(id) {
		this.idMap.delete(id);
	}
	/**
	* Whether the given element is registered as a trigger.
	*/
	hasElement(element) {
		for (const registered of this.idMap.values()) if (registered === element) return true;
		return false;
	}
	/**
	* Whether there is a registered trigger element matching the given predicate.
	*/
	hasMatchingElement(predicate) {
		for (const element of this.idMap.values()) if (predicate(element)) return true;
		return false;
	}
	/**
	* Returns the trigger element associated with the given ID, or undefined if no such element exists.
	*/
	getById(id) {
		return this.idMap.get(id);
	}
	/**
	* Returns an iterable of all registered trigger entries, where each entry is a tuple of [id, element].
	*/
	entries() {
		return this.idMap.entries();
	}
	/**
	* Returns an iterable of all registered trigger elements.
	*/
	elements() {
		return this.idMap.values();
	}
	/**
	* Returns the number of registered trigger elements.
	*/
	get size() {
		return this.idMap.size;
	}
};
// node_modules/@base-ui/react/utils/popups/store.mjs
/**
* State common to all popup stores.
*/
function createInitialPopupStoreState(defaultPopupId) {
	return {
		open: false,
		openProp: void 0,
		mounted: false,
		transitionStatus: void 0,
		defaultPopupId,
		triggerCount: 0,
		popupTree: null,
		popupNodeId: void 0,
		popupParentNodeId: null,
		preventUnmountingOnClose: false,
		payload: void 0,
		activeTriggerId: null,
		activeTriggerElement: null,
		anchorElement: null,
		openedWithoutTrigger: false,
		openChangeReason: null,
		triggerIdProp: void 0,
		popupElement: null,
		positionerElement: null,
		anchorOverride: null,
		activeTriggerProps: EMPTY_OBJECT,
		inactiveTriggerProps: EMPTY_OBJECT,
		popupProps: EMPTY_OBJECT
	};
}
/**
* Creates the context every popup store starts with, including what the interaction hooks share.
*/
function createPopupStoreContext() {
	return {
		popupRef: /*#__PURE__*/ import_react.createRef(),
		triggerElements: new PopupTriggerMap(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		events: createEventEmitter()
	};
}
var activeTriggerIdSelector = (state) => state.triggerIdProp ?? state.activeTriggerId;
var openSelector = (state) => state.openProp ?? state.open;
var activeTriggerElementSelector = (state) => state.mounted ? state.activeTriggerElement : null;
var popupIdSelector = (state) => {
	return (state.popupElement?.id ?? state.defaultPopupId) || void 0;
};
function triggerOwnsOpenPopup(state, triggerId) {
	return triggerId !== void 0 && openSelector(state) && activeTriggerIdSelector(state) === triggerId;
}
function triggerOwnsOpenPopupOrIsOnlyTrigger(state, triggerId) {
	if (triggerOwnsOpenPopup(state, triggerId)) return true;
	return triggerId !== void 0 && openSelector(state) && activeTriggerIdSelector(state) == null && !state.openedWithoutTrigger && state.triggerCount === 1;
}
var popupStoreSelectors = {
	open: openSelector,
	mounted: (state) => state.mounted,
	transitionStatus: (state) => openSelector(state) && !state.mounted ? "starting" : state.transitionStatus,
	triggerCount: (state) => state.triggerCount,
	popupTree: (state) => state.popupTree,
	popupNodeId: (state) => state.popupNodeId,
	popupParentNodeId: (state) => state.popupParentNodeId,
	preventUnmountingOnClose: (state) => state.preventUnmountingOnClose,
	payload: (state) => state.payload,
	activeTriggerId: activeTriggerIdSelector,
	activeTriggerElement: activeTriggerElementSelector,
	popupId: popupIdSelector,
	/**
	* Whether the trigger with the given ID was used to open the popup.
	*/
	isTriggerActive: (state, triggerId) => triggerId !== void 0 && activeTriggerIdSelector(state) === triggerId,
	/**
	* Whether the popup is open and was activated by a trigger with the given ID.
	*/
	isOpenedByTrigger: triggerOwnsOpenPopup,
	/**
	* Whether the popup is mounted and was activated by a trigger with the given ID.
	*/
	isMountedByTrigger: (state, triggerId) => triggerId !== void 0 && activeTriggerIdSelector(state) === triggerId && state.mounted,
	triggerProps: (state, isActive) => isActive ? state.activeTriggerProps : state.inactiveTriggerProps,
	/**
	* Popup id for the trigger that currently owns the open popup.
	*/
	triggerPopupId: (state, triggerId) => triggerOwnsOpenPopupOrIsOnlyTrigger(state, triggerId) ? popupIdSelector(state) : void 0,
	popupProps: (state) => state.popupProps,
	popupElement: (state) => state.popupElement,
	positionerElement: (state) => openSelector(state) && !state.mounted ? null : state.positionerElement,
	defaultPopupId: (state) => state.defaultPopupId,
	anchorElement: (state) => state.anchorElement,
	anchor: (state) => state.anchorOverride ?? activeTriggerElementSelector(state)
};
/**
* Applies what follows from a change of the trigger the popup is anchored to: the trigger is
* remembered as the anchor element, and an anchor override that followed the old trigger follows
* the new one.
*/
function syncAnchorState(previous, next) {
	const previousAnchor = activeTriggerElementSelector(previous);
	const nextAnchor = activeTriggerElementSelector(next);
	if (previousAnchor === nextAnchor) return next;
	const followsAnchor = next.anchorOverride === previous.anchorOverride && previous.anchorOverride === previousAnchor;
	return {
		...next,
		anchorElement: nextAnchor ?? next.anchorElement,
		anchorOverride: followsAnchor ? nextAnchor : next.anchorOverride
	};
}
function createPopupOpenState(state, open, trigger, preventUnmountOnClose) {
	const preventUnmountingOnClose = !open && (state.preventUnmountingOnClose || preventUnmountOnClose);
	const triggerId = trigger?.id ?? null;
	let activeTriggerId = activeTriggerIdSelector(state);
	let activeTriggerElement = state.activeTriggerElement;
	if (open || triggerId && trigger !== state.activeTriggerElement) {
		activeTriggerId = triggerId;
		activeTriggerElement = trigger ?? null;
	}
	return {
		open,
		preventUnmountingOnClose,
		activeTriggerId,
		activeTriggerElement,
		openedWithoutTrigger: open ? trigger == null : state.openedWithoutTrigger
	};
}
/**
* The change event details a popup passes to `onOpenChange`.
*/
/**
* State a popup store commits along with an accepted open change, on top of the open state that
* every popup commits.
*/
/**
* State a popup store resets once its popup unmounts, on top of the fields every popup resets.
*/
/**
* The store of a popup Root. It holds the state every popup shares and runs every open change in
* the same order:
*
* 1. A close request while the popup is closed is dropped, and `isOpenChangeIgnored` can drop any
*    other change, before `onOpenChange` hears about it. A dropped close still cancels a pending
*    hover open.
* 2. `getCloseTrigger` can name the trigger a close request without one reports.
* 3. `preventUnmountOnClose()` is added to the event details.
* 4. `onOpenChange` is called and can cancel the change.
* 5. A cancelled change goes no further.
* 6. The interactions are notified.
* 7. `prepareOpenChange` runs the store's own side effects and returns its extra state.
* 8. One update commits the change, synchronously when `isCommittedSynchronously` says so. By
*    default only hover changes are, and a store can turn that off, as Menu does.
*
* `onOpenChange` only hears about changes that can happen. A change the store would not commit
* belongs in step 1, so it is dropped before it is reported. A controlled popup's last request
* counts as its state until the `open` prop changes, so a close after an open the parent declined
* without `cancel()` is still reported. A store can drop more in step 1 through
* `isOpenChangeIgnored`, as Menu and Combobox do.
*
* Once the popup has finished closing and unmounts, `resetOnUnmount` clears what the open session
* left behind, along with the store's own fields from `prepareUnmount`.
*
* Each popup store overrides only the steps where it differs.
*/
var BasePopupStore = class extends ReactStore {
	openSession = {};
	appliedOpenProp = this.state.openProp;
	setState(newState) {
		if (!openSelector(this.state) && openSelector(newState)) this.openSession = {};
		super.setState(this.anchorsToActiveTrigger() ? syncAnchorState(this.state, newState) : newState);
	}
	/**
	* Whether the popup anchors to the trigger that opened it. A store that keeps its anchor in
	* `anchorElement` itself turns this off.
	*/
	anchorsToActiveTrigger() {
		return true;
	}
	/**
	* Clears the anchor element and the anchor override. The trigger and positioner elements come
	* from the popup's own state, so they stay.
	*/
	clearPositioning() {
		this.update({
			anchorElement: null,
			anchorOverride: null
		});
	}
	setOpen = (nextOpen, eventDetails) => {
		const details = eventDetails;
		if (!nextOpen && !this.state.open && !this.state.openProp) {
			this.context.events.emit("droppedClose", void 0);
			return;
		}
		if (this.isOpenChangeIgnored(nextOpen, details)) return;
		if (!nextOpen && details.trigger == null) {
			const closeTrigger = this.getCloseTrigger();
			details.trigger = closeTrigger?.isConnected ? closeTrigger : void 0;
		}
		let preventUnmountOnClose = false;
		let closeSession;
		details.preventUnmountOnClose = () => {
			preventUnmountOnClose = true;
			if (closeSession === this.openSession) this.set("preventUnmountingOnClose", true);
		};
		this.context.onOpenChange?.(nextOpen, details);
		if (details.isCanceled) return;
		dispatchOpenChange(this.context, popupStoreSelectors.open(this.state), nextOpen, details, details.trigger != null && details.trigger !== this.state.activeTriggerElement);
		const extraState = this.prepareOpenChange(nextOpen, details);
		const commit = () => {
			this.update({
				...extraState,
				...createPopupOpenState(this.state, nextOpen, details.trigger, preventUnmountOnClose),
				openChangeReason: details.reason
			});
		};
		if (!nextOpen) closeSession = this.openSession;
		if (this.isCommittedSynchronously(details)) import_react_dom.flushSync(commit);
		else commit();
	};
	/**
	* Returns whether to drop an open change before `onOpenChange` hears about it.
	*/
	isOpenChangeIgnored(_nextOpen, _eventDetails) {
		return false;
	}
	/**
	* Returns the trigger to report for a close request that carries none: the trigger the popup is
	* open from.
	*/
	getCloseTrigger() {
		const activeTriggerId = activeTriggerIdSelector(this.state);
		if (activeTriggerId == null) return;
		return this.context.triggerElements.getById(activeTriggerId) ?? activeTriggerElementSelector(this.state);
	}
	/**
	* Runs the store's own side effects for an accepted open change and returns the state to commit
	* with it.
	*/
	prepareOpenChange(_nextOpen, _eventDetails) {
		return {};
	}
	/**
	* Applies the controlled `open` prop. A prop that matches the last request is the parent
	* accepting it, so what the request committed stays. Any other change of the prop comes from the
	* parent alone: it drops the request and what the store keeps about it, such as why its
	* transition is instant. The prop a popup mounts with is not a change.
	*/
	applyOpenProp(openProp) {
		const changed = openProp !== this.appliedOpenProp;
		this.appliedOpenProp = openProp;
		if (openProp === void 0 || openProp === this.state.open) return;
		this.update({
			...changed ? this.prepareOpenPropChange() : void 0,
			...openProp ? void 0 : { open: false }
		});
	}
	/**
	* Returns the state to reset when the `open` prop changes the popup without a matching request.
	*/
	prepareOpenPropChange() {
		return {};
	}
	/**
	* Returns whether to commit an open change synchronously. Hover changes are, so
	* `node.getAnimations()` sees the new state.
	*/
	isCommittedSynchronously(eventDetails) {
		return eventDetails.reason === triggerHover;
	}
	/**
	* Clears what the open session left behind once the popup has finished closing and unmounted.
	*/
	resetOnUnmount() {
		const unmountState = {
			mounted: false,
			preventUnmountingOnClose: false
		};
		if (!this.state.open) {
			unmountState.activeTriggerId = null;
			unmountState.activeTriggerElement = null;
		}
		this.update({
			...this.prepareUnmount(),
			...unmountState
		});
	}
	/**
	* Runs the store's own cleanup once the popup has unmounted and returns the state to reset with
	* it.
	*/
	prepareUnmount() {
		return {};
	}
};
/**
* Whether a press comes from the keyboard or assistive technology. Those produce `detail === 0`
* clicks, while mouse-gesture clicks (including the drag-release click a menu item synthesizes)
* carry `detail >= 1`.
*/
function isKeyboardClick(reason, event) {
	return (reason === "trigger-press" || reason === "item-press") && event?.detail === 0;
}
/**
* The `instantType` of a popup that opens on press, such as a menu or a select. A keyboard press on
* the trigger or an item, an arrow-key list navigation open, and a close with Escape or arrow-key
* list navigation skip the transition.
*/
function getPressPopupInstantType(nextOpen, reason, event) {
	if (isKeyboardClick(reason, event) || nextOpen && reason === "list-navigation") return "click";
	if (!nextOpen && (reason === "escape-key" || reason === "list-navigation" || reason == null)) return "dismiss";
}
/**
* Store members a detached handle-backed trigger reads or invokes for trigger registration and data
* forwarding. `set`/`update` are included only for trigger-count and trigger-data bookkeeping; on a
* detached (inert) store they are intentionally no-ops, so a write through them is not guaranteed to
* be durable. Component handle-store views Pick these from their concrete store (preserving its
* context and selectors) and add any component-specific trigger-invoked members such as `setOpen`.
*/
/**
* The subset of a popup store that trigger registration and data forwarding rely on. Narrow enough
* that an inert store can be passed while detached.
*/
// node_modules/@base-ui/react/utils/popups/tree/PopupTreeRegistry.mjs
/**
* The events shared by the popups of one popup tree.
*/
/**
* What a popup tree member shares with the other members about its interactions.
*/
/**
* What a popup tree member publishes about itself for the other members: whether it is open, its
* elements, and the interaction fields the other members read. The node holds the member's
* positioning context, written in a layout effect after the member renders, so a node the member
* no longer updates keeps the last `open` and `elements`. The interaction fields are read from the
* member's interaction store, which its interaction hooks update in place.
*/
/**
* Keeps the nodes of one popup tree, answers queries about them, and carries the tree's events.
* `PopupTree` provides it to the popups rendered inside it.
*/
var PopupTreeRegistry = class {
	/**
	* Every node registered in the tree, including members whose parent is in another family's tree.
	* Only `addNode` and `removeNode` change it.
	*/
	nodes = [];
	events = createEventEmitter();
	addNode(node) {
		this.nodes.push(node);
	}
	removeNode(node) {
		const index = this.nodes.indexOf(node);
		if (index !== -1) this.nodes.splice(index, 1);
	}
	/**
	* Returns the node with the given id.
	*/
	getNode(id) {
		return this.nodes.find((node) => node.id === id);
	}
	/**
	* Returns the descendants of a node, in tree order. With `onlyOpen`, closed descendants are left
	* out, but their own descendants are still searched.
	*/
	descendants(id, onlyOpen = true) {
		return this.nodes.filter((node) => node.parentId === id).flatMap((child) => [...!onlyOpen || child.context?.open ? [child] : [], ...this.descendants(child.id, onlyOpen)]);
	}
	/**
	* Returns the ancestors of a node, nearest first.
	*/
	ancestors(id) {
		const allAncestors = [];
		let node = this.getNode(this.getNode(id)?.parentId);
		while (node) {
			allAncestors.push(node);
			node = this.getNode(node.parentId);
		}
		return allAncestors;
	}
	/**
	* Whether an open descendant of a node keeps the dismissal its `bubbleKey` names from bubbling up
	* to it.
	*/
	hasBlockingChild(id, bubbleKey) {
		return this.descendants(id).some((child) => !child.context.rootStore.context[bubbleKey]);
	}
	/**
	* Whether the popup of a descendant of a node contains the target.
	* @param includeClosed Whether closed descendants count too. Only open ones do by default.
	* @param includeTriggers Whether a descendant's trigger counts as well as its popup.
	*/
	descendantContains(id, target, includeClosed = false, includeTriggers = false) {
		return this.descendants(id, !includeClosed).some((node) => contains(node.context?.elements.floating, target) || includeTriggers && contains(node.context?.elements.domReference, target));
	}
};
// node_modules/@base-ui/react/utils/popups/tree/PopupTree.mjs
var PopupTreeNodeContext = /*#__PURE__*/ import_react.createContext(void 0);
var PopupTreeContext = /*#__PURE__*/ import_react.createContext(null);
var usePopupParentNodeId = () => import_react.useContext(PopupTreeNodeContext) || null;
/**
* Returns the nearest popup tree, if available.
*/
var usePopupTree = () => import_react.useContext(PopupTreeContext);
/**
* Registers a node with the given id into the `PopupTree`, under the node this hook renders in.
*/
function useRegisterPopupNode(id) {
	const tree = usePopupTree();
	const parentId = usePopupParentNodeId();
	useIsoLayoutEffect(() => {
		if (!id) return;
		const node = {
			id,
			parentId
		};
		tree?.addNode(node);
		return () => {
			tree?.removeNode(node);
		};
	}, [
		tree,
		id,
		parentId
	]);
}
/**
* Provides parent node context for nested floating elements.
* @see https://floating-ui.com/docs/FloatingTree
* @internal
*/
function PopupTreeNode(props) {
	const { children, id } = props;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopupTreeNodeContext.Provider, {
		value: id,
		children
	});
}
/**
* Provides context for nested floating elements when they are not children of
* each other on the DOM.
* This is not necessary in all cases, except when there must be explicit communication between parent and child floating elements. It is necessary for:
* - The `bubbles` option in the `useDismiss()` Hook
* - Nested virtual list navigation
* - Nested floating elements that each open on hover
* - Custom communication between parent and child floating elements
* @see https://floating-ui.com/docs/FloatingTree
* @internal
*/
function PopupTree(props) {
	const { children } = props;
	const tree = useRefWithInit(() => new PopupTreeRegistry()).current;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopupTreeContext.Provider, {
		value: tree,
		children
	});
}
// node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
/**
* Keeps a popup mounted through its closing animation and unmounts it once the animation
* finishes, unless the close cycle opted out through `preventUnmountOnClose`.
* Store-agnostic: hosts sync `mounted` and `transitionStatus` wherever they need them.
*
* @returns `forceUnmount` unmounts the popup immediately. It is a no-op once the popup is already
*   unmounted, so calling it after the automatic unmount doesn't repeat the completion callback,
*   and a call while the popup is open only takes effect if a close commits in the same batch.
*/
function useUnmountAfterClose(parameters) {
	const { open, ref, preventUnmountOnClose, setPreventUnmountOnClose: setPreventUnmountOnCloseParam, onUnmount, animateInitialOpen, subscribeToAttach } = parameters;
	const setPreventUnmountOnClose = useStableCallback(setPreventUnmountOnCloseParam);
	const { mounted, setMounted, transitionStatus } = useTransitionStatus(open, false, false, animateInitialOpen);
	const preventUnmountingOnClose = open ? false : preventUnmountOnClose;
	useIsoLayoutEffect(() => {
		if (open) setPreventUnmountOnClose(false);
	}, [open, setPreventUnmountOnClose]);
	const mountedRef = import_react.useRef(mounted);
	const [unmountRequest, setUnmountRequest] = import_react.useState(0);
	const unmountRequestRef = import_react.useRef(0);
	const pendingUnmountRef = import_react.useRef(null);
	let unmountedInCommit = false;
	const unmount = () => {
		unmountedInCommit = true;
		mountedRef.current = false;
		setMounted(false);
		onUnmount();
	};
	useIsoLayoutEffect(() => {
		if (!unmountedInCommit) mountedRef.current = mounted;
		if (pendingUnmountRef.current !== null && pendingUnmountRef.current <= unmountRequest) {
			pendingUnmountRef.current = null;
			if (!open && mountedRef.current) unmount();
		}
	});
	const forceUnmount = useStableCallback(() => {
		if (!mountedRef.current) return;
		if (open) {
			unmountRequestRef.current += 1;
			pendingUnmountRef.current = unmountRequestRef.current;
			setUnmountRequest(unmountRequestRef.current);
			return;
		}
		unmount();
	});
	const waitsForClose = mounted && !open && !preventUnmountingOnClose;
	const [attachCount, setAttachCount] = import_react.useState(0);
	import_react.useEffect(() => {
		if (!waitsForClose || ref.current != null || !subscribeToAttach) return;
		const unsubscribe = subscribeToAttach(() => {
			if (ref.current != null) {
				unsubscribe();
				setAttachCount((count) => count + 1);
			}
		});
		return unsubscribe;
	}, [
		waitsForClose,
		ref,
		subscribeToAttach
	]);
	useOpenChangeComplete({
		enabled: waitsForClose,
		open,
		ref,
		restartKey: attachCount,
		onComplete() {
			if (!open) forceUnmount();
		}
	});
	return {
		mounted,
		transitionStatus,
		preventUnmountingOnClose,
		forceUnmount
	};
}
// node_modules/@base-ui/react/utils/popups/popupRoot.mjs
/**
* The props every popup Root shares.
*/
/**
* The store state a popup Root derives from its props when it creates the store.
*/
/**
* The popup store members a popup Root relies on.
*/
/**
* Runs what every popup Root does for its popup, in the order it needs: it creates the store,
* syncs the controlled props and callbacks, keeps the active trigger current, runs the open and
* close transitions, and exposes the `actionsRef` actions.
*
* @param props The props every popup Root shares.
* @param createStore Builds the store exactly once, from the state the props describe and the
*   default popup id. The store belongs to the Root, not to its handle: the handle attaches to it,
*   so swapping the handle re-attaches rather than recreating state. The props only seed it;
*   controlled props are synced after creation.
* @param options What differs between popup Roots.
* @returns The store, and the open and mounted state, payload and transition status it renders.
*/
function usePopupRoot(props, createStore, options = {}) {
	return usePopupRootWithPopupId(props, createStore, useId(), options);
}
/**
* `usePopupRoot` for a Root that supplies its own default popup id instead of a generated one.
*
* @param defaultPopupId The default popup id, or `undefined` to leave the popup without one.
*/
function usePopupRootWithPopupId(props, createStore, defaultPopupId, options) {
	const { open: openProp, defaultOpen = false, triggerId: triggerIdProp, defaultTriggerId = null } = props;
	const { closeOnActiveTriggerUnmount = false, animateInitialOpen = false, disabled = false, ownsTreeNode } = options;
	const store = usePopupRootStore((initialPopupId) => createStore({
		open: defaultOpen,
		openProp,
		activeTriggerId: defaultTriggerId,
		triggerIdProp
	}, initialPopupId), defaultPopupId, ownsTreeNode);
	const transitionOpen = usePopupRootOpenState(store, props, disabled);
	store.useControlledProp("triggerIdProp", triggerIdProp);
	const openState = store.useState("open");
	const open = !disabled && openState;
	const mounted = store.useState("mounted");
	const payload = store.useState("payload");
	useImplicitActiveTrigger(store, { closeOnActiveTriggerUnmount });
	return {
		store,
		open,
		mounted,
		payload,
		transitionStatus: usePopupRootTransitions(store, transitionOpen, props, animateInitialOpen)
	};
}
/**
* `usePopupRoot` for a popup that has a single anchor and no triggers to track, such as a Select
* or a Combobox: it leaves out the trigger props and the active trigger.
*
* @param popupRef The element whose closing animations are awaited before the popup unmounts.
*   Defaults to the store's `popupRef`.
*/
function useSingleAnchorPopupRoot(props, createStore, popupRef) {
	const { open: openProp, defaultOpen = false } = props;
	const store = usePopupRootStore((initialPopupId) => createStore({
		open: defaultOpen,
		openProp,
		activeTriggerId: null,
		triggerIdProp: void 0
	}, initialPopupId), useId());
	const open = usePopupRootOpenState(store, props, false);
	return {
		store,
		open,
		transitionStatus: usePopupRootTransitions(store, open, props, false, popupRef)
	};
}
/**
* Syncs the controlled `open` prop and the open change callbacks, and returns whether the popup
* renders as open.
*/
function usePopupRootOpenState(store, props, disabled) {
	const { open: openProp, onOpenChange, onOpenChangeComplete } = props;
	store.useControlledProp("openProp", openProp);
	store.useContextCallback("onOpenChange", onOpenChange);
	store.useContextCallback("onOpenChangeComplete", onOpenChangeComplete);
	const openState = store.useState("open");
	return !disabled && (openProp ?? openState);
}
/**
* Runs the open and close transitions and exposes the `actionsRef` actions.
*/
function usePopupRootTransitions(store, open, props, animateInitialOpen, popupRef) {
	const { forceUnmount, transitionStatus } = useOpenStateTransitions(open, store, props.open, animateInitialOpen, popupRef);
	import_react.useImperativeHandle(props.actionsRef, () => ({
		unmount: forceUnmount,
		close: () => store.setOpen(false, createChangeEventDetails(imperativeAction))
	}), [forceUnmount, store]);
	return transitionStatus;
}
/**
* Renders what a popup Root renders inside its context provider, in the order it needs:
*
* 1. The handle attachment, so its layout effect runs before its descendants' and they can call the
*    handle during the Root's initial commit.
* 2. The interactions.
* 3. `children`, called with the payload when it's a function.
*
* It's a plain function rather than a component, so it adds no fiber.
*/
function renderPopupRootChildren(parameters) {
	const { store, handle, interactions, children, payload } = parameters;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
		handle && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopupHandleAttachment, {
			handle,
			store
		}),
		interactions,
		typeof children === "function" ? children({ payload }) : children
	] });
}
/**
* The subset of a popup handle that a Root needs to bind its store to. Both the real handle classes
* and any test double satisfy it.
*/
/**
* Creates and owns a popup store on behalf of a Root part. The store is created exactly once, with
* controlled props and root state synced separately after creation. Keeps the default popup id and
* the popup's place in the popup tree current, and returns the store.
*
* @param createStore Factory that builds the store. Called exactly once, receiving the default
* popup id resolved on the first render.
* @param defaultPopupId The default popup id, or `undefined` to leave the popup without one.
* @param ownsTreeNode Whether the Root creates the id of the popup's node in the popup tree.
*/
function usePopupRootStore(createStore, defaultPopupId, ownsTreeNode) {
	const popupTree = usePopupTree();
	const popupParentNodeId = usePopupParentNodeId();
	const generatedNodeId = useId();
	const popupNodeId = ownsTreeNode ? generatedNodeId : void 0;
	const store = useRefWithInit(() => {
		const createdStore = createStore(defaultPopupId);
		createdStore.update({
			popupTree,
			popupNodeId,
			popupParentNodeId
		});
		return createdStore;
	}).current;
	store.useSyncedValue("defaultPopupId", defaultPopupId);
	store.useSyncedValues({
		popupTree,
		popupNodeId,
		popupParentNodeId
	});
	return store;
}
/**
* Attaches a Root's store to a handle for this component's committed lifetime. Rendered before the
* Root's interactions and user children so its layout effect runs before descendant layout
* effects. This lets descendants call the handle during the Root's initial commit without attaching
* during render, which would leak suspended or abandoned stores. Store subscribers are notified by
* `attachStore` in this ordinary layout phase, where React permits synchronous updates.
*
* Rendered only when a handle is present so handle-less Roots avoid mounting an extra fiber and
* layout effect.
*/
function PopupHandleAttachment({ handle, store }) {
	useIsoLayoutEffect(() => {
		return handle.attachStore(store);
	}, [handle, store]);
	return null;
}
/**
* Keeps trigger registration state synchronized while the popup is open.
*
* When a popup opens without an explicit trigger id and exactly one trigger is registered, that
* trigger is claimed as the active trigger, unless the open request deliberately carried no trigger
* (`openedWithoutTrigger`). When the active trigger id is still registered but its
* element changed, the active element is refreshed. When the active trigger id is missing from the
* registry but the same element is still registered under a different id (e.g. the rendered trigger
* carries its own DOM `id` that differs from Base UI's internal trigger id), the active id is
* reassociated to the registered id instead of being treated as lost. When the active trigger
* unregisters, the default path preserves existing ownership so non-closing popup families do not
* silently claim a different trigger while staying open.
*
* If `closeOnActiveTriggerUnmount` is enabled, unregistering a previously resolved active trigger
* requests a close after a microtask so a same-tick replacement trigger with the same id can
* register first. An active trigger id that has not matched a registered trigger yet is treated as
* pending and does not request a close.
*
* This should be called on the Root part.
*
* @param store The Store instance managing the popup state.
* @param options Options for active trigger unmount behavior.
*/
function useImplicitActiveTrigger(store, options = {}) {
	const { closeOnActiveTriggerUnmount = false } = options;
	const resolvedActiveTriggerIdRef = import_react.useRef(null);
	const open = store.useState("open");
	useIsoLayoutEffect(() => {
		if (!open) {
			resolvedActiveTriggerIdRef.current = null;
			store.set("triggerCount", 0);
			store.set("openedWithoutTrigger", false);
			return;
		}
		const triggerCount = store.context.triggerElements.size;
		const stateUpdates = { triggerCount };
		const currentActiveTriggerId = store.select("activeTriggerId");
		let lostActiveTriggerId = null;
		if (currentActiveTriggerId) {
			const activeTriggerElement = store.context.triggerElements.getById(currentActiveTriggerId);
			if (!activeTriggerElement) {
				for (const [triggerId, triggerElement] of store.context.triggerElements.entries()) if (triggerElement === store.state.activeTriggerElement) {
					stateUpdates.activeTriggerId = triggerId;
					stateUpdates.activeTriggerElement = triggerElement;
					resolvedActiveTriggerIdRef.current = triggerId;
					break;
				}
				if (stateUpdates.activeTriggerId === void 0) {
					if (resolvedActiveTriggerIdRef.current === currentActiveTriggerId) lostActiveTriggerId = currentActiveTriggerId;
					else resolvedActiveTriggerIdRef.current = null;
				}
			} else {
				resolvedActiveTriggerIdRef.current = currentActiveTriggerId;
				if (activeTriggerElement !== store.state.activeTriggerElement) stateUpdates.activeTriggerElement = activeTriggerElement;
			}
		} else resolvedActiveTriggerIdRef.current = null;
		if (!lostActiveTriggerId && !currentActiveTriggerId && !store.state.openedWithoutTrigger && triggerCount === 1) {
			const iteratorResult = store.context.triggerElements.entries().next();
			if (!iteratorResult.done) {
				const [implicitTriggerId, implicitTriggerElement] = iteratorResult.value;
				stateUpdates.activeTriggerId = implicitTriggerId;
				stateUpdates.activeTriggerElement = implicitTriggerElement;
				resolvedActiveTriggerIdRef.current = implicitTriggerId;
			}
		}
		store.update(stateUpdates);
		if (lostActiveTriggerId) {
			if (closeOnActiveTriggerUnmount) queueMicrotask(() => {
				if (store.select("open") && store.select("activeTriggerId") === lostActiveTriggerId && !store.context.triggerElements.getById(lostActiveTriggerId)) {
					const eventDetails = createChangeEventDetails(none);
					store.setOpen(false, eventDetails);
					if (!eventDetails.isCanceled) store.update({
						activeTriggerId: null,
						activeTriggerElement: null
					});
				}
			});
		}
	}, [
		open,
		store,
		store.useState("triggerCount"),
		store.useState("activeTriggerId"),
		store.useState("activeTriggerElement"),
		closeOnActiveTriggerUnmount
	]);
}
/**
* Manages the mounted state of the popup.
* Sets up the transition status listeners and handles unmounting when needed.
* Updates the `mounted`, `transitionStatus`, and `preventUnmountingOnClose` states in the store.
*
* @param open Whether the popup is open.
* @param store The Store instance managing the popup state. It resets its open session through
*   `resetOnUnmount` once the popup unmounts.
* @param openProp The Root's `open` prop. Pass the prop itself, not the store's `openProp`: the
*   store only receives it in a layout effect, which is a commit too late for the reset below.
* @param animateInitialOpen Whether a popup that mounts already open should still play its enter
*   transition. Defaults to `false`, so content that was open on the first render (a `defaultOpen`
*   popup on page load, SSR'd markup) appears without animating. Opt in for popups whose subtree
*   only mounts in response to something the user did, such as a submenu inside a menu popup.
* @param popupRef The element whose closing animations are awaited before unmounting.
*
* @returns The transition status, and a function to forcibly unmount the popup. That function is a
*   no-op once the popup is already unmounted, so calling it after the automatic unmount doesn't
*   repeat the completion callback.
*/
function useOpenStateTransitions(open, store, openProp, animateInitialOpen, popupRef = store.context.popupRef) {
	useIsoLayoutEffect(() => {
		store.applyOpenProp(openProp);
	}, [openProp, store]);
	const { mounted, transitionStatus, forceUnmount } = useUnmountAfterClose({
		open,
		ref: popupRef,
		subscribeToAttach: store.subscribe,
		preventUnmountOnClose: store.useState("preventUnmountingOnClose"),
		setPreventUnmountOnClose: (preventUnmountOnClose) => store.set("preventUnmountingOnClose", preventUnmountOnClose),
		animateInitialOpen,
		onUnmount() {
			store.resetOnUnmount();
			store.context.onOpenChangeComplete?.(false);
		}
	});
	useRefWithInit(() => {
		store.set("mounted", mounted);
		return null;
	});
	store.useSyncedValues({
		mounted,
		transitionStatus
	});
	return {
		forceUnmount,
		transitionStatus
	};
}
function usePopupRootSync(store, open) {
	useIsoLayoutEffect(() => {
		if (!open) store.set("openMethod", null);
	}, [open, store]);
	useIsoLayoutEffect(() => () => {
		store.set("openMethod", null);
	}, [store]);
}
// node_modules/@base-ui/react/utils/useRegisteredLabelId.mjs
function useRegisteredLabelId(props, setLabelId) {
	const id = resolveRenderedId(props, useBaseUiId(props.id)) || void 0;
	useIsoLayoutEffect(() => {
		if (id === void 0) return;
		setLabelId(id);
		return () => {
			setLabelId((currentId) => currentId === id ? void 0 : currentId);
		};
	}, [id, setLabelId]);
	return id;
}
// node_modules/@base-ui/react/utils/useStoreIdSetter.mjs
/**
* Returns a stable setter for an optional id in a store, which also accepts an updater function.
*/
function useStoreIdSetter(store, key) {
	return useStableCallback((action) => {
		const id = typeof action === "function" ? action(store.state[key]) : action;
		store.set(key, id);
	});
}
// node_modules/@base-ui/utils/visuallyHidden.mjs
var visuallyHiddenBase = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
};
var visuallyHidden = {
	...visuallyHiddenBase,
	position: "fixed",
	margin: 0,
	top: -1,
	left: 0
};
var visuallyHiddenInput = {
	...visuallyHiddenBase,
	position: "absolute"
};
var visuallyHiddenInputPinned = {
	...visuallyHidden,
	width: 0,
	height: 0,
	top: 0
};
// node_modules/@base-ui/react/utils/popups/focus/FocusGuard.mjs
/**
* @internal
*/
var FocusGuard = /*#__PURE__*/ import_react.forwardRef(function FocusGuard(props, ref) {
	const [role, setRole] = import_react.useState();
	useIsoLayoutEffect(() => {
		if (voiceOver && webkit) setRole("button");
	}, []);
	const restProps = {
		tabIndex: 0,
		role
	};
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {
		...props,
		ref,
		style: visuallyHidden,
		"aria-hidden": role ? void 0 : true,
		...restProps,
		"data-base-ui-focus-guard": ""
	});
});
// node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
/**
* Custom positioning reference element.
* @see https://floating-ui.com/docs/virtual-elements
*/
var sides = [
	"top",
	"right",
	"bottom",
	"left"
];
var min = Math.min;
var max = Math.max;
var round = Math.round;
var floor = Math.floor;
var createCoords = (v) => ({
	x: v,
	y: v
});
var oppositeSideMap = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function clamp$1(start, value, end) {
	return max(start, min(value, end));
}
function evaluate(value, param) {
	return typeof value === "function" ? value(param) : value;
}
function getSide(placement) {
	return placement.split("-")[0];
}
function getAlignment(placement) {
	return placement.split("-")[1];
}
function getOppositeAxis(axis) {
	return axis === "x" ? "y" : "x";
}
function getAxisLength(axis) {
	return axis === "y" ? "height" : "width";
}
function getSideAxis(placement) {
	const firstChar = placement[0];
	return firstChar === "t" || firstChar === "b" ? "y" : "x";
}
function getAlignmentAxis(placement) {
	return getOppositeAxis(getSideAxis(placement));
}
function getAlignmentSides(placement, rects, rtl) {
	if (rtl === void 0) rtl = false;
	const alignment = getAlignment(placement);
	const alignmentAxis = getAlignmentAxis(placement);
	const length = getAxisLength(alignmentAxis);
	let mainAlignmentSide = alignmentAxis === "x" ? alignment === (rtl ? "end" : "start") ? "right" : "left" : alignment === "start" ? "bottom" : "top";
	if (rects.reference[length] > rects.floating[length]) mainAlignmentSide = getOppositePlacement(mainAlignmentSide);
	return [mainAlignmentSide, getOppositePlacement(mainAlignmentSide)];
}
function getExpandedPlacements(placement) {
	const oppositePlacement = getOppositePlacement(placement);
	return [
		getOppositeAlignmentPlacement(placement),
		oppositePlacement,
		getOppositeAlignmentPlacement(oppositePlacement)
	];
}
function getOppositeAlignmentPlacement(placement) {
	return placement.includes("start") ? placement.replace("start", "end") : placement.replace("end", "start");
}
var lrPlacement = ["left", "right"];
var rlPlacement = ["right", "left"];
var tbPlacement = ["top", "bottom"];
var btPlacement = ["bottom", "top"];
function getSideList(side, isStart, rtl) {
	switch (side) {
		case "top":
		case "bottom":
			if (rtl) return isStart ? rlPlacement : lrPlacement;
			return isStart ? lrPlacement : rlPlacement;
		case "left":
		case "right": return isStart ? tbPlacement : btPlacement;
		default: return [];
	}
}
function getOppositeAxisPlacements(placement, flipAlignment, direction, rtl) {
	const alignment = getAlignment(placement);
	let list = getSideList(getSide(placement), direction === "start", rtl);
	if (alignment) {
		list = list.map((side) => side + "-" + alignment);
		if (flipAlignment) list = list.concat(list.map(getOppositeAlignmentPlacement));
	}
	return list;
}
function getOppositePlacement(placement) {
	const side = getSide(placement);
	return oppositeSideMap[side] + placement.slice(side.length);
}
function expandPaddingObject(padding) {
	var _padding$top, _padding$right, _padding$bottom, _padding$left;
	return {
		top: (_padding$top = padding.top) != null ? _padding$top : 0,
		right: (_padding$right = padding.right) != null ? _padding$right : 0,
		bottom: (_padding$bottom = padding.bottom) != null ? _padding$bottom : 0,
		left: (_padding$left = padding.left) != null ? _padding$left : 0
	};
}
function getPaddingObject(padding) {
	return typeof padding !== "number" ? expandPaddingObject(padding) : {
		top: padding,
		right: padding,
		bottom: padding,
		left: padding
	};
}
function rectToClientRect(rect) {
	const { x, y, width, height } = rect;
	return {
		width,
		height,
		top: y,
		left: x,
		right: x + width,
		bottom: y + height,
		x,
		y
	};
}
// node_modules/@base-ui/utils/isElementDisabled.mjs
function isElementDisabled(element) {
	return element == null || element.hasAttribute("disabled") || element.getAttribute("aria-disabled") === "true";
}
// node_modules/@base-ui/react/internals/composite/listIndex.mjs
function isDifferentGridRow(index, cols, prevRow) {
	return Math.floor(index / cols) !== prevRow;
}
function isIndexOutOfListBounds(list, index) {
	return index < 0 || index >= list.length;
}
function getMinListIndex(listRef, disabledIndices) {
	return findNonDisabledListIndex(listRef.current, { disabledIndices });
}
function getMaxListIndex(listRef, disabledIndices) {
	return findNonDisabledListIndex(listRef.current, {
		decrement: true,
		startingIndex: listRef.current.length,
		disabledIndices
	});
}
/**
* The index one arrow step moves the highlight to from `currentIndex`, or `-1` when the step
* leaves the list. `wrapped` reports a jump from one end of the list to the other.
*/
function getNextListIndex(list, currentIndex, options) {
	const { decrement, loopFocus, allowEscape, disabledIndices, minIndex, maxIndex } = options;
	const step = () => findNonDisabledListIndex(list, {
		startingIndex: currentIndex,
		decrement,
		disabledIndices
	});
	let index;
	let wrapped = false;
	if (!loopFocus) index = decrement ? Math.max(minIndex, step()) : Math.min(maxIndex, step());
	else if (decrement ? currentIndex <= minIndex : currentIndex >= maxIndex) {
		const outside = decrement ? -1 : list.length;
		if (allowEscape && currentIndex !== outside) index = -1;
		else {
			index = decrement ? maxIndex : minIndex;
			wrapped = true;
		}
	} else index = step();
	return {
		index: isIndexOutOfListBounds(list, index) ? -1 : index,
		wrapped
	};
}
function findNonDisabledListIndex(list, { startingIndex = -1, decrement, disabledIndices, amount = 1 } = {}) {
	let index = startingIndex;
	do
		index += decrement ? -amount : amount;
	while (index >= 0 && index <= list.length - 1 && isListIndexDisabled(list, index, disabledIndices));
	return index;
}
function getGridNavigatedIndex(list, { event, orientation, loopFocus, onLoop, rtl, cols, disabledIndices, minIndex, maxIndex, prevIndex, stopEvent: stop }) {
	let nextIndex = prevIndex;
	let verticalDirection;
	if (event.key === "ArrowUp") verticalDirection = "up";
	else if (event.key === "ArrowDown") verticalDirection = "down";
	if (verticalDirection) {
		const rows = [];
		const rowIndexMap = [];
		let hasRoleRow = false;
		let visibleItemCount = 0;
		{
			let currentRowEl = null;
			let currentRowIndex = -1;
			list.forEach((el, idx) => {
				if (el == null) return;
				visibleItemCount += 1;
				const rowEl = closest(el, "[role=\"row\"]");
				if (rowEl) hasRoleRow = true;
				if (rowEl !== currentRowEl || currentRowIndex === -1) {
					currentRowEl = rowEl;
					currentRowIndex += 1;
					rows[currentRowIndex] = [];
				}
				rows[currentRowIndex].push(idx);
				rowIndexMap[idx] = currentRowIndex;
			});
		}
		let hasDomRows = false;
		let inferredDomCols = 0;
		if (hasRoleRow) for (const row of rows) {
			const rowLength = row.length;
			if (rowLength > inferredDomCols) inferredDomCols = rowLength;
			if (rowLength !== cols) hasDomRows = true;
		}
		const hasVirtualizedGaps = hasDomRows && visibleItemCount < list.length;
		const verticalCols = inferredDomCols || cols;
		const navigateVertically = (direction) => {
			if (!hasDomRows || prevIndex === -1) return;
			const currentRow = rowIndexMap[prevIndex];
			if (currentRow == null) return;
			const colInRow = rows[currentRow].indexOf(prevIndex);
			const step = direction === "up" ? -1 : 1;
			for (let nextRow = currentRow + step, i = 0; i < rows.length; i += 1, nextRow += step) {
				if (nextRow < 0 || nextRow >= rows.length) {
					if (!loopFocus || hasVirtualizedGaps) return;
					nextRow = nextRow < 0 ? rows.length - 1 : 0;
					if (onLoop) {
						const clampedCol = Math.min(colInRow, rows[nextRow].length - 1);
						const returnedItemIndex = onLoop(event, prevIndex, rows[nextRow][clampedCol] ?? rows[nextRow][0]);
						nextRow = rowIndexMap[returnedItemIndex] ?? nextRow;
					}
				}
				const targetRow = rows[nextRow];
				for (let col = Math.min(colInRow, targetRow.length - 1); col >= 0; col -= 1) {
					const candidate = targetRow[col];
					if (!isListIndexDisabled(list, candidate, disabledIndices)) return candidate;
				}
			}
		};
		const navigateVerticallyWithInferredRows = (direction) => {
			if (!hasVirtualizedGaps || prevIndex === -1) return;
			const colInRow = prevIndex % verticalCols;
			const rowStep = direction === "up" ? -verticalCols : verticalCols;
			const lastRowStart = maxIndex - maxIndex % verticalCols;
			const rowCount = floor(maxIndex / verticalCols) + 1;
			for (let rowStart = prevIndex - colInRow + rowStep, i = 0; i < rowCount; i += 1, rowStart += rowStep) {
				if (rowStart < 0 || rowStart > maxIndex) {
					if (!loopFocus) return;
					rowStart = rowStart < 0 ? lastRowStart : 0;
				}
				const rowEnd = Math.min(rowStart + verticalCols - 1, maxIndex);
				for (let candidate = Math.min(rowStart + colInRow, rowEnd); candidate >= rowStart; candidate -= 1) if (!isListIndexDisabled(list, candidate, disabledIndices)) return candidate;
			}
		};
		if (stop) stopEvent(event);
		const verticalCandidate = navigateVertically(verticalDirection) ?? navigateVerticallyWithInferredRows(verticalDirection);
		if (verticalCandidate !== void 0) nextIndex = verticalCandidate;
		else if (prevIndex === -1) nextIndex = verticalDirection === "up" ? maxIndex : minIndex;
		else {
			nextIndex = findNonDisabledListIndex(list, {
				startingIndex: prevIndex,
				amount: verticalCols,
				decrement: verticalDirection === "up",
				disabledIndices
			});
			if (loopFocus) {
				if (verticalDirection === "up" && (prevIndex - verticalCols < minIndex || nextIndex < 0)) {
					const col = prevIndex % verticalCols;
					const maxCol = maxIndex % verticalCols;
					const offset = maxIndex - (maxCol - col);
					if (maxCol === col) nextIndex = maxIndex;
					else nextIndex = maxCol > col ? offset : offset - verticalCols;
					if (onLoop) nextIndex = onLoop(event, prevIndex, nextIndex);
				}
				if (verticalDirection === "down" && prevIndex + verticalCols > maxIndex) {
					nextIndex = findNonDisabledListIndex(list, {
						startingIndex: prevIndex % verticalCols - verticalCols,
						amount: verticalCols,
						disabledIndices
					});
					if (onLoop) nextIndex = onLoop(event, prevIndex, nextIndex);
				}
			}
		}
		if (isIndexOutOfListBounds(list, nextIndex)) nextIndex = prevIndex;
	}
	if (orientation === "both") {
		const prevRow = floor(prevIndex / cols);
		if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) {
			if (stop) stopEvent(event);
			if (prevIndex % cols !== cols - 1) {
				nextIndex = findNonDisabledListIndex(list, {
					startingIndex: prevIndex,
					disabledIndices
				});
				if (loopFocus && isDifferentGridRow(nextIndex, cols, prevRow)) {
					nextIndex = findNonDisabledListIndex(list, {
						startingIndex: prevIndex - prevIndex % cols - 1,
						disabledIndices
					});
					if (onLoop) nextIndex = onLoop(event, prevIndex, nextIndex);
				}
			} else if (loopFocus) {
				nextIndex = findNonDisabledListIndex(list, {
					startingIndex: prevIndex - prevIndex % cols - 1,
					disabledIndices
				});
				if (onLoop) nextIndex = onLoop(event, prevIndex, nextIndex);
			}
			if (isDifferentGridRow(nextIndex, cols, prevRow)) nextIndex = prevIndex;
		}
		if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) {
			if (stop) stopEvent(event);
			if (prevIndex % cols !== 0) {
				nextIndex = findNonDisabledListIndex(list, {
					startingIndex: prevIndex,
					decrement: true,
					disabledIndices
				});
				if (loopFocus && isDifferentGridRow(nextIndex, cols, prevRow)) {
					nextIndex = findNonDisabledListIndex(list, {
						startingIndex: prevIndex + (cols - prevIndex % cols),
						decrement: true,
						disabledIndices
					});
					if (onLoop) nextIndex = onLoop(event, prevIndex, nextIndex);
				}
			} else if (loopFocus) {
				nextIndex = findNonDisabledListIndex(list, {
					startingIndex: prevIndex + (cols - prevIndex % cols),
					decrement: true,
					disabledIndices
				});
				if (onLoop) nextIndex = onLoop(event, prevIndex, nextIndex);
			}
			if (isDifferentGridRow(nextIndex, cols, prevRow)) nextIndex = prevIndex;
		}
		const lastRow = floor(maxIndex / cols) === prevRow;
		if (isIndexOutOfListBounds(list, nextIndex)) {
			if (loopFocus && lastRow) {
				nextIndex = event.key === (rtl ? "ArrowRight" : "ArrowLeft") ? maxIndex : findNonDisabledListIndex(list, {
					startingIndex: prevIndex - prevIndex % cols - 1,
					disabledIndices
				});
				if (onLoop) nextIndex = onLoop(event, prevIndex, nextIndex);
			} else nextIndex = prevIndex;
		}
	}
	return nextIndex;
}
function isListIndexDisabled(list, index, disabledIndices, ignoreAncestorVisibility = false) {
	if (typeof disabledIndices === "function" ? disabledIndices(index) : disabledIndices?.includes(index)) return true;
	const element = list[index];
	if (!element) return false;
	if (element.matches(":disabled") || !disabledIndices && isElementDisabled(element)) return true;
	return ignoreAncestorVisibility ? element.hidden : !isElementVisible(element);
}
function isHiddenByStyles(styles) {
	return styles.visibility === "hidden" || styles.visibility === "collapse";
}
function isElementVisible(element, styles = element ? getComputedStyle$1(element) : null) {
	if (!element || !element.isConnected || !styles || isHiddenByStyles(styles)) return false;
	if (typeof element.checkVisibility === "function") return element.checkVisibility();
	return styles.display !== "none" && styles.display !== "contents";
}
// node_modules/@base-ui/react/utils/popups/focus/tabbable.mjs
var CANDIDATE_SELECTOR = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function getParentElement(element) {
	const assignedSlot = element.assignedSlot;
	if (assignedSlot) return assignedSlot;
	if (element.parentElement) return element.parentElement;
	const rootNode = element.getRootNode();
	return isShadowRoot(rootNode) ? rootNode.host : null;
}
function getDetailsSummary(details) {
	return Array.from(details.children).find((child) => getNodeName(child) === "summary");
}
function isFocusableCandidate(element) {
	const nodeName = element ? getNodeName(element) : "";
	return element != null && element.matches(CANDIDATE_SELECTOR) && (nodeName !== "summary" || element.parentElement != null && getNodeName(element.parentElement) === "details" && getDetailsSummary(element.parentElement) === element) && (nodeName !== "details" || getDetailsSummary(element) == null) && (nodeName !== "input" || element.type !== "hidden");
}
function isFocusableElement(element) {
	if (!isFocusableCandidate(element) || !element.isConnected || element.matches(":disabled")) return false;
	for (let current = element; current; current = getParentElement(current)) {
		const isAncestor = current !== element;
		const isSlot = getNodeName(current) === "slot";
		if (current.hasAttribute("inert")) return false;
		if (isAncestor && getNodeName(current) === "details" && !current.open && !contains(getDetailsSummary(current), element) || current.hasAttribute("hidden") || !isSlot && !isVisibleInTabbableTree(current, isAncestor)) return false;
	}
	return true;
}
function isVisibleInTabbableTree(element, isAncestor) {
	const styles = getComputedStyle$1(element);
	if (!isAncestor) return isElementVisible(element, styles);
	return styles.display !== "none";
}
function getTabIndex(element) {
	const tabIndex = element.tabIndex;
	if (tabIndex < 0) {
		const nodeName = getNodeName(element);
		if (nodeName === "details" || nodeName === "audio" || nodeName === "video" || isHTMLElement(element) && element.isContentEditable) return 0;
	}
	return tabIndex;
}
function getNamedRadioInput(element) {
	if (getNodeName(element) !== "input") return null;
	const input = element;
	return input.type === "radio" && input.name !== "" ? input : null;
}
function isTabbableRadio(element, candidates) {
	const input = getNamedRadioInput(element);
	if (!input) return true;
	const checkedRadio = candidates.find((candidate) => {
		const radio = getNamedRadioInput(candidate);
		return radio?.name === input.name && radio.form === input.form && radio.checked;
	});
	if (checkedRadio) return checkedRadio === input;
	return candidates.find((candidate) => {
		const radio = getNamedRadioInput(candidate);
		return radio?.name === input.name && radio.form === input.form;
	}) === input;
}
function getComposedChildren(container) {
	if (isHTMLElement(container) && getNodeName(container) === "slot") {
		const assignedElements = container.assignedElements({ flatten: true });
		if (assignedElements.length > 0) return assignedElements;
	}
	if (isHTMLElement(container) && container.shadowRoot) return Array.from(container.shadowRoot.children);
	return Array.from(container.children);
}
/**
* Appends the composed-tree descendants of `container` that pass `test` to `list`, in tree order.
*/
function appendDescendants(container, test, list) {
	getComposedChildren(container).forEach((child) => {
		if (test(child)) list.push(child);
		appendDescendants(child, test, list);
	});
}
function isTabbable(element) {
	return isFocusableElement(element) && getTabIndex(element) >= 0;
}
function focusable(container) {
	const candidates = [];
	appendDescendants(container, isFocusableCandidate, candidates);
	return candidates.filter(isFocusableElement);
}
function tabbable(container) {
	const candidates = focusable(container);
	return candidates.filter((element) => getTabIndex(element) >= 0 && isTabbableRadio(element, candidates));
}
function getTabbableIn(container, dir) {
	const list = tabbable(container);
	const len = list.length;
	if (len === 0) return;
	const active = activeElement(ownerDocument(container));
	const index = list.indexOf(active);
	return list[index === -1 ? dir === 1 ? 0 : len - 1 : index + dir];
}
function getNextTabbable(referenceElement) {
	return getTabbableIn(ownerDocument(referenceElement).body, 1) || referenceElement;
}
function getPreviousTabbable(referenceElement) {
	return getTabbableIn(ownerDocument(referenceElement).body, -1) || referenceElement;
}
function getTabbableNearElement(referenceElement, direction, exclude) {
	if (!referenceElement) return null;
	const list = [];
	appendDescendants(ownerDocument(referenceElement).body, isFocusableCandidate, list);
	const index = list.indexOf(referenceElement);
	if (index === -1) return null;
	const candidates = list.filter(isFocusableElement);
	for (let offset = 1; offset < list.length; offset += 1) {
		const element = list[(index + direction * offset + list.length) % list.length];
		if (!contains(exclude, element) && isTabbable(element) && isTabbableRadio(element, candidates)) return element;
	}
	return list[index];
}
function isOutsideEvent(event, container) {
	const containerElement = container || event.currentTarget;
	const relatedTarget = event.relatedTarget;
	return !relatedTarget || !contains(containerElement, relatedTarget);
}
function disableFocusInside(container) {
	tabbable(container).forEach((element) => {
		element.dataset.tabindex = element.getAttribute("tabindex") || "";
		element.setAttribute("tabindex", "-1");
	});
}
function enableFocusInside(container) {
	const elements = [];
	appendDescendants(container, (element) => isHTMLElement(element) && element.matches("[data-tabindex]"), elements);
	elements.forEach((element) => {
		const tabindex = element.dataset.tabindex;
		delete element.dataset.tabindex;
		if (tabindex) element.setAttribute("tabindex", tabindex);
		else element.removeAttribute("tabindex");
	});
}
// node_modules/@base-ui/react/utils/popups/focus/enqueueFocus.mjs
var rafId = 0;
function enqueueFocus(el, options) {
	const { preventScroll, sync, shouldFocus } = options;
	cancelAnimationFrame(rafId);
	function exec() {
		if (shouldFocus && !shouldFocus()) return;
		el?.focus({ preventScroll });
	}
	if (sync) {
		exec();
		return NOOP;
	}
	const currentRafId = requestAnimationFrame(exec);
	rafId = currentRafId;
	return () => {
		if (rafId === currentRafId) {
			cancelAnimationFrame(currentRafId);
			rafId = 0;
		}
	};
}
// node_modules/@base-ui/react/utils/popups/focus/markOthers.mjs
var markerName = "data-base-ui-inert";
var ariaHiddenCounterMap = /* @__PURE__ */ new WeakMap();
var uncontrolledElementsSet = /* @__PURE__ */ new WeakSet();
var markerCounterMap = /* @__PURE__ */ new WeakMap();
var lockCount = 0;
function unwrapHost(node) {
	if (!node) return null;
	return isShadowRoot(node) ? node.host : unwrapHost(node.parentNode);
}
var correctElements = (parent, targets) => targets.map((target) => {
	if (parent.contains(target)) return target;
	const correctedTarget = unwrapHost(target);
	if (parent.contains(correctedTarget)) return correctedTarget;
	return null;
}).filter((x) => x != null);
var buildKeepSet = (targets) => {
	const keep = /* @__PURE__ */ new Set();
	targets.forEach((target) => {
		let node = target;
		while (node && !keep.has(node)) {
			keep.add(node);
			node = node.parentNode;
		}
	});
	return keep;
};
var collectOutsideElements = (root, keepElements, stopElements) => {
	const outside = [];
	const walk = (parent) => {
		if (!parent || stopElements.has(parent)) return;
		Array.from(parent.children).forEach((node) => {
			if (getNodeName(node) === "script") return;
			if (keepElements.has(node)) walk(node);
			else outside.push(node);
		});
	};
	walk(root);
	return outside;
};
function markOthers(uncorrectedAvoidElements, options = {}) {
	const { ariaHidden = false, mark = true } = options;
	const body = ownerDocument(uncorrectedAvoidElements[0]).body;
	const avoidElements = correctElements(body, uncorrectedAvoidElements);
	const markerTargets = mark ? collectOutsideElements(body, buildKeepSet(avoidElements), new Set(avoidElements)) : [];
	const hiddenElements = [];
	const markedElements = [];
	if (ariaHidden) {
		const ariaLiveElements = correctElements(body, Array.from(body.querySelectorAll("[aria-live]:not([aria-live=\"off\" i])")));
		const controlElements = avoidElements.concat(ariaLiveElements);
		collectOutsideElements(body, buildKeepSet(controlElements), new Set(controlElements)).forEach((node) => {
			const attr = node.getAttribute("aria-hidden");
			const alreadyHidden = attr !== null && attr !== "false";
			const counterValue = (ariaHiddenCounterMap.get(node) || 0) + 1;
			ariaHiddenCounterMap.set(node, counterValue);
			hiddenElements.push(node);
			if (counterValue === 1 && alreadyHidden) uncontrolledElementsSet.add(node);
			if (!alreadyHidden) node.setAttribute("aria-hidden", "true");
		});
	}
	markerTargets.forEach((node) => {
		const markerValue = (markerCounterMap.get(node) || 0) + 1;
		markerCounterMap.set(node, markerValue);
		markedElements.push(node);
		if (markerValue === 1) node.setAttribute(markerName, "");
	});
	lockCount += 1;
	return () => {
		hiddenElements.forEach((element) => {
			const counterValue = (ariaHiddenCounterMap.get(element) || 0) - 1;
			ariaHiddenCounterMap.set(element, counterValue);
			if (!counterValue) {
				if (!uncontrolledElementsSet.has(element)) element.removeAttribute("aria-hidden");
				uncontrolledElementsSet.delete(element);
			}
		});
		markedElements.forEach((element) => {
			const markerValue = (markerCounterMap.get(element) || 0) - 1;
			markerCounterMap.set(element, markerValue);
			if (!markerValue) element.removeAttribute(markerName);
		});
		lockCount -= 1;
		if (!lockCount) {
			ariaHiddenCounterMap = /* @__PURE__ */ new WeakMap();
			uncontrolledElementsSet = /* @__PURE__ */ new WeakSet();
			markerCounterMap = /* @__PURE__ */ new WeakMap();
		}
	};
}
// node_modules/@base-ui/react/internals/constants.mjs
var DISABLED_TRANSITIONS_STYLE = { style: { transition: "none" } };
var CLICK_TRIGGER_IDENTIFIER = "data-base-ui-click-trigger";
/**
* Used for dropdowns that usually strictly prefer top/bottom placements and
* use `var(--available-height)` to limit their height.
*/
var DROPDOWN_COLLISION_AVOIDANCE = { fallbackAxisSide: "none" };
/**
* Used by regular popups that usually aren't scrollable and are allowed to
* freely flip to any axis of placement.
*/
var POPUP_COLLISION_AVOIDANCE = { fallbackAxisSide: "end" };
/**
* Special visually hidden styles for the aria-owns owner element to ensure owned element
* accessibility in iOS/Safari/VoiceControl.
* The owner element is an empty span, so most of the common visually hidden styles are not needed.
* @see https://github.com/floating-ui/floating-ui/issues/3403
*/
var ownerVisuallyHidden = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
};
// node_modules/@base-ui/react/utils/popups/portal/FloatingPortal.mjs
var PortalContext = /*#__PURE__*/ import_react.createContext(null);
var usePortalContext = () => import_react.useContext(PortalContext);
var attr = createAttribute("portal");
var flushContainerUpdates = createFlushBeforePaint();
function PortalContent(props) {
	const { node } = props;
	const [staleNode] = import_react.useState(node);
	return node && node !== staleNode ? /*#__PURE__*/ import_react_dom.createPortal(props.children, node) : null;
}
function useFloatingPortalNode(props) {
	const { ref, container: containerProp, componentProps, elementProps, children } = props;
	const uniqueId = useId();
	const parentPortalNode = usePortalContext()?.portalNode;
	const [containerElement, setContainerElement] = import_react.useState(null);
	const [portalNode, setPortalNode] = import_react.useState(null);
	const setPortalNodeRef = useStableCallback((node) => {
		if (node !== null) setPortalNode(node);
	});
	const containerRef = import_react.useRef(null);
	const [containerCheck, setContainerCheck] = import_react.useState(0);
	const pendingResolveRef = import_react.useRef(null);
	useIsoLayoutEffect(() => {
		const resolve = pendingResolveRef.current;
		if (resolve) {
			pendingResolveRef.current = null;
			flushContainerUpdates(resolve);
		}
	}, [containerCheck]);
	useIsoLayoutEffect(() => {
		if (containerProp === null) {
			if (containerRef.current) {
				containerRef.current = null;
				setPortalNode(null);
				setContainerElement(null);
			}
			return;
		}
		let cancelled = false;
		function resolveContainer() {
			if (cancelled) return;
			const resolvedContainer = (containerProp && (isNode(containerProp) ? containerProp : containerProp.current)) ?? parentPortalNode ?? document.body;
			if (containerRef.current !== resolvedContainer) {
				containerRef.current = resolvedContainer;
				setPortalNode(null);
				setContainerElement(resolvedContainer);
			}
		}
		if (containerProp && !isNode(containerProp) && !containerProp.current) {
			pendingResolveRef.current = resolveContainer;
			setContainerCheck((value) => value + 1);
		} else resolveContainer();
		return () => {
			cancelled = true;
			if (pendingResolveRef.current === resolveContainer) pendingResolveRef.current = null;
		};
	}, [containerProp, parentPortalNode]);
	const portalElement = useRenderElement("div", componentProps, {
		ref: [ref, setPortalNodeRef],
		props: [{
			id: uniqueId,
			[attr]: ""
		}, elementProps]
	});
	const portalProps = /*#__PURE__*/ import_react.isValidElement(portalElement) ? portalElement.props : null;
	const content = /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PortalContent, {
		node: portalNode,
		children
	});
	let portalSubtree = null;
	if (containerElement && portalElement) portalSubtree = portalProps && typeof portalElement.type === "string" && attr in portalProps ? /*#__PURE__*/ import_react_dom.createPortal(/*#__PURE__*/ import_react.cloneElement(portalElement, void 0, portalProps.children, content), containerElement) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/*#__PURE__*/ import_react_dom.createPortal(portalElement, containerElement), content] });
	return {
		node: portalNode,
		nodeId: portalProps?.id,
		subtree: portalSubtree
	};
}
/**
* Portals the floating element into a given container element — by default,
* outside of the app root and into the body.
* This is necessary to ensure the floating element can appear outside any
* potential parent containers that cause clipping (such as `overflow: hidden`),
* while retaining its location in the React tree.
* @see https://floating-ui.com/docs/FloatingPortal
* @internal
*/
var FloatingPortal = /*#__PURE__*/ import_react.forwardRef(function FloatingPortal(componentProps, forwardedRef) {
	const { render, className, style, children, container, portalOwnerRole, ...elementProps } = componentProps;
	const { node: portalNode, nodeId: portalNodeId, subtree: portalSubtree } = useFloatingPortalNode({
		container,
		ref: forwardedRef,
		componentProps,
		elementProps,
		children
	});
	const beforeOutsideRef = import_react.useRef(null);
	const afterOutsideRef = import_react.useRef(null);
	const beforeInsideRef = import_react.useRef(null);
	const afterInsideRef = import_react.useRef(null);
	const [focusManagerState, setFocusManagerState] = import_react.useState(null);
	const focusInsideDisabledRef = import_react.useRef(false);
	const modal = focusManagerState?.modal;
	const open = focusManagerState?.open;
	const shouldRenderGuards = !!focusManagerState && !focusManagerState.modal && focusManagerState.open && !!portalNode;
	import_react.useEffect(() => {
		if (!portalNode || modal) return;
		function onFocus(event) {
			if (!portalNode || !isOutsideEvent(event)) return;
			if (event.type === "focusin") {
				if (focusInsideDisabledRef.current) {
					enableFocusInside(portalNode);
					focusInsideDisabledRef.current = false;
				}
			} else if (event.relatedTarget) {
				disableFocusInside(portalNode);
				focusInsideDisabledRef.current = true;
			}
		}
		return mergeCleanups(addEventListener(portalNode, "focusin", onFocus, true), addEventListener(portalNode, "focusout", onFocus, true));
	}, [portalNode, modal]);
	useIsoLayoutEffect(() => {
		if (!portalNode || open !== true || !focusInsideDisabledRef.current) return;
		enableFocusInside(portalNode);
		focusInsideDisabledRef.current = false;
	}, [open, portalNode]);
	const portalContextValue = import_react.useMemo(() => ({
		beforeOutsideRef,
		afterOutsideRef,
		beforeInsideRef,
		afterInsideRef,
		portalNode,
		setFocusManagerState
	}), [portalNode]);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(PortalContext.Provider, {
		value: portalContextValue,
		children: [
			portalSubtree,
			shouldRenderGuards && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FocusGuard, {
				"data-type": "outside",
				ref: beforeOutsideRef,
				onFocus: (event) => {
					if (isOutsideEvent(event, portalNode)) beforeInsideRef.current?.focus();
					else getPreviousTabbable(focusManagerState.domReference)?.focus();
				}
			}),
			shouldRenderGuards && /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {
				role: portalOwnerRole,
				"aria-owns": portalNodeId,
				style: ownerVisuallyHidden
			}),
			shouldRenderGuards && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FocusGuard, {
				"data-type": "outside",
				ref: afterOutsideRef,
				onFocus: (event) => {
					if (isOutsideEvent(event, portalNode)) afterInsideRef.current?.focus();
					else {
						getNextTabbable(focusManagerState.domReference)?.focus();
						if (focusManagerState.closeOnFocusOut) focusManagerState.onOpenChange(false, createChangeEventDetails("focus-out", event.nativeEvent));
					}
				}
			})
		]
	});
});
// node_modules/@base-ui/react/utils/popups/focus/FloatingFocusManager.mjs
function getEventType(event, lastInteractionType) {
	const win = getWindow(getTarget(event));
	if (event instanceof win.KeyboardEvent) return "keyboard";
	if (event instanceof win.FocusEvent) return lastInteractionType || "keyboard";
	if ("pointerType" in event) return event.pointerType || (isVirtualClick(event) ? "keyboard" : lastInteractionType || "mouse");
	if ("touches" in event) return "touch";
	if (event instanceof win.MouseEvent) return lastInteractionType || (event.detail === 0 ? "keyboard" : "mouse");
	return "";
}
var LIST_LIMIT = 20;
var previouslyFocusedElements = [];
function clearDisconnectedPreviouslyFocusedElements() {
	previouslyFocusedElements = previouslyFocusedElements.filter((entry) => {
		return entry.deref()?.isConnected;
	});
}
function addPreviouslyFocusedElement(element) {
	clearDisconnectedPreviouslyFocusedElements();
	if (element && getNodeName(element) !== "body") {
		previouslyFocusedElements.push(new WeakRef(element));
		if (previouslyFocusedElements.length > LIST_LIMIT) previouslyFocusedElements = previouslyFocusedElements.slice(-20);
	}
}
function getPreviouslyFocusedElement(skipHidden) {
	clearDisconnectedPreviouslyFocusedElements();
	for (let i = previouslyFocusedElements.length - 1; i >= 0; i -= 1) {
		const element = previouslyFocusedElements[i].deref();
		if (!skipHidden || !closest(element, "[hidden],[data-base-ui-inert]")) return element;
	}
}
function getFirstTabbableElement(container) {
	if (!container) return null;
	if (isTabbable(container)) return container;
	return tabbable(container)[0] || container;
}
function getLabels(element) {
	if (!element) return [];
	const win = getWindow(element);
	if (element instanceof win.HTMLInputElement || element instanceof win.HTMLTextAreaElement) return Array.from(element.labels ?? []);
	return [];
}
function handleTabIndex(floatingFocusElement) {
	if (floatingFocusElement.hasAttribute("tabindex") && !floatingFocusElement.hasAttribute("data-tabindex")) return;
	if (!floatingFocusElement.getAttribute("role")?.includes("dialog")) return;
	const tabbableContent = focusable(floatingFocusElement).filter((element) => {
		const dataTabIndex = element.getAttribute("data-tabindex") || "";
		return isTabbable(element) || element.hasAttribute("data-tabindex") && !dataTabIndex.startsWith("-");
	});
	const tabIndex = floatingFocusElement.getAttribute("tabindex");
	if (tabbableContent.length === 0) {
		if (tabIndex !== "0") {
			floatingFocusElement.setAttribute("tabindex", "0");
			floatingFocusElement.setAttribute("data-tabindex", "0");
		}
	} else if (tabIndex !== "-1" || floatingFocusElement.hasAttribute("data-tabindex") && floatingFocusElement.getAttribute("data-tabindex") !== "-1") {
		floatingFocusElement.setAttribute("tabindex", "-1");
		floatingFocusElement.setAttribute("data-tabindex", "-1");
	}
}
/**
* Provides focus management for the floating element.
* @see https://floating-ui.com/docs/FloatingFocusManager
* @internal
*/
function FloatingFocusManager(props) {
	const { store, children, disabled = false, initialFocus = true, returnFocus = true, explicitReturnFocus, restoreFocus = false, modal = true, closeOnFocusOut = true, openInteractionType = "", nextFocusableElement, previousFocusableElement, beforeContentFocusGuardRef, getInsideElements } = props;
	const open = store.useState("open");
	const domReference = store.useState("anchorElement");
	const floating = store.useState("positionerElement");
	const storeContext = store.context;
	const { events } = storeContext;
	const ignoreInitialFocus = initialFocus === false;
	const isUntrappedTypeableCombobox = isTypeableCombobox(domReference) && ignoreInitialFocus;
	const initialFocusRef = useValueAsRef(initialFocus);
	const returnFocusRef = useValueAsRef(returnFocus);
	const explicitReturnFocusRef = useValueAsRef(explicitReturnFocus);
	const openInteractionTypeRef = useValueAsRef(openInteractionType);
	const openRef = useValueAsRef(open);
	const tree = store.useState("popupTree");
	const portalContext = usePortalContext();
	const preventReturnFocusRef = import_react.useRef(false);
	const isPointerDownRef = import_react.useRef(false);
	const pointerDownOutsideRef = import_react.useRef(false);
	const lastFocusedTabbableRef = import_react.useRef(null);
	const closeTypeRef = import_react.useRef("");
	const lastInteractionTypeRef = import_react.useRef("");
	const beforeGuardRef = import_react.useRef(null);
	const afterGuardRef = import_react.useRef(null);
	const mergedBeforeGuardRef = useMergedRefs(beforeGuardRef, beforeContentFocusGuardRef, portalContext?.beforeInsideRef);
	const mergedAfterGuardRef = useMergedRefs(afterGuardRef, portalContext?.afterInsideRef);
	const blurTimeout = useTimeout();
	const pointerDownTimeout = useTimeout();
	const restoreFocusFrame = useAnimationFrame();
	const floatingFocusElement = getFloatingFocusElement(floating);
	const getTabbableContent = useStableCallback((container = floatingFocusElement) => {
		return container ? tabbable(container) : [];
	});
	const getResolvedInsideElements = useStableCallback(() => getInsideElements?.().filter((element) => element != null) ?? []);
	import_react.useEffect(() => {
		if (disabled || !modal) return;
		function onKeyDown(event) {
			if (event.key === "Tab") {
				if (contains(floatingFocusElement, activeElement(ownerDocument(floatingFocusElement))) && getTabbableContent().length === 0 && !isUntrappedTypeableCombobox) stopEvent(event);
			}
		}
		return addEventListener(ownerDocument(floatingFocusElement), "keydown", onKeyDown);
	}, [
		disabled,
		floatingFocusElement,
		modal,
		isUntrappedTypeableCombobox,
		getTabbableContent
	]);
	import_react.useEffect(() => {
		if (disabled || !open) return;
		const doc = ownerDocument(floatingFocusElement);
		function clearPointerDownOutside() {
			pointerDownOutsideRef.current = false;
		}
		function onPointerDown(event) {
			const target = getTarget(event);
			const insideElements = getResolvedInsideElements();
			const pointerTargetInside = contains(floating, target) || contains(domReference, target) || contains(portalContext?.portalNode, target) || insideElements.some((element) => contains(element, target));
			pointerDownOutsideRef.current = !pointerTargetInside;
			lastInteractionTypeRef.current = event.pointerType || "keyboard";
			if (closest(target, `[data-base-ui-click-trigger]`)) {
				isPointerDownRef.current = true;
				pointerDownTimeout.start(0, () => {
					isPointerDownRef.current = false;
				});
			}
		}
		function onKeyDown() {
			lastInteractionTypeRef.current = "keyboard";
		}
		return mergeCleanups(addEventListener(doc, "pointerdown", onPointerDown, true), addEventListener(doc, "pointerup", clearPointerDownOutside, true), addEventListener(doc, "pointercancel", clearPointerDownOutside, true), addEventListener(doc, "keydown", onKeyDown, true), clearPointerDownOutside);
	}, [
		disabled,
		floating,
		domReference,
		floatingFocusElement,
		open,
		portalContext,
		pointerDownTimeout,
		getResolvedInsideElements
	]);
	import_react.useEffect(() => {
		if (disabled || !closeOnFocusOut) return;
		const doc = ownerDocument(floatingFocusElement);
		const insideFocusOutEvents = /* @__PURE__ */ new WeakSet();
		function handlePointerDown() {
			isPointerDownRef.current = true;
			pointerDownTimeout.start(0, () => {
				isPointerDownRef.current = false;
			});
		}
		function handleFocusIn(event) {
			const target = getTarget(event);
			if (isTabbable(target)) lastFocusedTabbableRef.current = target;
		}
		function handleFocusOutside(event) {
			const relatedTarget = event.relatedTarget;
			const currentTarget = event.currentTarget;
			const target = getTarget(event);
			if (modal && relatedTarget == null && target != null && contains(floating, target)) addPreviouslyFocusedElement(target);
			queueMicrotask(() => {
				const nodeId = store.select("popupNodeId");
				const triggers = store.context.triggerElements;
				const insideElements = getResolvedInsideElements();
				const isRelatedFocusGuard = relatedTarget?.hasAttribute(createAttribute("focus-guard")) && [
					beforeGuardRef.current,
					afterGuardRef.current,
					portalContext?.beforeInsideRef.current,
					portalContext?.afterInsideRef.current,
					portalContext?.beforeOutsideRef.current,
					portalContext?.afterOutsideRef.current,
					resolveRef(previousFocusableElement),
					resolveRef(nextFocusableElement)
				].includes(relatedTarget);
				const movedToUnrelatedNode = !(contains(domReference, relatedTarget) || contains(floating, relatedTarget) || contains(relatedTarget, floating) || contains(portalContext?.portalNode, relatedTarget) || insideElements.some((element) => contains(element, relatedTarget)) || triggers.hasMatchingElement((trigger) => contains(trigger, relatedTarget)) || isRelatedFocusGuard || tree?.descendantContains(nodeId, relatedTarget, false, true) || tree?.ancestors(nodeId).some((node) => [node.context?.elements.floating, getFloatingFocusElement(node.context?.elements.floating)].includes(relatedTarget) || node.context?.elements.domReference === relatedTarget));
				if (currentTarget === domReference && floatingFocusElement) handleTabIndex(floatingFocusElement);
				if (restoreFocus && currentTarget !== domReference && !isElementVisible(target) && activeElement(doc) === doc.body) {
					if (isHTMLElement(floatingFocusElement)) {
						floatingFocusElement.focus();
						if (restoreFocus === "popup") {
							restoreFocusFrame.request(() => {
								const currentActiveElement = activeElement(doc);
								if (currentActiveElement == null || currentActiveElement === doc.body) floatingFocusElement.focus();
							});
							return;
						}
					}
					const tabbableContent = getTabbableContent();
					const prevTabbable = lastFocusedTabbableRef.current;
					const nodeToFocus = (prevTabbable && tabbableContent.includes(prevTabbable) ? prevTabbable : null) || tabbableContent[tabbableContent.length - 1] || floatingFocusElement;
					if (isHTMLElement(nodeToFocus)) nodeToFocus.focus();
				}
				if (insideFocusOutEvents.has(event) || storeContext.insideReactTree) {
					storeContext.insideReactTree = false;
					return;
				}
				if ((isUntrappedTypeableCombobox || !modal) && relatedTarget && movedToUnrelatedNode && !isPointerDownRef.current && (isUntrappedTypeableCombobox || relatedTarget !== getPreviouslyFocusedElement())) {
					preventReturnFocusRef.current = true;
					if (store.select("open")) store.setOpen(false, createChangeEventDetails(focusOut, event));
				}
			});
		}
		function markInsideReactTree(event) {
			if (pointerDownOutsideRef.current) return;
			insideFocusOutEvents.add(event);
			storeContext.insideReactTree = true;
			blurTimeout.start(0, () => {
				storeContext.insideReactTree = false;
			});
		}
		const anchorElement = isHTMLElement(domReference) ? domReference : null;
		if (!floating && !anchorElement) return;
		return mergeCleanups(anchorElement && addEventListener(anchorElement, "focusout", handleFocusOutside), anchorElement && addEventListener(anchorElement, "pointerdown", handlePointerDown), floating && addEventListener(floating, "focusin", handleFocusIn), floating && addEventListener(floating, "focusout", handleFocusOutside), floating && portalContext && addEventListener(floating, "focusout", markInsideReactTree, true));
	}, [
		disabled,
		domReference,
		floating,
		floatingFocusElement,
		modal,
		tree,
		portalContext,
		store,
		closeOnFocusOut,
		restoreFocus,
		getTabbableContent,
		isUntrappedTypeableCombobox,
		storeContext,
		blurTimeout,
		pointerDownTimeout,
		restoreFocusFrame,
		nextFocusableElement,
		previousFocusableElement,
		getResolvedInsideElements
	]);
	import_react.useEffect(() => {
		if (disabled || !floating || !open) return;
		const portalNodes = Array.from(portalContext?.portalNode?.querySelectorAll(`[${createAttribute("portal")}]`) || []);
		const rootAncestorComboboxDomReference = tree?.ancestors(store.select("popupNodeId")).find((node) => isTypeableCombobox(node.context?.elements.domReference || null))?.context?.elements.domReference;
		const ariaHiddenCleanup = markOthers([
			...[
				floating,
				...portalNodes,
				beforeGuardRef.current,
				afterGuardRef.current,
				portalContext?.beforeOutsideRef.current,
				portalContext?.afterOutsideRef.current,
				...getResolvedInsideElements()
			],
			rootAncestorComboboxDomReference,
			resolveRef(previousFocusableElement),
			resolveRef(nextFocusableElement),
			isUntrappedTypeableCombobox ? domReference : null,
			...isUntrappedTypeableCombobox ? getLabels(domReference) : []
		].filter((x) => x != null), {
			ariaHidden: modal || isUntrappedTypeableCombobox,
			mark: false
		});
		const markerCleanup = markOthers([floating, ...portalNodes].filter((x) => x != null));
		return () => {
			markerCleanup();
			ariaHiddenCleanup();
		};
	}, [
		open,
		disabled,
		domReference,
		floating,
		modal,
		portalContext,
		isUntrappedTypeableCombobox,
		tree,
		store,
		nextFocusableElement,
		previousFocusableElement,
		getResolvedInsideElements
	]);
	useIsoLayoutEffect(() => {
		if (!open || disabled || !isHTMLElement(floatingFocusElement)) return;
		closeTypeRef.current = "";
		lastInteractionTypeRef.current = "";
		const doc = ownerDocument(floatingFocusElement);
		const previouslyFocusedElement = activeElement(doc);
		queueMicrotask(() => {
			const initialFocusValueOrFn = initialFocusRef.current;
			const resolvedInitialFocus = typeof initialFocusValueOrFn === "function" ? initialFocusValueOrFn(openInteractionTypeRef.current || "") : initialFocusValueOrFn;
			if (resolvedInitialFocus === void 0 || resolvedInitialFocus === false) return;
			if (contains(floatingFocusElement, previouslyFocusedElement)) return;
			let focusableElements = null;
			const getDefaultFocusElement = () => {
				if (focusableElements == null) focusableElements = getTabbableContent(floatingFocusElement);
				return focusableElements[0] || floatingFocusElement;
			};
			let elToFocus;
			if (resolvedInitialFocus === true || resolvedInitialFocus === null) elToFocus = getDefaultFocusElement();
			else elToFocus = resolveRef(resolvedInitialFocus);
			elToFocus = elToFocus || getDefaultFocusElement();
			const hadFocusInside = contains(floatingFocusElement, activeElement(doc));
			const openEvent = storeContext.openEvent;
			const openedByVirtualPress = openEvent?.type === "mousedown" && isVirtualClick(openEvent);
			enqueueFocus(elToFocus, {
				sync: openedByVirtualPress,
				preventScroll: elToFocus === floatingFocusElement,
				shouldFocus() {
					if (!openRef.current) return false;
					if (hadFocusInside) return true;
					const currentActiveElement = activeElement(doc);
					return !(currentActiveElement !== elToFocus && contains(floatingFocusElement, currentActiveElement));
				}
			});
		});
	}, [
		disabled,
		open,
		floatingFocusElement,
		getTabbableContent,
		initialFocusRef,
		openInteractionTypeRef,
		openRef,
		storeContext
	]);
	const pendingReturnFocusRef = import_react.useRef(null);
	useIsoLayoutEffect(() => {
		if (disabled || !floatingFocusElement) {
			pendingReturnFocusRef.current = null;
			return;
		}
		if (pendingReturnFocusRef.current) {
			pendingReturnFocusRef.current.cancelled = true;
			pendingReturnFocusRef.current = null;
		}
		const doc = ownerDocument(floatingFocusElement);
		const elementFocusedBeforeOpen = activeElement(doc);
		const preferPreviousFocus = openInteractionTypeRef.current == null;
		addPreviouslyFocusedElement(elementFocusedBeforeOpen === doc.body && !preferPreviousFocus ? domReference : elementFocusedBeforeOpen);
		function onOpenChangeLocal(details) {
			if (!details.open) closeTypeRef.current = getEventType(details.nativeEvent, lastInteractionTypeRef.current);
			if (details.reason === "focus-out" && details.triggerElement?.hasAttribute(createAttribute("focus-guard")) || details.reason === "trigger-hover" && details.nativeEvent.type === "mouseleave") preventReturnFocusRef.current = true;
			if (details.reason !== "outside-press") return;
			let canReturnFocus = store.select("popupParentNodeId") != null || isVirtualClick(details.nativeEvent) || isVirtualPointerEvent(details.nativeEvent);
			if (!canReturnFocus) ownerDocument(floatingFocusElement).createElement("div").focus({ get preventScroll() {
				canReturnFocus = true;
				return false;
			} });
			preventReturnFocusRef.current = !canReturnFocus;
		}
		events.on("openChange", onOpenChangeLocal);
		function getDefaultReturnElement() {
			const referenceReturnElement = domReference?.isConnected ? domReference : null;
			const previousReturnElement = elementFocusedBeforeOpen?.isConnected && getNodeName(elementFocusedBeforeOpen) !== "body" ? elementFocusedBeforeOpen : null;
			return (preferPreviousFocus ? previousReturnElement || referenceReturnElement : referenceReturnElement || previousReturnElement) || getPreviouslyFocusedElement() || null;
		}
		return () => {
			events.off("openChange", onOpenChangeLocal);
			const activeEl = activeElement(doc);
			const insideElements = getResolvedInsideElements();
			const isFocusInsideFloatingTree = contains(floating, activeEl) || insideElements.some((element) => contains(element, activeEl)) || tree?.descendantContains(store.select("popupNodeId"), activeEl, true);
			const returnFocusValueOrFn = returnFocusRef.current;
			const closeType = closeTypeRef.current;
			const returnFocusValue = typeof returnFocusValueOrFn === "function" ? returnFocusValueOrFn(closeType) : returnFocusValueOrFn;
			const explicitReturnElement = typeof returnFocusValue === "object" && resolveRef(returnFocusValue);
			const defaultReturnElement = getDefaultReturnElement();
			const defaultReturnPortal = closest(defaultReturnElement, `[${createAttribute("portal")}]`);
			const floatingPortal = closest(floating, `[${createAttribute("portal")}]`);
			const isFocusInsidePortal = contains(floatingPortal, activeEl);
			const job = { cancelled: false };
			pendingReturnFocusRef.current = job;
			queueMicrotask(() => {
				if (pendingReturnFocusRef.current === job) pendingReturnFocusRef.current = null;
				let tabbableReturnElement = getFirstTabbableElement(returnFocusValue === void 0 || returnFocusValue === false ? null : explicitReturnElement || (defaultReturnPortal?.isConnected === false ? getDefaultReturnElement() : defaultReturnElement));
				if (tabbableReturnElement?.isConnected && closest(tabbableReturnElement, "[hidden]")) tabbableReturnElement = [activeEl, doc.body].includes(activeElement(doc)) ? getPreviouslyFocusedElement(true) || null : null;
				const hasExplicitReturnFocus = explicitReturnFocusRef.current ?? typeof returnFocusValueOrFn !== "boolean";
				if (!job.cancelled && returnFocusValueOrFn && !preventReturnFocusRef.current && isHTMLElement(tabbableReturnElement) && (hasExplicitReturnFocus || tabbableReturnElement === activeEl || activeEl === doc.body || isFocusInsidePortal && !floatingPortal?.isConnected || isFocusInsideFloatingTree)) {
					const focusOptions = { preventScroll: true };
					if (closeType === "keyboard") focusOptions.focusVisible = true;
					tabbableReturnElement.focus(focusOptions);
				}
				preventReturnFocusRef.current = false;
			});
		};
	}, [
		disabled,
		floating,
		floatingFocusElement,
		returnFocusRef,
		explicitReturnFocusRef,
		openInteractionTypeRef,
		events,
		tree,
		domReference,
		getResolvedInsideElements,
		store
	]);
	useIsoLayoutEffect(() => {
		if (!webkit || open || !floating) return;
		const activeEl = activeElement(ownerDocument(floating));
		if (!isHTMLElement(activeEl) || !isTypeableElement(activeEl)) return;
		if (contains(floating, activeEl)) activeEl.blur();
	}, [open, floating]);
	useIsoLayoutEffect(() => {
		if (disabled || !portalContext) return;
		portalContext.setFocusManagerState({
			modal,
			closeOnFocusOut,
			open,
			onOpenChange: store.setOpen,
			domReference
		});
		return () => {
			portalContext.setFocusManagerState(null);
		};
	}, [
		disabled,
		portalContext,
		modal,
		open,
		store,
		closeOnFocusOut,
		domReference
	]);
	useIsoLayoutEffect(() => {
		if (disabled || !floatingFocusElement) return;
		handleTabIndex(floatingFocusElement);
		return () => {
			queueMicrotask(clearDisconnectedPreviouslyFocusedElements);
		};
	}, [disabled, floatingFocusElement]);
	const shouldRenderGuards = !disabled && (modal ? !isUntrappedTypeableCombobox : portalContext != null);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
		shouldRenderGuards && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FocusGuard, {
			"data-type": "inside",
			ref: mergedBeforeGuardRef,
			onFocus: (event) => {
				if (modal) {
					const els = getTabbableContent();
					els[els.length - 1]?.focus();
				} else if (portalContext?.portalNode) {
					preventReturnFocusRef.current = false;
					if (isOutsideEvent(event, portalContext.portalNode)) getNextTabbable(domReference)?.focus();
					else (resolveRef(previousFocusableElement) ?? portalContext.beforeOutsideRef.current)?.focus();
				}
			}
		}),
		children,
		shouldRenderGuards && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FocusGuard, {
			"data-type": "inside",
			ref: mergedAfterGuardRef,
			onFocus: (event) => {
				if (modal) getTabbableContent()[0]?.focus();
				else if (portalContext?.portalNode) {
					if (closeOnFocusOut) preventReturnFocusRef.current = true;
					if (isOutsideEvent(event, portalContext.portalNode)) getPreviousTabbable(domReference)?.focus();
					else (resolveRef(nextFocusableElement) ?? portalContext.afterOutsideRef.current ?? getTabbableNearElement(domReference, 1, floating))?.focus();
				}
			}
		})
	] });
}
// node_modules/@base-ui/react/internals/composite/composite.mjs
var ARROW_UP = "ArrowUp";
var ARROW_DOWN = "ArrowDown";
var ARROW_LEFT = "ArrowLeft";
var ARROW_RIGHT = "ArrowRight";
var COMPOSITE_KEYS = /* @__PURE__ */ new Set([
	ARROW_UP,
	ARROW_DOWN,
	ARROW_LEFT,
	ARROW_RIGHT,
	"Home",
	"End"
]);
var MODIFIER_KEYS = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
];
function isNativeInput(element) {
	return isHTMLElement(element) && (element.tagName === "TEXTAREA" || element.tagName === "INPUT" && element.selectionStart != null);
}
function scrollIntoViewIfNeeded(scrollContainer, element, direction, orientation) {
	if (!scrollContainer || !element || !element.scrollTo) return;
	scrollContainer.scrollTo({
		left: getScrollTarget(scrollContainer, element, true, orientation !== "vertical", direction === "ltr"),
		top: getScrollTarget(scrollContainer, element, false, orientation !== "horizontal", false),
		behavior: "auto"
	});
}
/**
* The scroll position on one axis that brings `element` into view, or the current one when it is
* already visible. `preferEnd` picks the edge to align when the element overflows both.
*/
function getScrollTarget(scrollContainer, element, isHorizontal, enabled, preferEnd) {
	const start = isHorizontal ? "Left" : "Top";
	const end = isHorizontal ? "Right" : "Bottom";
	const size = isHorizontal ? "Width" : "Height";
	const scroll = scrollContainer[`scroll${start}`];
	const clientSize = scrollContainer[`client${size}`];
	if (enabled && clientSize < scrollContainer[`scroll${size}`]) {
		const offset = getLayoutOffset(element, scrollContainer)[isHorizontal ? "left" : "top"];
		const containerStyles = getComputedStyle$1(scrollContainer);
		const elementStyles = getComputedStyle$1(element);
		const paddingStart = parseFloat(containerStyles[`scrollPadding${start}`]) || 0;
		const paddingEnd = parseFloat(containerStyles[`scrollPadding${end}`]) || 0;
		const startEdge = offset - (parseFloat(elementStyles[`scrollMargin${start}`]) || 0);
		const endEdge = offset + element[`offset${size}`] + (parseFloat(elementStyles[`scrollMargin${end}`]) || 0);
		const overflowsStart = startEdge < scroll + paddingStart;
		if (endEdge > scroll + clientSize - paddingEnd && (preferEnd || !overflowsStart)) return endEdge - clientSize + paddingEnd;
		if (overflowsStart) return startEdge - paddingStart;
	}
	return scroll;
}
/**
* The element's layout offset from the ancestor's padding box. Measures both from the top of their
* `offsetParent` chains, so it works whether or not the ancestor is positioned.
*/
function getLayoutOffset(element, ancestor) {
	const elementOffset = getCumulativeOffset(element);
	const ancestorOffset = getCumulativeOffset(ancestor);
	let left = elementOffset.left - ancestorOffset.left - ancestor.clientLeft;
	let top = elementOffset.top - ancestorOffset.top - ancestor.clientTop;
	let node = getParentNode(element);
	while (isHTMLElement(node) && node !== ancestor && !isLastTraversableNode(node)) {
		left -= node.scrollLeft;
		top -= node.scrollTop;
		node = getParentNode(node);
	}
	return {
		left,
		top
	};
}
function getCumulativeOffset(element) {
	let left = 0;
	let top = 0;
	let currentElement = element;
	while (currentElement != null) {
		left += currentElement.offsetLeft;
		top += currentElement.offsetTop;
		const offsetParent = currentElement.offsetParent;
		if (offsetParent != null) {
			left += offsetParent.clientLeft;
			top += offsetParent.clientTop;
		}
		currentElement = offsetParent;
	}
	return {
		left,
		top
	};
}
var COMPOSITE_ROOT_ATTRIBUTE = "data-base-ui-composite-root";
// node_modules/@base-ui/react/menu/positioner/MenuPositionerContext.mjs
var MenuPositionerContext = /*#__PURE__*/ import_react.createContext(void 0);
function useMenuPositionerContext() {
	const context = import_react.useContext(MenuPositionerContext);
	if (context === void 0) throw new Error(formatErrorMessage(33));
	return context;
}
// node_modules/@base-ui/utils/inertValue.mjs
function inertValue(value) {
	if (isReactVersionAtLeast(19)) return value;
	return value ? "true" : void 0;
}
// node_modules/@base-ui/react/utils/popups/InternalBackdrop.mjs
/**
* @internal
*/
var InternalBackdrop = /*#__PURE__*/ import_react.forwardRef(function InternalBackdrop(props, ref) {
	const { cutout, ...otherProps } = props;
	let clipPath;
	if (cutout) {
		const rect = cutout.getBoundingClientRect();
		clipPath = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${rect.left}px ${rect.top}px,${rect.left}px ${rect.bottom}px,${rect.right}px ${rect.bottom}px,${rect.right}px ${rect.top}px,${rect.left}px ${rect.top}px)`;
	}
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", {
		ref,
		role: "presentation",
		"data-base-ui-inert": "",
		...otherProps,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath
		}
	});
});
// node_modules/@base-ui/react/utils/popups/usePopupHandleStore.mjs
/**
* Reads the store currently exposed by a popup handle and subscribes to store-pointer changes.
* Detached triggers use this to follow a handle as a root attaches or detaches: while no root is
* attached, the handle exposes its fallback store; once a root attaches, subscribers re-render and
* read from the live root store.
*
* Returns `undefined` when no handle is provided so callers can fall back to their root context.
*
* @param handle The popup handle to read from, or `undefined` when the trigger is not handle-bound.
*/
function usePopupHandleStore(handle) {
	const subscribe = import_react.useCallback((listener) => {
		if (handle === void 0) return NOOP;
		return handle.subscribeStore(listener);
	}, [handle]);
	const getSnapshot = import_react.useCallback(() => {
		return handle === void 0 ? void 0 : handle.store;
	}, [handle]);
	return (0, import_shim.useSyncExternalStore)(subscribe, getSnapshot, () => handle?.serverStore);
}
// node_modules/@base-ui/react/utils/popups/interactions/useClick.mjs
/**
* Opens or closes the floating element when clicking the reference element.
* @see https://floating-ui.com/docs/useClick
*/
function useClick(store, props = {}) {
	const { enabled = true, event: eventOption = "click", toggle = true, ignoreMouse = false, stickIfOpen = true, touchOpenDelay = 0, reason = triggerPress } = props;
	const storeContext = store.context;
	const pointerTypeRef = import_react.useRef(void 0);
	const frame = useAnimationFrame();
	const touchOpenTimeout = useTimeout();
	const reference = import_react.useMemo(() => {
		function setOpenWithTouchDelay(nextOpen, nativeEvent, target, pointerType) {
			const details = createChangeEventDetails(reason, nativeEvent, target);
			if (nextOpen && pointerType === "touch" && touchOpenDelay > 0) touchOpenTimeout.start(touchOpenDelay, () => {
				store.setOpen(true, details);
			});
			else store.setOpen(nextOpen, details);
		}
		function getNextOpen(open, currentTarget, isClickLikeOpenEvent) {
			const openEvent = storeContext.openEvent;
			const hasClickedOnInactiveTrigger = store.select("anchorElement") !== currentTarget;
			if (open && hasClickedOnInactiveTrigger) return true;
			if (!open) return true;
			if (!toggle) return true;
			if (openEvent && (typeof stickIfOpen === "function" ? stickIfOpen() : stickIfOpen)) return !isClickLikeOpenEvent(openEvent.type);
			return false;
		}
		return {
			onPointerDown(event) {
				pointerTypeRef.current = isMouseLikePointerType(event.pointerType, true) && isVirtualPointerEvent(event.nativeEvent) ? "virtual" : event.pointerType;
			},
			onMouseDown(event) {
				const pointerType = pointerTypeRef.current;
				const nativeEvent = event.nativeEvent;
				const open = store.select("open");
				if (event.button !== 0 || eventOption === "click" || isMouseLikePointerType(pointerType, true) && ignoreMouse) return;
				const nextOpen = getNextOpen(open, event.currentTarget, (openEventType) => openEventType === "click" || openEventType === "mousedown");
				const target = getTarget(nativeEvent);
				const isTypeable = isTypeableElement(target);
				if (isTypeable || pointerType === "virtual") {
					const pressedElement = isTypeable ? target : event.currentTarget;
					if (!open && !isTypeable && !event.defaultPrevented) pressedElement.focus({ preventScroll: true });
					setOpenWithTouchDelay(nextOpen, nativeEvent, pressedElement, pointerType);
					return;
				}
				const eventCurrentTarget = event.currentTarget;
				frame.request(() => {
					setOpenWithTouchDelay(nextOpen, nativeEvent, eventCurrentTarget, pointerType);
				});
			},
			onClick(event) {
				if (eventOption === "mousedown-only") return;
				const pointerType = pointerTypeRef.current;
				if (eventOption === "mousedown" && pointerType) {
					pointerTypeRef.current = void 0;
					return;
				}
				if (isMouseLikePointerType(pointerType, true) && ignoreMouse) return;
				setOpenWithTouchDelay(getNextOpen(store.select("open"), event.currentTarget, (openEventType) => openEventType === "click" || openEventType === "mousedown" || openEventType === "keydown" || openEventType === "keyup"), event.nativeEvent, event.currentTarget, pointerType);
			},
			onKeyDown() {
				pointerTypeRef.current = void 0;
			}
		};
	}, [
		storeContext,
		eventOption,
		ignoreMouse,
		reason,
		store,
		stickIfOpen,
		toggle,
		frame,
		touchOpenTimeout,
		touchOpenDelay
	]);
	return import_react.useMemo(() => enabled ? { reference } : EMPTY_OBJECT, [enabled, reference]);
}
// node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
/**
* Provides a cross-browser way to determine the type of the pointer used to click.
* Safari and Firefox do not provide the PointerEvent to the click handler (they use MouseEvent) yet.
* Additionally, this implementation detects if the click was triggered by the keyboard.
*
* @param handler The function to be called when the button is clicked. The first parameter is the original event and the second parameter is the pointer type.
*/
function useEnhancedClickHandler(handler) {
	const lastClickInteractionTypeRef = import_react.useRef("");
	const handlePointerDown = import_react.useCallback((event) => {
		if (event.defaultPrevented) return;
		lastClickInteractionTypeRef.current = event.pointerType;
		handler(event, event.pointerType);
	}, [handler]);
	return {
		onClick: import_react.useCallback((event) => {
			if (event.detail === 0) {
				handler(event, "keyboard");
				return;
			}
			if ("pointerType" in event) handler(event, event.pointerType);
			else handler(event, lastClickInteractionTypeRef.current);
			lastClickInteractionTypeRef.current = "";
		}, [handler]),
		onPointerDown: handlePointerDown
	};
}
// node_modules/@base-ui/react/internals/useValueChanged.mjs
function useValueChanged(value, onChange) {
	const valueRef = import_react.useRef(value);
	const onChangeCallback = useStableCallback(onChange);
	useIsoLayoutEffect(() => {
		if (valueRef.current !== value) onChangeCallback(valueRef.current);
		valueRef.current = value;
	}, [value, onChangeCallback]);
}
// node_modules/@base-ui/react/utils/popups/interactions/useOpenInteractionType.mjs
function useOpenMethodTriggerProps(open, setOpenMethod) {
	const { onClick, onPointerDown } = useEnhancedClickHandler(useStableCallback((_, interactionType) => {
		if (!(typeof open === "function" ? open() : open)) setOpenMethod(interactionType || (ios ? "touch" : ""));
	}));
	return import_react.useMemo(() => ({
		onClick,
		onPointerDown
	}), [onClick, onPointerDown]);
}
/**
* Determines the interaction type (keyboard, mouse, touch, etc.) that opened the component.
*
* @param open The open state of the component.
*/
function useOpenInteractionType(open) {
	const [openMethod, setOpenMethod] = import_react.useState(null);
	const triggerProps = useOpenMethodTriggerProps(open, setOpenMethod);
	useValueChanged(open, (previousOpen) => {
		if (previousOpen && !open) setOpenMethod(null);
	});
	return import_react.useMemo(() => ({
		openMethod,
		triggerProps
	}), [openMethod, triggerProps]);
}
// node_modules/@base-ui/utils/useOnFirstRender.mjs
function useOnFirstRender(fn) {
	const ref = import_react.useRef(true);
	if (ref.current) {
		ref.current = false;
		fn();
	}
}
// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function computeCoordsFromPlacement(_ref, placement, rtl) {
	let { reference, floating } = _ref;
	const sideAxis = getSideAxis(placement);
	const alignmentAxis = getAlignmentAxis(placement);
	const alignLength = getAxisLength(alignmentAxis);
	const side = getSide(placement);
	const isVertical = sideAxis === "y";
	const commonX = reference.x + reference.width / 2 - floating.width / 2;
	const commonY = reference.y + reference.height / 2 - floating.height / 2;
	const commonAlign = reference[alignLength] / 2 - floating[alignLength] / 2;
	let coords;
	switch (side) {
		case "top":
			coords = {
				x: commonX,
				y: reference.y - floating.height
			};
			break;
		case "bottom":
			coords = {
				x: commonX,
				y: reference.y + reference.height
			};
			break;
		case "right":
			coords = {
				x: reference.x + reference.width,
				y: commonY
			};
			break;
		case "left":
			coords = {
				x: reference.x - floating.width,
				y: commonY
			};
			break;
		default: coords = {
			x: reference.x,
			y: reference.y
		};
	}
	const alignment = getAlignment(placement);
	if (alignment) coords[alignmentAxis] += commonAlign * (alignment === "end" ? 1 : -1) * (rtl && isVertical ? -1 : 1);
	return coords;
}
/**
* Resolves with an object of overflow side offsets that determine how much the
* element is overflowing a given clipping boundary on each side.
* - positive = overflowing the boundary by that number of pixels
* - negative = how many pixels left before it will overflow
* - 0 = lies flush with the boundary
* @see https://floating-ui.com/docs/detectOverflow
*/
async function detectOverflow(state, options) {
	var _await$platform$isEle;
	if (options === void 0) options = {};
	const { x, y, platform, rects, elements, strategy } = state;
	const { boundary = "clippingAncestors", rootBoundary = "viewport", elementContext = "floating", altBoundary = false, padding = 0 } = evaluate(options, state);
	const paddingObject = getPaddingObject(padding);
	const element = elements[altBoundary ? elementContext === "floating" ? "reference" : "floating" : elementContext];
	const clippingClientRect = rectToClientRect(await platform.getClippingRect({
		element: ((_await$platform$isEle = await (platform.isElement == null ? void 0 : platform.isElement(element))) != null ? _await$platform$isEle : true) ? element : element.contextElement || await (platform.getDocumentElement == null ? void 0 : platform.getDocumentElement(elements.floating)),
		boundary,
		rootBoundary,
		strategy
	}));
	const rect = elementContext === "floating" ? {
		x,
		y,
		width: rects.floating.width,
		height: rects.floating.height
	} : rects.reference;
	const offsetParent = await (platform.getOffsetParent == null ? void 0 : platform.getOffsetParent(elements.floating));
	const offsetScale = await (platform.isElement == null ? void 0 : platform.isElement(offsetParent)) && await (platform.getScale == null ? void 0 : platform.getScale(offsetParent)) || {
		x: 1,
		y: 1
	};
	const elementClientRect = rectToClientRect(platform.convertOffsetParentRelativeRectToViewportRelativeRect ? await platform.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements,
		rect,
		offsetParent,
		strategy
	}) : rect);
	return {
		top: (clippingClientRect.top - elementClientRect.top + paddingObject.top) / offsetScale.y,
		bottom: (elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom) / offsetScale.y,
		left: (clippingClientRect.left - elementClientRect.left + paddingObject.left) / offsetScale.x,
		right: (elementClientRect.right - clippingClientRect.right + paddingObject.right) / offsetScale.x
	};
}
var MAX_RESET_COUNT = 50;
/**
* Computes the `x` and `y` coordinates that will place the floating element
* next to a given reference element.
*
* This export does not have any `platform` interface logic. You will need to
* write one for the platform you are using Floating UI with.
*/
var computePosition$1 = async (reference, floating, config) => {
	const { placement = "bottom", strategy = "absolute", middleware = [], platform } = config;
	const platformWithDetectOverflow = platform.detectOverflow ? platform : {
		...platform,
		detectOverflow
	};
	const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(floating));
	let rects = await platform.getElementRects({
		reference,
		floating,
		strategy
	});
	let { x, y } = computeCoordsFromPlacement(rects, placement, rtl);
	let statefulPlacement = placement;
	let resetCount = 0;
	const middlewareData = {};
	for (let i = 0; i < middleware.length; i++) {
		const currentMiddleware = middleware[i];
		if (!currentMiddleware) continue;
		const { name, fn } = currentMiddleware;
		const { x: nextX, y: nextY, data, reset } = await fn({
			x,
			y,
			initialPlacement: placement,
			placement: statefulPlacement,
			strategy,
			middlewareData,
			rects,
			platform: platformWithDetectOverflow,
			elements: {
				reference,
				floating
			}
		});
		x = nextX != null ? nextX : x;
		y = nextY != null ? nextY : y;
		middlewareData[name] = {
			...middlewareData[name],
			...data
		};
		if (reset && resetCount < MAX_RESET_COUNT) {
			resetCount++;
			if (typeof reset === "object") {
				if (reset.placement) statefulPlacement = reset.placement;
				if (reset.rects) rects = reset.rects === true ? await platform.getElementRects({
					reference,
					floating,
					strategy
				}) : reset.rects;
				({x, y} = computeCoordsFromPlacement(rects, statefulPlacement, rtl));
			}
			i = -1;
		}
	}
	return {
		x,
		y,
		placement: statefulPlacement,
		strategy,
		middlewareData
	};
};
/**
* Provides data to position an inner element of the floating element so that it
* appears centered to the reference element.
* @see https://floating-ui.com/docs/arrow
*/
var arrow$4 = (options) => ({
	name: "arrow",
	options,
	async fn(state) {
		const { x, y, placement, rects, platform, elements, middlewareData } = state;
		const { element, padding = 0 } = evaluate(options, state) || {};
		if (element == null) return {};
		const paddingObject = getPaddingObject(padding);
		const coords = {
			x,
			y
		};
		const axis = getAlignmentAxis(placement);
		const length = getAxisLength(axis);
		const arrowDimensions = await platform.getDimensions(element);
		const isYAxis = axis === "y";
		const minProp = isYAxis ? "top" : "left";
		const maxProp = isYAxis ? "bottom" : "right";
		const clientProp = isYAxis ? "clientHeight" : "clientWidth";
		const endDiff = rects.reference[length] + rects.reference[axis] - coords[axis] - rects.floating[length];
		const startDiff = coords[axis] - rects.reference[axis];
		const arrowOffsetParent = await (platform.getOffsetParent == null ? void 0 : platform.getOffsetParent(element));
		let clientSize = arrowOffsetParent ? arrowOffsetParent[clientProp] : 0;
		if (!clientSize || !await (platform.isElement == null ? void 0 : platform.isElement(arrowOffsetParent))) clientSize = elements.floating[clientProp] || rects.floating[length];
		const centerToReference = endDiff / 2 - startDiff / 2;
		const largestPossiblePadding = clientSize / 2 - arrowDimensions[length] / 2 - 1;
		const minPadding = min(paddingObject[minProp], largestPossiblePadding);
		const maxPadding = min(paddingObject[maxProp], largestPossiblePadding);
		const max = clientSize - arrowDimensions[length] - maxPadding;
		const center = clientSize / 2 - arrowDimensions[length] / 2 + centerToReference;
		const offset = clamp$1(minPadding, center, max);
		const shouldAddOffset = !middlewareData.arrow && getAlignment(placement) != null && center !== offset && rects.reference[length] / 2 - (center < minPadding ? minPadding : maxPadding) - arrowDimensions[length] / 2 < 0;
		const alignmentOffset = shouldAddOffset ? center < minPadding ? center - minPadding : center - max : 0;
		return {
			[axis]: coords[axis] + alignmentOffset,
			data: {
				[axis]: offset,
				centerOffset: center - offset - alignmentOffset,
				...shouldAddOffset && { alignmentOffset }
			},
			reset: shouldAddOffset
		};
	}
});
/**
* Optimizes the visibility of the floating element by flipping the `placement`
* in order to keep it in view when the preferred placement(s) will overflow the
* clipping boundary. Alternative to `autoPlacement`.
* @see https://floating-ui.com/docs/flip
*/
var flip$1 = function(options) {
	if (options === void 0) options = {};
	return {
		name: "flip",
		options,
		async fn(state) {
			var _middlewareData$arrow, _middlewareData$flip;
			const { placement, middlewareData, rects, initialPlacement, platform, elements } = state;
			const { mainAxis: checkMainAxis = true, crossAxis: checkCrossAxis = true, fallbackPlacements: specifiedFallbackPlacements, fallbackStrategy = "bestFit", fallbackAxisSideDirection = "none", flipAlignment = true, ...detectOverflowOptions } = evaluate(options, state);
			if ((_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) return {};
			const side = getSide(placement);
			const initialSideAxis = getSideAxis(initialPlacement);
			const isBasePlacement = getSide(initialPlacement) === initialPlacement;
			const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating));
			const fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipAlignment ? [getOppositePlacement(initialPlacement)] : getExpandedPlacements(initialPlacement));
			const hasFallbackAxisSideDirection = fallbackAxisSideDirection !== "none";
			if (!specifiedFallbackPlacements && hasFallbackAxisSideDirection) fallbackPlacements.push(...getOppositeAxisPlacements(initialPlacement, flipAlignment, fallbackAxisSideDirection, rtl));
			const placements = [initialPlacement, ...fallbackPlacements];
			const overflow = await platform.detectOverflow(state, detectOverflowOptions);
			const overflows = [];
			let overflowsData = ((_middlewareData$flip = middlewareData.flip) == null ? void 0 : _middlewareData$flip.overflows) || [];
			if (checkMainAxis) overflows.push(overflow[side]);
			if (checkCrossAxis) {
				const sides = getAlignmentSides(placement, rects, rtl);
				overflows.push(overflow[sides[0]], overflow[sides[1]]);
			}
			overflowsData = [...overflowsData, {
				placement,
				overflows
			}];
			if (!overflows.every((side) => side <= 0)) {
				var _middlewareData$flip2, _overflowsData$filter;
				const nextIndex = (((_middlewareData$flip2 = middlewareData.flip) == null ? void 0 : _middlewareData$flip2.index) || 0) + 1;
				const nextPlacement = placements[nextIndex];
				if (nextPlacement) {
					if (!(checkCrossAxis === "alignment" ? initialSideAxis !== getSideAxis(nextPlacement) : false) || overflowsData.every((d) => getSideAxis(d.placement) === initialSideAxis ? d.overflows[0] > 0 : true)) return {
						data: {
							index: nextIndex,
							overflows: overflowsData
						},
						reset: { placement: nextPlacement }
					};
				}
				let resetPlacement = (_overflowsData$filter = overflowsData.filter((d) => d.overflows[0] <= 0).sort((a, b) => a.overflows[1] - b.overflows[1])[0]) == null ? void 0 : _overflowsData$filter.placement;
				if (!resetPlacement) switch (fallbackStrategy) {
					case "bestFit": {
						var _overflowsData$filter2;
						const placement = (_overflowsData$filter2 = overflowsData.filter((d) => {
							if (hasFallbackAxisSideDirection) {
								const currentSideAxis = getSideAxis(d.placement);
								return currentSideAxis === initialSideAxis || currentSideAxis === "y";
							}
							return true;
						}).map((d) => [d.placement, d.overflows.filter((overflow) => overflow > 0).reduce((acc, overflow) => acc + overflow, 0)]).sort((a, b) => a[1] - b[1])[0]) == null ? void 0 : _overflowsData$filter2[0];
						if (placement) resetPlacement = placement;
						break;
					}
					case "initialPlacement": resetPlacement = initialPlacement;
				}
				if (placement !== resetPlacement) return { reset: { placement: resetPlacement } };
			}
			return {};
		}
	};
};
function getSideOffsets(overflow, rect) {
	return {
		top: overflow.top - rect.height,
		right: overflow.right - rect.width,
		bottom: overflow.bottom - rect.height,
		left: overflow.left - rect.width
	};
}
function isAnySideFullyClipped(overflow) {
	return sides.some((side) => overflow[side] >= 0);
}
/**
* Provides data to hide the floating element in applicable situations, such as
* when it is not in the same clipping context as the reference element.
* @see https://floating-ui.com/docs/hide
*/
var hide$1 = function(options) {
	if (options === void 0) options = {};
	return {
		name: "hide",
		options,
		async fn(state) {
			const { rects, platform } = state;
			const { strategy = "referenceHidden", ...detectOverflowOptions } = evaluate(options, state);
			switch (strategy) {
				case "referenceHidden": {
					const offsets = getSideOffsets(await platform.detectOverflow(state, {
						...detectOverflowOptions,
						elementContext: "reference"
					}), rects.reference);
					return { data: {
						referenceHiddenOffsets: offsets,
						referenceHidden: isAnySideFullyClipped(offsets)
					} };
				}
				case "escaped": {
					const offsets = getSideOffsets(await platform.detectOverflow(state, {
						...detectOverflowOptions,
						altBoundary: true
					}), rects.floating);
					return { data: {
						escapedOffsets: offsets,
						escaped: isAnySideFullyClipped(offsets)
					} };
				}
				default: return {};
			}
		}
	};
};
var originSides = /*#__PURE__*/ new Set(["left", "top"]);
async function convertValueToCoords(state, options) {
	const { placement, platform, elements } = state;
	const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating));
	const side = getSide(placement);
	const alignment = getAlignment(placement);
	const isVertical = getSideAxis(placement) === "y";
	const mainAxisMulti = originSides.has(side) ? -1 : 1;
	const crossAxisMulti = rtl && isVertical ? -1 : 1;
	const rawValue = evaluate(options, state);
	let { mainAxis, crossAxis, alignmentAxis } = typeof rawValue === "number" ? {
		mainAxis: rawValue,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: rawValue.mainAxis || 0,
		crossAxis: rawValue.crossAxis || 0,
		alignmentAxis: rawValue.alignmentAxis
	};
	if (alignment && typeof alignmentAxis === "number") crossAxis = alignment === "end" ? alignmentAxis * -1 : alignmentAxis;
	return isVertical ? {
		x: crossAxis * crossAxisMulti,
		y: mainAxis * mainAxisMulti
	} : {
		x: mainAxis * mainAxisMulti,
		y: crossAxis * crossAxisMulti
	};
}
/**
* Modifies the placement by translating the floating element along the
* specified axes.
* A number (shorthand for `mainAxis` or distance), or an axes configuration
* object may be passed.
* @see https://floating-ui.com/docs/offset
*/
var offset$1 = function(options) {
	if (options === void 0) options = 0;
	return {
		name: "offset",
		options,
		async fn(state) {
			var _middlewareData$offse, _middlewareData$arrow;
			const { x, y, placement, middlewareData } = state;
			const diffCoords = await convertValueToCoords(state, options);
			if (placement === ((_middlewareData$offse = middlewareData.offset) == null ? void 0 : _middlewareData$offse.placement) && (_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) return {};
			return {
				x: x + diffCoords.x,
				y: y + diffCoords.y,
				data: {
					...diffCoords,
					placement
				}
			};
		}
	};
};
/**
* Optimizes the visibility of the floating element by shifting it in order to
* keep it in view when it will overflow the clipping boundary.
* @see https://floating-ui.com/docs/shift
*/
var shift$1 = function(options) {
	if (options === void 0) options = {};
	return {
		name: "shift",
		options,
		async fn(state) {
			const { x, y, placement, platform } = state;
			const { mainAxis: checkMainAxis = true, crossAxis: checkCrossAxis = false, limiter = { fn: (_ref) => {
				let { x, y } = _ref;
				return {
					x,
					y
				};
			} }, ...detectOverflowOptions } = evaluate(options, state);
			const coords = {
				x,
				y
			};
			const overflow = await platform.detectOverflow(state, detectOverflowOptions);
			const crossAxis = getSideAxis(placement);
			const mainAxis = getOppositeAxis(crossAxis);
			let mainAxisCoord = coords[mainAxis];
			let crossAxisCoord = coords[crossAxis];
			const clampCoord = (axis, coord) => clamp$1(coord + overflow[axis === "y" ? "top" : "left"], coord, coord - overflow[axis === "y" ? "bottom" : "right"]);
			if (checkMainAxis) mainAxisCoord = clampCoord(mainAxis, mainAxisCoord);
			if (checkCrossAxis) crossAxisCoord = clampCoord(crossAxis, crossAxisCoord);
			const limitedCoords = limiter.fn({
				...state,
				[mainAxis]: mainAxisCoord,
				[crossAxis]: crossAxisCoord
			});
			return {
				...limitedCoords,
				data: {
					x: limitedCoords.x - x,
					y: limitedCoords.y - y,
					enabled: {
						[mainAxis]: checkMainAxis,
						[crossAxis]: checkCrossAxis
					}
				}
			};
		}
	};
};
/**
* Built-in `limiter` that will stop `shift()` at a certain point.
*/
var limitShift$1 = function(options) {
	if (options === void 0) options = {};
	return {
		options,
		fn(state) {
			var _rawOffset$mainAxis, _rawOffset$crossAxis;
			const { x, y, placement, rects, middlewareData } = state;
			const { offset = 0, mainAxis: checkMainAxis = true, crossAxis: checkCrossAxis = true } = evaluate(options, state);
			const coords = {
				x,
				y
			};
			const crossAxis = getSideAxis(placement);
			const mainAxis = getOppositeAxis(crossAxis);
			let mainAxisCoord = coords[mainAxis];
			let crossAxisCoord = coords[crossAxis];
			const rawOffset = evaluate(offset, state);
			const computedOffset = typeof rawOffset === "number" ? {
				mainAxis: rawOffset,
				crossAxis: 0
			} : {
				mainAxis: (_rawOffset$mainAxis = rawOffset.mainAxis) != null ? _rawOffset$mainAxis : 0,
				crossAxis: (_rawOffset$crossAxis = rawOffset.crossAxis) != null ? _rawOffset$crossAxis : 0
			};
			if (checkMainAxis) {
				const len = mainAxis === "y" ? "height" : "width";
				const limitMin = rects.reference[mainAxis] - rects.floating[len] + computedOffset.mainAxis;
				const limitMax = rects.reference[mainAxis] + rects.reference[len] - computedOffset.mainAxis;
				if (mainAxisCoord < limitMin) mainAxisCoord = limitMin;
				else if (mainAxisCoord > limitMax) mainAxisCoord = limitMax;
			}
			if (checkCrossAxis) {
				var _middlewareData$offse, _middlewareData$offse2;
				const len = mainAxis === "y" ? "width" : "height";
				const isOriginSide = originSides.has(getSide(placement));
				const limitMin = rects.reference[crossAxis] - rects.floating[len] + (isOriginSide ? ((_middlewareData$offse = middlewareData.offset) == null ? void 0 : _middlewareData$offse[crossAxis]) || 0 : 0) + (isOriginSide ? 0 : computedOffset.crossAxis);
				const limitMax = rects.reference[crossAxis] + rects.reference[len] + (isOriginSide ? 0 : ((_middlewareData$offse2 = middlewareData.offset) == null ? void 0 : _middlewareData$offse2[crossAxis]) || 0) - (isOriginSide ? computedOffset.crossAxis : 0);
				if (crossAxisCoord < limitMin) crossAxisCoord = limitMin;
				else if (crossAxisCoord > limitMax) crossAxisCoord = limitMax;
			}
			return {
				[mainAxis]: mainAxisCoord,
				[crossAxis]: crossAxisCoord
			};
		}
	};
};
/**
* Provides data that allows you to change the size of the floating element —
* for instance, prevent it from overflowing the clipping boundary or match the
* width of the reference element.
* @see https://floating-ui.com/docs/size
*/
var size$1 = function(options) {
	if (options === void 0) options = {};
	return {
		name: "size",
		options,
		async fn(state) {
			const { placement, rects, platform, elements } = state;
			const { apply = () => {}, ...detectOverflowOptions } = evaluate(options, state);
			const overflow = await platform.detectOverflow(state, detectOverflowOptions);
			const side = getSide(placement);
			const alignment = getAlignment(placement);
			const isYAxis = getSideAxis(placement) === "y";
			const { width, height } = rects.floating;
			let heightSide;
			let widthSide;
			if (side === "top" || side === "bottom") {
				heightSide = side;
				widthSide = alignment === (await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating)) ? "start" : "end") ? "left" : "right";
			} else {
				widthSide = side;
				heightSide = alignment === "end" ? "top" : "bottom";
			}
			const maximumClippingHeight = height - overflow.top - overflow.bottom;
			const maximumClippingWidth = width - overflow.left - overflow.right;
			const overflowAvailableHeight = min(height - overflow[heightSide], maximumClippingHeight);
			const overflowAvailableWidth = min(width - overflow[widthSide], maximumClippingWidth);
			const shiftData = state.middlewareData.shift;
			const noShift = !shiftData;
			let availableHeight = overflowAvailableHeight;
			let availableWidth = overflowAvailableWidth;
			if (shiftData != null && shiftData.enabled.x) availableWidth = maximumClippingWidth;
			if (shiftData != null && shiftData.enabled.y) availableHeight = maximumClippingHeight;
			if (noShift && !alignment) {
				if (isYAxis) availableWidth = width - 2 * max(overflow.left, overflow.right);
				else availableHeight = height - 2 * max(overflow.top, overflow.bottom);
			}
			await apply({
				...state,
				availableWidth,
				availableHeight
			});
			const nextDimensions = await platform.getDimensions(elements.floating);
			if (width !== nextDimensions.width || height !== nextDimensions.height) return { reset: { rects: true } };
			return {};
		}
	};
};
// node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function getCssDimensions(element) {
	const css = getComputedStyle$1(element);
	let width = parseFloat(css.width) || 0;
	let height = parseFloat(css.height) || 0;
	const hasOffset = isHTMLElement(element);
	const offsetWidth = hasOffset ? element.offsetWidth : width;
	const offsetHeight = hasOffset ? element.offsetHeight : height;
	const shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
	if (shouldFallback) {
		width = offsetWidth;
		height = offsetHeight;
	}
	return {
		width,
		height,
		$: shouldFallback
	};
}
function unwrapElement(element) {
	return !isElement(element) ? element.contextElement : element;
}
function getScale(element) {
	const domElement = unwrapElement(element);
	if (!isHTMLElement(domElement)) return createCoords(1);
	const rect = domElement.getBoundingClientRect();
	const { width, height, $ } = getCssDimensions(domElement);
	let x = ($ ? round(rect.width) : rect.width) / width;
	let y = ($ ? round(rect.height) : rect.height) / height;
	if (!x || !Number.isFinite(x)) x = 1;
	if (!y || !Number.isFinite(y)) y = 1;
	return {
		x,
		y
	};
}
var noOffsets = /*#__PURE__*/ createCoords(0);
function getVisualOffsets(element) {
	const win = getWindow(element);
	if (!isWebKit() || !win.visualViewport) return noOffsets;
	return {
		x: win.visualViewport.offsetLeft,
		y: win.visualViewport.offsetTop
	};
}
function shouldAddVisualOffsets(element, isFixed, floatingOffsetParent) {
	if (isFixed === void 0) isFixed = false;
	return !!floatingOffsetParent && isFixed && floatingOffsetParent === getWindow(element);
}
function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
	if (includeScale === void 0) includeScale = false;
	if (isFixedStrategy === void 0) isFixedStrategy = false;
	const clientRect = element.getBoundingClientRect();
	const domElement = unwrapElement(element);
	let scale = createCoords(1);
	if (includeScale) {
		if (offsetParent) {
			if (isElement(offsetParent)) scale = getScale(offsetParent);
		} else scale = getScale(element);
	}
	const visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent) ? getVisualOffsets(domElement) : createCoords(0);
	let x = (clientRect.left + visualOffsets.x) / scale.x;
	let y = (clientRect.top + visualOffsets.y) / scale.y;
	let width = clientRect.width / scale.x;
	let height = clientRect.height / scale.y;
	if (domElement && offsetParent) {
		const win = getWindow(domElement);
		const offsetWin = isElement(offsetParent) ? getWindow(offsetParent) : offsetParent;
		let currentWin = win;
		let currentIFrame = getFrameElement(currentWin);
		while (currentIFrame && offsetWin !== currentWin) {
			const iframeScale = getScale(currentIFrame);
			const iframeRect = currentIFrame.getBoundingClientRect();
			const css = getComputedStyle$1(currentIFrame);
			const left = iframeRect.left + (currentIFrame.clientLeft + parseFloat(css.paddingLeft)) * iframeScale.x;
			const top = iframeRect.top + (currentIFrame.clientTop + parseFloat(css.paddingTop)) * iframeScale.y;
			x *= iframeScale.x;
			y *= iframeScale.y;
			width *= iframeScale.x;
			height *= iframeScale.y;
			x += left;
			y += top;
			currentWin = getWindow(currentIFrame);
			currentIFrame = getFrameElement(currentWin);
		}
	}
	return rectToClientRect({
		width,
		height,
		x,
		y
	});
}
function getWindowScrollBarX(element, rect) {
	const leftScroll = getNodeScroll(element).scrollLeft;
	if (!rect) return getBoundingClientRect(getDocumentElement(element)).left + leftScroll;
	return rect.left + leftScroll;
}
function getHTMLOffset(documentElement, scroll) {
	const htmlRect = documentElement.getBoundingClientRect();
	return {
		x: htmlRect.left + scroll.scrollLeft - getWindowScrollBarX(documentElement, htmlRect),
		y: htmlRect.top + scroll.scrollTop
	};
}
function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
	let { elements, rect, offsetParent, strategy } = _ref;
	const isFixed = strategy === "fixed";
	const documentElement = getDocumentElement(offsetParent);
	const topLayer = elements ? isTopLayer(elements.floating) : false;
	if (offsetParent === documentElement || topLayer && isFixed) return rect;
	let scroll = {
		scrollLeft: 0,
		scrollTop: 0
	};
	let scale = createCoords(1);
	const offsets = createCoords(0);
	const isOffsetParentAnElement = isHTMLElement(offsetParent);
	if (isOffsetParentAnElement || !isFixed) {
		if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) scroll = getNodeScroll(offsetParent);
		if (isOffsetParentAnElement) {
			const offsetRect = getBoundingClientRect(offsetParent);
			scale = getScale(offsetParent);
			offsets.x = offsetRect.x + offsetParent.clientLeft;
			offsets.y = offsetRect.y + offsetParent.clientTop;
		}
	}
	const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
	return {
		width: rect.width * scale.x,
		height: rect.height * scale.y,
		x: rect.x * scale.x - scroll.scrollLeft * scale.x + offsets.x + htmlOffset.x,
		y: rect.y * scale.y - scroll.scrollTop * scale.y + offsets.y + htmlOffset.y
	};
}
function getClientRects(element) {
	return element.getClientRects ? Array.from(element.getClientRects()) : [];
}
function getDocumentRect(html) {
	const scroll = getNodeScroll(html);
	const body = html.ownerDocument.body;
	const width = max(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth);
	const height = max(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight);
	let x = -scroll.scrollLeft + getWindowScrollBarX(html);
	const y = -scroll.scrollTop;
	if (getComputedStyle$1(body).direction === "rtl") x += max(html.clientWidth, body.clientWidth) - width;
	return {
		width,
		height,
		x,
		y
	};
}
var SCROLLBAR_MAX = 25;
function getViewportRect(element, strategy, rootBoundary) {
	if (rootBoundary === void 0) rootBoundary = "viewport";
	const isLayoutViewport = rootBoundary === "layoutViewport";
	const win = getWindow(element);
	const html = getDocumentElement(element);
	const visualViewport = win.visualViewport;
	let width = html.clientWidth;
	let height = html.clientHeight;
	let x = 0;
	let y = 0;
	if (visualViewport) {
		const layoutRelativeClientCoords = !isWebKit() || strategy === "fixed";
		if (isLayoutViewport) {
			if (!layoutRelativeClientCoords) {
				x = -visualViewport.offsetLeft;
				y = -visualViewport.offsetTop;
			}
		} else {
			width = visualViewport.width;
			height = visualViewport.height;
			if (layoutRelativeClientCoords) {
				x = visualViewport.offsetLeft;
				y = visualViewport.offsetTop;
			}
		}
	}
	if (getWindowScrollBarX(html) <= 0) {
		const doc = html.ownerDocument;
		const body = doc.body;
		const bodyStyles = getComputedStyle(body);
		const bodyMarginInline = doc.compatMode === "CSS1Compat" ? parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight) || 0 : 0;
		const reservedWidth = Math.abs(html.clientWidth - body.clientWidth - bodyMarginInline);
		const gutter = getComputedStyle(html).scrollbarGutter === "stable both-edges" ? reservedWidth / 2 : reservedWidth;
		if (gutter <= SCROLLBAR_MAX) width -= gutter;
	}
	return {
		width,
		height,
		x,
		y
	};
}
function getInnerBoundingClientRect(element, strategy) {
	const clientRect = getBoundingClientRect(element, true, strategy === "fixed");
	const top = clientRect.top + element.clientTop;
	const left = clientRect.left + element.clientLeft;
	const scale = getScale(element);
	return {
		width: element.clientWidth * scale.x,
		height: element.clientHeight * scale.y,
		x: left * scale.x,
		y: top * scale.y
	};
}
function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
	let rect;
	if (clippingAncestor === "viewport" || clippingAncestor === "layoutViewport") rect = getViewportRect(element, strategy, clippingAncestor);
	else if (clippingAncestor === "document") rect = getDocumentRect(getDocumentElement(element));
	else if (isElement(clippingAncestor)) rect = getInnerBoundingClientRect(clippingAncestor, strategy);
	else {
		const visualOffsets = getVisualOffsets(element);
		rect = {
			x: clippingAncestor.x - visualOffsets.x,
			y: clippingAncestor.y - visualOffsets.y,
			width: clippingAncestor.width,
			height: clippingAncestor.height
		};
	}
	return rectToClientRect(rect);
}
function getClippingElementAncestors(element, cache) {
	const cachedResult = cache.get(element);
	if (cachedResult) return cachedResult;
	let result = getOverflowAncestors(element, [], false).filter((el) => isElement(el) && getNodeName(el) !== "body");
	let lastKeptComputedStyle = null;
	const elementIsFixed = getComputedStyle$1(element).position === "fixed";
	let currentNode = elementIsFixed ? getParentNode(element) : element;
	while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
		const computedStyle = getComputedStyle$1(currentNode);
		const currentNodeIsContaining = isContainingBlock(currentNode);
		const lastPosition = lastKeptComputedStyle ? lastKeptComputedStyle.position : elementIsFixed ? "fixed" : "";
		if (!currentNodeIsContaining && (lastPosition === "fixed" || lastPosition === "absolute" && computedStyle.position === "static")) result = result.filter((ancestor) => ancestor !== currentNode);
		else lastKeptComputedStyle = computedStyle;
		currentNode = getParentNode(currentNode);
	}
	cache.set(element, result);
	return result;
}
function getClippingRect(_ref) {
	let { element, boundary, rootBoundary, strategy } = _ref;
	const clippingAncestors = [...boundary === "clippingAncestors" ? isTopLayer(element) ? [] : getClippingElementAncestors(element, this._c) : [].concat(boundary), rootBoundary];
	const firstRect = getClientRectFromClippingAncestor(element, clippingAncestors[0], strategy);
	let top = firstRect.top;
	let right = firstRect.right;
	let bottom = firstRect.bottom;
	let left = firstRect.left;
	for (let i = 1; i < clippingAncestors.length; i++) {
		const rect = getClientRectFromClippingAncestor(element, clippingAncestors[i], strategy);
		top = max(rect.top, top);
		right = min(rect.right, right);
		bottom = min(rect.bottom, bottom);
		left = max(rect.left, left);
	}
	return {
		width: right - left,
		height: bottom - top,
		x: left,
		y: top
	};
}
function getDimensions(element) {
	const { width, height } = getCssDimensions(element);
	return {
		width,
		height
	};
}
function getRectRelativeToOffsetParent(element, offsetParent, strategy) {
	const isOffsetParentAnElement = isHTMLElement(offsetParent);
	const documentElement = getDocumentElement(offsetParent);
	const isFixed = strategy === "fixed";
	const rect = getBoundingClientRect(element, true, isFixed, offsetParent);
	let scroll = {
		scrollLeft: 0,
		scrollTop: 0
	};
	const offsets = createCoords(0);
	if (isOffsetParentAnElement || !isFixed) {
		if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) scroll = getNodeScroll(offsetParent);
		if (isOffsetParentAnElement) {
			const offsetRect = getBoundingClientRect(offsetParent, true, isFixed, offsetParent);
			offsets.x = offsetRect.x + offsetParent.clientLeft;
			offsets.y = offsetRect.y + offsetParent.clientTop;
		}
	}
	if (!isOffsetParentAnElement && documentElement) offsets.x = getWindowScrollBarX(documentElement);
	const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
	return {
		x: rect.left + scroll.scrollLeft - offsets.x - htmlOffset.x,
		y: rect.top + scroll.scrollTop - offsets.y - htmlOffset.y,
		width: rect.width,
		height: rect.height
	};
}
function isStaticPositioned(element) {
	return getComputedStyle$1(element).position === "static";
}
function getTrueOffsetParent(element, polyfill) {
	if (!isHTMLElement(element) || getComputedStyle$1(element).position === "fixed") return null;
	if (polyfill) return polyfill(element);
	let rawOffsetParent = element.offsetParent;
	if (getDocumentElement(element) === rawOffsetParent) rawOffsetParent = rawOffsetParent.ownerDocument.body;
	return rawOffsetParent;
}
function getOffsetParent(element, polyfill) {
	const win = getWindow(element);
	if (isTopLayer(element)) return win;
	if (!isHTMLElement(element)) {
		let svgOffsetParent = getParentNode(element);
		while (svgOffsetParent && !isLastTraversableNode(svgOffsetParent)) {
			if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) return svgOffsetParent;
			svgOffsetParent = getParentNode(svgOffsetParent);
		}
		return win;
	}
	let offsetParent = getTrueOffsetParent(element, polyfill);
	while (offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent)) offsetParent = getTrueOffsetParent(offsetParent, polyfill);
	if (offsetParent && isLastTraversableNode(offsetParent) && isStaticPositioned(offsetParent) && !isContainingBlock(offsetParent)) return win;
	return offsetParent || getContainingBlock(element) || win;
}
var getElementRects = async function(data) {
	const getOffsetParentFn = this.getOffsetParent || getOffsetParent;
	const floatingDimensions = await (0, this.getDimensions)(data.floating);
	return {
		reference: getRectRelativeToOffsetParent(data.reference, await getOffsetParentFn(data.floating), data.strategy),
		floating: {
			x: 0,
			y: 0,
			width: floatingDimensions.width,
			height: floatingDimensions.height
		}
	};
};
function isRTL(element) {
	return getComputedStyle$1(element).direction === "rtl";
}
var platform = {
	convertOffsetParentRelativeRectToViewportRelativeRect,
	getDocumentElement,
	getClippingRect,
	getOffsetParent,
	getElementRects,
	getClientRects,
	getDimensions,
	getScale,
	isElement,
	isRTL
};
function rectsAreEqual(a, b) {
	return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}
function observeMove(element, onMove, ancestorResize) {
	let io = null;
	let timeoutId;
	const root = getDocumentElement(element);
	function cleanup() {
		var _io;
		clearTimeout(timeoutId);
		(_io = io) == null || _io.disconnect();
		io = null;
	}
	function refresh(skip, threshold) {
		if (skip === void 0) skip = false;
		if (threshold === void 0) threshold = 1;
		cleanup();
		const elementRectForRootMargin = element.getBoundingClientRect();
		const { left, top, width, height } = elementRectForRootMargin;
		if (!skip) onMove();
		if (!width || !height) return;
		const insetTop = floor(top);
		const insetRight = floor(root.clientWidth - (left + width));
		const insetBottom = floor(root.clientHeight - (top + height));
		const insetLeft = floor(left);
		const options = {
			rootMargin: -insetTop + "px " + -insetRight + "px " + -insetBottom + "px " + -insetLeft + "px",
			threshold: max(0, min(1, threshold)) || 1
		};
		let isFirstUpdate = true;
		function handleObserve(entries) {
			const ratio = entries[0].intersectionRatio;
			if (!rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect())) return refresh();
			if (ratio !== threshold) {
				if (!isFirstUpdate) return refresh();
				if (!ratio) timeoutId = setTimeout(() => {
					refresh(false, 1e-7);
				}, 1e3);
				else refresh(false, ratio);
			}
			isFirstUpdate = false;
		}
		try {
			io = new IntersectionObserver(handleObserve, {
				...options,
				root: root.ownerDocument
			});
		} catch (_e) {
			io = new IntersectionObserver(handleObserve, options);
		}
		io.observe(element);
	}
	const win = getWindow(element);
	const handleResize = () => refresh(ancestorResize);
	win.addEventListener("resize", handleResize);
	refresh(true);
	return () => {
		win.removeEventListener("resize", handleResize);
		cleanup();
	};
}
/**
* Automatically updates the position of the floating element when necessary.
* Should only be called when the floating element is mounted on the DOM or
* visible on the screen.
* @returns cleanup function that should be invoked when the floating element is
* removed from the DOM or hidden from the screen.
* @see https://floating-ui.com/docs/autoUpdate
*/
function autoUpdate(reference, floating, update, options) {
	if (options === void 0) options = {};
	const { ancestorScroll = true, ancestorResize = true, elementResize = typeof ResizeObserver === "function", layoutShift = typeof IntersectionObserver === "function", animationFrame = false } = options;
	const referenceEl = unwrapElement(reference);
	const ancestors = ancestorScroll || ancestorResize ? [...referenceEl ? getOverflowAncestors(referenceEl) : [], ...floating ? getOverflowAncestors(floating) : []] : [];
	ancestors.forEach((ancestor) => {
		ancestorScroll && ancestor.addEventListener("scroll", update);
		ancestorResize && ancestor.addEventListener("resize", update);
	});
	const cleanupIo = referenceEl && layoutShift ? observeMove(referenceEl, update, ancestorResize) : null;
	let reobserveFrame = -1;
	let resizeObserver = null;
	if (elementResize) {
		resizeObserver = new ResizeObserver((_ref) => {
			let [firstEntry] = _ref;
			if (firstEntry && firstEntry.target === referenceEl && resizeObserver && floating) {
				resizeObserver.unobserve(floating);
				cancelAnimationFrame(reobserveFrame);
				reobserveFrame = requestAnimationFrame(() => {
					var _resizeObserver;
					(_resizeObserver = resizeObserver) == null || _resizeObserver.observe(floating);
				});
			}
			update();
		});
		if (referenceEl && !animationFrame) resizeObserver.observe(referenceEl);
		if (floating) resizeObserver.observe(floating);
	}
	let frameId;
	let prevRefRect = animationFrame ? getBoundingClientRect(reference) : null;
	if (animationFrame) frameLoop();
	function frameLoop() {
		const nextRefRect = getBoundingClientRect(reference);
		if (prevRefRect && !rectsAreEqual(prevRefRect, nextRefRect)) update();
		prevRefRect = nextRefRect;
		frameId = requestAnimationFrame(frameLoop);
	}
	update();
	return () => {
		var _resizeObserver2;
		ancestors.forEach((ancestor) => {
			ancestorScroll && ancestor.removeEventListener("scroll", update);
			ancestorResize && ancestor.removeEventListener("resize", update);
		});
		cleanupIo?.();
		(_resizeObserver2 = resizeObserver) == null || _resizeObserver2.disconnect();
		resizeObserver = null;
		if (animationFrame) cancelAnimationFrame(frameId);
	};
}
/**
* Modifies the placement by translating the floating element along the
* specified axes.
* A number (shorthand for `mainAxis` or distance), or an axes configuration
* object may be passed.
* @see https://floating-ui.com/docs/offset
*/
var offset$2 = offset$1;
/**
* Optimizes the visibility of the floating element by shifting it in order to
* keep it in view when it will overflow the clipping boundary.
* @see https://floating-ui.com/docs/shift
*/
var shift$2 = shift$1;
/**
* Optimizes the visibility of the floating element by flipping the `placement`
* in order to keep it in view when the preferred placement(s) will overflow the
* clipping boundary. Alternative to `autoPlacement`.
* @see https://floating-ui.com/docs/flip
*/
var flip$2 = flip$1;
/**
* Provides data that allows you to change the size of the floating element —
* for instance, prevent it from overflowing the clipping boundary or match the
* width of the reference element.
* @see https://floating-ui.com/docs/size
*/
var size$2 = size$1;
/**
* Provides data to hide the floating element in applicable situations, such as
* when it is not in the same clipping context as the reference element.
* @see https://floating-ui.com/docs/hide
*/
var hide$3 = hide$1;
/**
* Provides data to position an inner element of the floating element so that it
* appears centered to the reference element.
* @see https://floating-ui.com/docs/arrow
*/
var arrow$2 = arrow$4;
/**
* Built-in `limiter` that will stop `shift()` at a certain point.
*/
var limitShift$2 = limitShift$1;
/**
* Computes the `x` and `y` coordinates that will place the floating element
* next to a given reference element.
*/
var computePosition = (reference, floating, options) => {
	const cache = /* @__PURE__ */ new Map();
	const mergedOptions = options != null ? options : {};
	const platformWithCache = {
		...platform,
		...mergedOptions.platform,
		_c: cache
	};
	return computePosition$1(reference, floating, {
		...mergedOptions,
		platform: platformWithCache
	});
};
// node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs
var index = typeof document !== "undefined" ? import_react.useLayoutEffect : function noop() {};
function deepEqual(a, b) {
	if (a === b) return true;
	if (typeof a !== typeof b) return false;
	if (typeof a === "function" && a.toString() === b.toString()) return true;
	let length;
	let i;
	let keys;
	if (a && b && typeof a === "object") {
		if (Array.isArray(a)) {
			length = a.length;
			if (length !== b.length) return false;
			for (i = length; i-- !== 0;) if (!deepEqual(a[i], b[i])) return false;
			return true;
		}
		keys = Object.keys(a);
		length = keys.length;
		if (length !== Object.keys(b).length) return false;
		for (i = length; i-- !== 0;) if (!{}.hasOwnProperty.call(b, keys[i])) return false;
		for (i = length; i-- !== 0;) {
			const key = keys[i];
			if (key === "_owner" && a.$$typeof) continue;
			if (!deepEqual(a[key], b[key])) return false;
		}
		return true;
	}
	return a !== a && b !== b;
}
function getDPR(element) {
	if (typeof window === "undefined") return 1;
	return (element.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function roundByDPR(element, value) {
	const dpr = getDPR(element);
	return Math.round(value * dpr) / dpr;
}
function useLatestRef(value) {
	const ref = import_react.useRef(value);
	index(() => {
		ref.current = value;
	});
	return ref;
}
/**
* Provides data to position a floating element.
* @see https://floating-ui.com/docs/useFloating
*/
function useFloating(options) {
	if (options === void 0) options = {};
	const { placement = "bottom", strategy = "absolute", middleware = [], platform, elements: { reference: externalReference, floating: externalFloating } = {}, transform = true, whileElementsMounted, open } = options;
	const [data, setData] = import_react.useState({
		x: 0,
		y: 0,
		strategy,
		placement,
		middlewareData: {},
		isPositioned: false
	});
	const [latestMiddleware, setLatestMiddleware] = import_react.useState(middleware);
	if (!deepEqual(latestMiddleware, middleware)) setLatestMiddleware(middleware);
	const [_reference, _setReference] = import_react.useState(null);
	const [_floating, _setFloating] = import_react.useState(null);
	const setReference = import_react.useCallback((node) => {
		if (node !== referenceRef.current) {
			referenceRef.current = node;
			_setReference(node);
		}
	}, []);
	const setFloating = import_react.useCallback((node) => {
		if (node !== floatingRef.current) {
			floatingRef.current = node;
			_setFloating(node);
		}
	}, []);
	const referenceEl = externalReference || _reference;
	const floatingEl = externalFloating || _floating;
	const referenceRef = import_react.useRef(null);
	const floatingRef = import_react.useRef(null);
	const dataRef = import_react.useRef(data);
	const hasWhileElementsMounted = whileElementsMounted != null;
	const whileElementsMountedRef = useLatestRef(whileElementsMounted);
	const platformRef = useLatestRef(platform);
	const openRef = useLatestRef(open);
	const update = import_react.useCallback(() => {
		if (!referenceRef.current || !floatingRef.current) return;
		const config = {
			placement,
			strategy,
			middleware: latestMiddleware
		};
		if (platformRef.current) config.platform = platformRef.current;
		computePosition(referenceRef.current, floatingRef.current, config).then((data) => {
			const fullData = {
				...data,
				isPositioned: openRef.current !== false
			};
			if (isMountedRef.current && !deepEqual(dataRef.current, fullData)) {
				dataRef.current = fullData;
				import_react_dom.flushSync(() => {
					setData(fullData);
				});
			}
		});
	}, [
		latestMiddleware,
		placement,
		strategy,
		platformRef,
		openRef
	]);
	index(() => {
		if (open === false && dataRef.current.isPositioned) {
			dataRef.current.isPositioned = false;
			setData((data) => ({
				...data,
				isPositioned: false
			}));
		}
	}, [open]);
	const isMountedRef = import_react.useRef(false);
	index(() => {
		isMountedRef.current = true;
		return () => {
			isMountedRef.current = false;
		};
	}, []);
	index(() => {
		if (referenceEl) referenceRef.current = referenceEl;
		if (floatingEl) floatingRef.current = floatingEl;
		if (referenceEl && floatingEl) {
			if (whileElementsMountedRef.current) return whileElementsMountedRef.current(referenceEl, floatingEl, update);
			update();
		}
	}, [
		referenceEl,
		floatingEl,
		update,
		whileElementsMountedRef,
		hasWhileElementsMounted
	]);
	const refs = import_react.useMemo(() => ({
		reference: referenceRef,
		floating: floatingRef,
		setReference,
		setFloating
	}), [setReference, setFloating]);
	const elements = import_react.useMemo(() => ({
		reference: referenceEl,
		floating: floatingEl
	}), [referenceEl, floatingEl]);
	const floatingStyles = import_react.useMemo(() => {
		const initialStyles = {
			position: strategy,
			left: 0,
			top: 0
		};
		if (!elements.floating) return initialStyles;
		const x = roundByDPR(elements.floating, data.x);
		const y = roundByDPR(elements.floating, data.y);
		if (transform) return {
			...initialStyles,
			transform: "translate(" + x + "px, " + y + "px)",
			...getDPR(elements.floating) >= 1.5 && { willChange: "transform" }
		};
		return {
			position: strategy,
			left: x,
			top: y
		};
	}, [
		strategy,
		transform,
		elements.floating,
		data.x,
		data.y
	]);
	return import_react.useMemo(() => ({
		...data,
		update,
		refs,
		elements,
		floatingStyles
	}), [
		data,
		update,
		refs,
		elements,
		floatingStyles
	]);
}
/**
* Provides data to position an inner element of the floating element so that it
* appears centered to the reference element.
* This wraps the core `arrow` middleware to allow React refs as the element.
* @see https://floating-ui.com/docs/arrow
*/
var arrow$1 = (options) => {
	function isRef(value) {
		return {}.hasOwnProperty.call(value, "current");
	}
	return {
		name: "arrow",
		options,
		fn(state) {
			const { element, padding } = typeof options === "function" ? options(state) : options;
			if (element && isRef(element)) {
				if (element.current != null) return arrow$2({
					element: element.current,
					padding
				}).fn(state);
				return {};
			}
			if (element) return arrow$2({
				element,
				padding
			}).fn(state);
			return {};
		}
	};
};
/**
* Modifies the placement by translating the floating element along the
* specified axes.
* A number (shorthand for `mainAxis` or distance), or an axes configuration
* object may be passed.
* @see https://floating-ui.com/docs/offset
*/
var offset = (options, deps) => {
	const result = offset$2(options);
	return {
		name: result.name,
		fn: result.fn,
		options: [options, deps]
	};
};
/**
* Optimizes the visibility of the floating element by shifting it in order to
* keep it in view when it will overflow the clipping boundary.
* @see https://floating-ui.com/docs/shift
*/
var shift = (options, deps) => {
	const result = shift$2(options);
	return {
		name: result.name,
		fn: result.fn,
		options: [options, deps]
	};
};
/**
* Built-in `limiter` that will stop `shift()` at a certain point.
*/
var limitShift = (options, deps) => {
	return {
		fn: limitShift$2(options).fn,
		options: [options, deps]
	};
};
/**
* Optimizes the visibility of the floating element by flipping the `placement`
* in order to keep it in view when the preferred placement(s) will overflow the
* clipping boundary. Alternative to `autoPlacement`.
* @see https://floating-ui.com/docs/flip
*/
var flip = (options, deps) => {
	const result = flip$2(options);
	return {
		name: result.name,
		fn: result.fn,
		options: [options, deps]
	};
};
/**
* Provides data that allows you to change the size of the floating element —
* for instance, prevent it from overflowing the clipping boundary or match the
* width of the reference element.
* @see https://floating-ui.com/docs/size
*/
var size = (options, deps) => {
	const result = size$2(options);
	return {
		name: result.name,
		fn: result.fn,
		options: [options, deps]
	};
};
/**
* Provides data to hide the floating element in applicable situations, such as
* when it is not in the same clipping context as the reference element.
* @see https://floating-ui.com/docs/hide
*/
var hide$2 = (options, deps) => {
	const result = hide$3(options);
	return {
		name: result.name,
		fn: result.fn,
		options: [options, deps]
	};
};
/**
* Provides data to position an inner element of the floating element so that it
* appears centered to the reference element.
* This wraps the core `arrow` middleware to allow React refs as the element.
* @see https://floating-ui.com/docs/arrow
*/
var arrow$3 = (options, deps) => {
	const result = arrow$1(options);
	return {
		name: result.name,
		fn: result.fn,
		options: [options, deps]
	};
};
// node_modules/@base-ui/react/utils/popups/interactions/useListNavigation.mjs
function doSwitch(orientation, vertical, horizontal) {
	switch (orientation) {
		case "vertical": return vertical;
		case "horizontal": return horizontal;
		default: return vertical || horizontal;
	}
}
function isMainOrientationKey(key, orientation) {
	return doSwitch(orientation, key === "ArrowUp" || key === "ArrowDown", key === "ArrowLeft" || key === "ArrowRight");
}
function isMainOrientationToEndKey(key, orientation, rtl) {
	return doSwitch(orientation, key === "ArrowDown", rtl ? key === "ArrowLeft" : key === "ArrowRight") || key === "Enter" || key === " " || key === "";
}
function isCrossOrientationOpenKey(key, orientation, rtl) {
	return doSwitch(orientation, rtl ? key === ARROW_LEFT$1 : key === ARROW_RIGHT$1, key === ARROW_DOWN$1);
}
function isCrossOrientationCloseKey(key, orientation, rtl, grid) {
	const vertical = rtl ? key === ARROW_RIGHT$1 : key === ARROW_LEFT$1;
	const horizontal = key === ARROW_UP$1;
	if (orientation === "both" || orientation === "horizontal" && grid) return key === "Escape";
	return doSwitch(orientation, vertical, horizontal);
}
/**
* Adds arrow key-based navigation of a list of items, either using real DOM
* focus or virtual focus.
* @see https://floating-ui.com/docs/useListNavigation
*/
function useListNavigation(store, props) {
	const { listRef, activeIndex, onNavigate: onNavigateProp = () => {}, enabled = true, selectedIndex = null, allowEscape = false, loopFocus = false, nested = false, rtl = false, virtual = false, focusItemOnOpen = "auto", focusItemOnHover = true, openOnArrowKeyDown = true, disabledIndices = void 0, orientation = "vertical", triggerOrientation = orientation, parentOrientation, id, resetOnPointerLeave = true, nestedReturnFocusRef, grid: navigateGrid, closeOnTab = false } = props;
	const isGrid = navigateGrid != null;
	const open = store.useState("open");
	const positionerElement = store.useState("positionerElement");
	const anchorElement = store.useState("anchorElement");
	const storeContext = store.context;
	const floatingFocusElement = getFloatingFocusElement(positionerElement);
	const typeableComboboxReference = isTypeableCombobox(anchorElement);
	const floatingFocusElementRef = useValueAsRef(floatingFocusElement);
	const tree = store.useState("popupTree");
	const focusItemOnOpenRef = import_react.useRef(focusItemOnOpen);
	const indexRef = import_react.useRef(selectedIndex ?? -1);
	const keyRef = import_react.useRef(null);
	const isPointerModalityRef = import_react.useRef(true);
	const onNavigate = useStableCallback((event) => {
		onNavigateProp(indexRef.current === -1 ? null : indexRef.current, event);
	});
	const previousMountedRef = import_react.useRef(!!positionerElement);
	const previousOpenRef = import_react.useRef(open);
	const forceSyncFocusRef = import_react.useRef(false);
	const forceScrollIntoViewRef = import_react.useRef(false);
	const cancelQueuedFocusRef = import_react.useRef(null);
	const disabledIndicesRef = useValueAsRef(disabledIndices);
	const latestOpenRef = useValueAsRef(open);
	const selectedIndexRef = useValueAsRef(selectedIndex);
	const resetOnPointerLeaveRef = useValueAsRef(resetOnPointerLeave);
	const focusFrame = useAnimationFrame();
	const waitForListPopulatedFrame = useAnimationFrame();
	const focusItem = useStableCallback(() => {
		focusFrame.cancel();
		function runFocus(item) {
			if (!virtual) cancelQueuedFocusRef.current = enqueueFocus(item, {
				sync: forceSyncFocusRef.current,
				preventScroll: true
			});
		}
		const initialItem = listRef.current[indexRef.current];
		const forceScrollIntoView = forceScrollIntoViewRef.current;
		if (initialItem) runFocus(initialItem);
		const focusWaitedItem = () => {
			const waitedItem = listRef.current[indexRef.current] || initialItem;
			if (!waitedItem) return;
			if (!initialItem) runFocus(waitedItem);
			if (forceScrollIntoView || !isPointerModalityRef.current) waitedItem.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			});
		};
		if (forceSyncFocusRef.current) focusWaitedItem();
		else focusFrame.request(focusWaitedItem);
	});
	useIsoLayoutEffect(() => {
		storeContext.orientation = orientation;
	}, [storeContext, orientation]);
	useIsoLayoutEffect(() => {
		if (!open) keyRef.current = null;
	}, [open]);
	useIsoLayoutEffect(() => {
		if (!open || focusItemOnOpen !== "auto") focusItemOnOpenRef.current = focusItemOnOpen;
	}, [open, focusItemOnOpen]);
	useIsoLayoutEffect(() => {
		if (!enabled) return;
		if (open && positionerElement) {
			indexRef.current = selectedIndex ?? -1;
			if (focusItemOnOpenRef.current && selectedIndex != null) {
				forceScrollIntoViewRef.current = true;
				onNavigate();
			}
		} else if (previousMountedRef.current) {
			indexRef.current = -1;
			onNavigate();
		}
	}, [
		enabled,
		open,
		positionerElement,
		selectedIndex,
		onNavigate
	]);
	useIsoLayoutEffect(() => {
		if (!enabled) return;
		if (!open) {
			forceSyncFocusRef.current = false;
			return;
		}
		if (!positionerElement) return;
		if (activeIndex == null) {
			forceSyncFocusRef.current = false;
			if (selectedIndexRef.current != null) return;
			if (previousMountedRef.current) {
				indexRef.current = -1;
				focusItem();
			}
			if ((!previousOpenRef.current || !previousMountedRef.current) && focusItemOnOpenRef.current && (keyRef.current != null || focusItemOnOpenRef.current === true)) {
				let runs = 0;
				const waitForListPopulated = () => {
					if (listRef.current[0] == null) {
						if (runs === 0) queueMicrotask(waitForListPopulated);
						else if (runs === 1) waitForListPopulatedFrame.request(waitForListPopulated);
						runs += 1;
					} else {
						indexRef.current = keyRef.current == null || isMainOrientationToEndKey(keyRef.current, triggerOrientation, rtl) || nested ? getMinListIndex(listRef) : getMaxListIndex(listRef);
						keyRef.current = null;
						onNavigate();
					}
				};
				waitForListPopulated();
			}
		} else if (!isIndexOutOfListBounds(listRef.current, activeIndex)) {
			indexRef.current = activeIndex;
			focusItem();
			forceScrollIntoViewRef.current = false;
		}
	}, [
		enabled,
		open,
		positionerElement,
		activeIndex,
		selectedIndexRef,
		nested,
		listRef,
		triggerOrientation,
		rtl,
		onNavigate,
		focusItem,
		waitForListPopulatedFrame
	]);
	useIsoLayoutEffect(() => {
		if (!enabled || positionerElement || !tree || virtual || !previousMountedRef.current) return;
		const parent = tree.getNode(store.select("popupParentNodeId"))?.context?.elements.floating;
		const activeEl = activeElement(ownerDocument(anchorElement ?? parent ?? null));
		const treeContainsActiveEl = tree.nodes.some((node) => contains(node.context?.elements.floating, activeEl));
		if (parent && !treeContainsActiveEl && isPointerModalityRef.current) parent.focus({ preventScroll: true });
	}, [
		enabled,
		positionerElement,
		anchorElement,
		tree,
		store,
		virtual
	]);
	useIsoLayoutEffect(() => {
		previousOpenRef.current = open;
		previousMountedRef.current = !!positionerElement;
	});
	const hasActiveIndex = activeIndex != null;
	const syncCurrentTarget = useStableCallback((event) => {
		if (!latestOpenRef.current) return;
		const index = listRef.current.indexOf(event.currentTarget);
		if (index !== -1 && (indexRef.current !== index || activeIndex !== index)) {
			indexRef.current = index;
			onNavigate(event);
		}
	});
	const getParentOrientation = useStableCallback(() => {
		return parentOrientation ?? tree?.getNode(store.select("popupParentNodeId"))?.context?.rootStore.context.orientation;
	});
	const getMinEnabledIndex = useStableCallback(() => {
		return getMinListIndex(listRef, disabledIndicesRef.current);
	});
	const commonOnKeyDown = useStableCallback((event) => {
		isPointerModalityRef.current = false;
		forceSyncFocusRef.current = true;
		if (event.which === 229) return;
		if (!latestOpenRef.current && event.currentTarget === floatingFocusElementRef.current) return;
		if (nested && isCrossOrientationCloseKey(event.key, orientation, rtl, isGrid)) {
			if (!isMainOrientationKey(event.key, getParentOrientation())) stopEvent(event);
			store.setOpen(false, createChangeEventDetails(listNavigation, event.nativeEvent));
			const returnElement = nestedReturnFocusRef?.current ?? anchorElement;
			if (isHTMLElement(returnElement)) returnElement.focus();
			return;
		}
		if (activeIndex != null && activeIndex !== indexRef.current && !isIndexOutOfListBounds(listRef.current, activeIndex)) indexRef.current = activeIndex;
		const currentIndex = indexRef.current;
		const minIndex = getMinListIndex(listRef, disabledIndices);
		const maxIndex = getMaxListIndex(listRef, disabledIndices);
		if (!typeableComboboxReference) {
			if (event.key === "Home") {
				stopEvent(event);
				indexRef.current = minIndex;
				onNavigate(event);
			}
			if (event.key === "End") {
				stopEvent(event);
				indexRef.current = maxIndex;
				onNavigate(event);
			}
		}
		if (navigateGrid != null) {
			const index = navigateGrid(event, indexRef.current, listRef, orientation, loopFocus, rtl, disabledIndices, minIndex, maxIndex);
			if (index != null && index !== indexRef.current) {
				indexRef.current = index;
				onNavigate(event);
			}
			if (orientation === "both") return;
		}
		if (isMainOrientationKey(event.key, orientation)) {
			stopEvent(event);
			const focusedElement = activeElement(event.currentTarget.ownerDocument);
			if (open && !virtual && contains(event.currentTarget, focusedElement) && !listRef.current.some((item) => item != null && contains(item, focusedElement))) {
				indexRef.current = isMainOrientationToEndKey(event.key, orientation, rtl) ? minIndex : maxIndex;
				onNavigate(event);
				if (activeIndex === indexRef.current) focusItem();
				return;
			}
			const { index, wrapped } = getNextListIndex(listRef.current, currentIndex, {
				decrement: !isMainOrientationToEndKey(event.key, orientation, rtl),
				loopFocus,
				allowEscape,
				disabledIndices,
				minIndex,
				maxIndex
			});
			if (wrapped) forceSyncFocusRef.current = false;
			indexRef.current = index;
			onNavigate(event);
		}
	});
	const item = import_react.useMemo(() => {
		return {
			onFocus(event) {
				forceSyncFocusRef.current = true;
				syncCurrentTarget(event);
			},
			onMouseMove(event) {
				if (isStationaryWebKitPointer(event)) return;
				forceSyncFocusRef.current = true;
				forceScrollIntoViewRef.current = false;
				if (focusItemOnHover) syncCurrentTarget(event);
			},
			onPointerLeave(event) {
				if (!latestOpenRef.current || !isPointerModalityRef.current || event.pointerType === "touch") return;
				forceSyncFocusRef.current = true;
				if (!resetOnPointerLeaveRef.current) return;
				const relatedTarget = isElement(event.relatedTarget) ? event.relatedTarget : null;
				if (!focusItemOnHover || listRef.current.some((item) => contains(item, relatedTarget))) return;
				cancelQueuedFocusRef.current?.();
				cancelQueuedFocusRef.current = null;
				indexRef.current = -1;
				onNavigate(event);
				if (!virtual) {
					const floatingFocusEl = floatingFocusElementRef.current;
					const activeEl = activeElement(ownerDocument(floatingFocusEl));
					if (floatingFocusEl && contains(floatingFocusEl, activeEl)) floatingFocusEl.focus({ preventScroll: true });
				}
			}
		};
	}, [
		syncCurrentTarget,
		latestOpenRef,
		floatingFocusElementRef,
		focusItemOnHover,
		listRef,
		onNavigate,
		resetOnPointerLeaveRef,
		virtual
	]);
	const ariaActiveDescendantProp = import_react.useMemo(() => {
		return virtual && open && hasActiveIndex && { "aria-activedescendant": `${id}-${activeIndex}` };
	}, [
		virtual,
		open,
		hasActiveIndex,
		id,
		activeIndex
	]);
	const floating = import_react.useMemo(() => {
		return {
			...!typeableComboboxReference ? ariaActiveDescendantProp : {},
			onKeyDown(event) {
				if (event.key === "Tab" && (event.shiftKey || closeOnTab) && open && !virtual) {
					const target = getTarget(event.nativeEvent);
					if (target && !contains(floatingFocusElementRef.current, target)) return;
					stopEvent(event);
					const details = createChangeEventDetails(focusOut, event.nativeEvent);
					store.setOpen(false, details);
					const returnElement = nestedReturnFocusRef?.current ?? anchorElement;
					if (!details.isCanceled && isHTMLElement(returnElement)) returnElement.focus();
					return;
				}
				commonOnKeyDown(event);
			},
			onPointerMove(event) {
				if (isStationaryWebKitPointer(event)) return;
				isPointerModalityRef.current = true;
			}
		};
	}, [
		ariaActiveDescendantProp,
		commonOnKeyDown,
		floatingFocusElementRef,
		typeableComboboxReference,
		store,
		open,
		virtual,
		anchorElement,
		nestedReturnFocusRef,
		closeOnTab
	]);
	const trigger = import_react.useMemo(() => {
		function openOnNavigationKeyDown(event) {
			store.setOpen(true, createChangeEventDetails(listNavigation, event.nativeEvent, event.currentTarget));
		}
		function checkVirtualMouse(event) {
			if (focusItemOnOpen === "auto" && isVirtualClick(event.nativeEvent)) focusItemOnOpenRef.current = !virtual;
		}
		function checkVirtualPointer(event) {
			focusItemOnOpenRef.current = focusItemOnOpen;
			if (focusItemOnOpen === "auto" && isVirtualPointerEvent(event.nativeEvent)) focusItemOnOpenRef.current = true;
		}
		return {
			onKeyDown(event) {
				const currentOpen = store.select("open");
				isPointerModalityRef.current = false;
				const isArrowKey = event.key.startsWith("Arrow");
				const isParentCrossOpenKey = isCrossOrientationOpenKey(event.key, getParentOrientation(), rtl);
				const isMainKey = isMainOrientationKey(event.key, currentOpen ? orientation : triggerOrientation);
				const isNavigationKey = (nested ? isParentCrossOpenKey : isMainKey) || event.key === "Enter" || event.key.trim() === "";
				if (virtual && currentOpen && (!nested || isTypeableElement(event.currentTarget))) return commonOnKeyDown(event);
				if (!currentOpen && !openOnArrowKeyDown && isArrowKey) return;
				if (isNavigationKey) {
					const isParentMainKey = isMainOrientationKey(event.key, getParentOrientation());
					keyRef.current = nested && isParentMainKey ? null : event.key;
				}
				if (nested) {
					if (isParentCrossOpenKey) {
						stopEvent(event);
						if (currentOpen) {
							indexRef.current = getMinEnabledIndex();
							onNavigate(event);
							if (virtual) floatingFocusElementRef.current?.focus();
						} else openOnNavigationKeyDown(event);
					}
					return;
				}
				if (isMainKey) {
					if (selectedIndexRef.current != null) indexRef.current = selectedIndexRef.current;
					stopEvent(event);
					if (!currentOpen && openOnArrowKeyDown) openOnNavigationKeyDown(event);
					else commonOnKeyDown(event);
					if (currentOpen) onNavigate(event);
				}
			},
			onFocus(event) {
				if (event.target !== event.currentTarget) return;
				if (store.select("open") && !virtual) {
					indexRef.current = -1;
					onNavigate(event);
				}
			},
			onPointerDown: checkVirtualPointer,
			onPointerEnter: checkVirtualPointer,
			onMouseDown: checkVirtualMouse,
			onClick: checkVirtualMouse
		};
	}, [
		commonOnKeyDown,
		focusItemOnOpen,
		getMinEnabledIndex,
		nested,
		onNavigate,
		store,
		openOnArrowKeyDown,
		orientation,
		triggerOrientation,
		getParentOrientation,
		rtl,
		selectedIndexRef,
		virtual,
		floatingFocusElementRef
	]);
	const reference = import_react.useMemo(() => {
		return {
			...ariaActiveDescendantProp,
			...trigger
		};
	}, [ariaActiveDescendantProp, trigger]);
	return import_react.useMemo(() => enabled ? {
		reference,
		floating,
		item,
		trigger
	} : {}, [
		enabled,
		reference,
		floating,
		trigger,
		item
	]);
}
// node_modules/@base-ui/react/utils/popups/interactions/gridNavigation.mjs
/**
* Positional arguments are deliberate: property names of an options object
* don't minify, and the signature is locked to the caller via `typeof` on the
* `grid` option of `useListNavigation`.
*
* The injected grid navigator only ever operates on a uniform 1x1 grid (sizes are
* always `1x1` and packing is never dense), so the cell-map machinery that supports
* multi-cell items collapses to an identity transform over the item list. Calling
* `getGridNavigatedIndex` directly keeps the cell-map helpers
* (`createGridCellMap`/`getGridCellIndexOfCorner`/`getGridCellIndices`) out of
* grid-combobox bundles.
*/
function gridNavigation(event, prevIndex, listRef, orientation, loopFocus, rtl, disabledIndices, minIndex, maxIndex, cols = 2) {
	const nextIndex = getGridNavigatedIndex(listRef.current, {
		event,
		orientation,
		loopFocus,
		rtl,
		cols,
		disabledIndices,
		minIndex,
		maxIndex,
		prevIndex: prevIndex > maxIndex ? minIndex : prevIndex,
		stopEvent: true
	});
	return isIndexOutOfListBounds(listRef.current, nextIndex) ? void 0 : nextIndex;
}
// node_modules/@base-ui/react/utils/getHighlightReason.mjs
/**
* The `onItemHighlighted` reason for a list navigation event, matching the event type that the
* reason promises in its details.
*/
function getHighlightReason(event) {
	if (event == null) return none;
	if (event.type.startsWith("key")) return keyboard;
	if (event.type.startsWith("mouse") || event.type.startsWith("pointer")) return pointer;
	return none;
}
// node_modules/@base-ui/react/combobox/root/ComboboxRootContext.mjs
var ComboboxRootContext = /*#__PURE__*/ import_react.createContext(void 0);
var ComboboxDerivedItemsContext = /*#__PURE__*/ import_react.createContext(void 0);
var ComboboxHasItemsContext = /*#__PURE__*/ import_react.createContext(false);
var ComboboxInputValueContext = /*#__PURE__*/ import_react.createContext("");
var ComboboxDisabledContext = /*#__PURE__*/ import_react.createContext(false);
function useComboboxRootContext() {
	const context = import_react.useContext(ComboboxRootContext);
	if (!context) throw new Error(formatErrorMessage(22));
	return context;
}
function useComboboxDerivedItemsContext() {
	const context = import_react.useContext(ComboboxDerivedItemsContext);
	if (!context) throw new Error(formatErrorMessage(24));
	return context;
}
function useComboboxInputValueContext() {
	return import_react.useContext(ComboboxInputValueContext);
}
function useComboboxHasItemsContext() {
	return import_react.useContext(ComboboxHasItemsContext);
}
function useComboboxDisabledContext() {
	return import_react.useContext(ComboboxDisabledContext);
}
// node_modules/@base-ui/utils/areArraysEqual.mjs
/**
* Compares two arrays element-wise.
*
* The default comparison is `Object.is`, so `NaN` equals `NaN` and `0` does not equal `-0`.
*/
function areArraysEqual(array1, array2, itemComparer = Object.is) {
	const { length } = array1;
	if (length !== array2.length) return false;
	for (let i = 0; i < length; i += 1) if (!itemComparer(array1[i], array2[i])) return false;
	return true;
}
// node_modules/@base-ui/react/internals/itemEquality.mjs
var defaultItemEquality = (itemValue, selectedValue) => Object.is(itemValue, selectedValue);
function compareItemEquality(itemValue, selectedValue, comparer) {
	if (itemValue == null || selectedValue == null) return Object.is(itemValue, selectedValue);
	return comparer(itemValue, selectedValue);
}
function isSelectedValueDirty(currentValue, initialValue, comparer) {
	if (Array.isArray(currentValue) && Array.isArray(initialValue)) return !areArraysEqual(currentValue, initialValue, (itemValue, initialItemValue) => compareItemEquality(itemValue, initialItemValue, comparer));
	return currentValue !== initialValue;
}
function selectedValueIncludes(selectedValues, itemValue, comparer) {
	if (!selectedValues) return false;
	return selectedValues.some((selectedValue) => {
		if (selectedValue === void 0) return false;
		return compareItemEquality(itemValue, selectedValue, comparer);
	});
}
function findItemIndex(itemValues, selectedValue, comparer) {
	if (!itemValues) return -1;
	return itemValues.findIndex((itemValue) => {
		if (itemValue === void 0) return false;
		return compareItemEquality(itemValue, selectedValue, comparer);
	});
}
function createSelectionMatcher(selectedValues, comparer) {
	if (comparer !== defaultItemEquality) return (itemValue) => selectedValueIncludes(selectedValues, itemValue, comparer);
	const index = new Set(selectedValues);
	index.delete(void 0);
	return (itemValue) => index.has(itemValue) && (itemValue !== 0 || selectedValues.some((v) => Object.is(itemValue, v)));
}
function findSelectionIndex(itemValues, selectedValue, comparer, multiple) {
	const index = multiple && Array.isArray(selectedValue) ? itemValues.findIndex(createSelectionMatcher(selectedValue, comparer)) : findItemIndex(itemValues, selectedValue, comparer);
	return index === -1 ? null : index;
}
/** Resolves the first selected index as items register or change. */
function resolveSelectedIndex(index, itemValue, registry, selectedValues, comparer, currentIndex) {
	if (selectedValueIncludes(selectedValues, itemValue, comparer)) return currentIndex != null && index > currentIndex && selectedValueIncludes(selectedValues, registry[currentIndex], comparer) ? currentIndex : index;
	return index === currentIndex ? findSelectionIndex(registry, selectedValues, comparer, true) : currentIndex;
}
function removeItem(selectedValues, itemValue, comparer) {
	return selectedValues.filter((selectedValue) => !compareItemEquality(itemValue, selectedValue, comparer));
}
// node_modules/@base-ui/react/internals/serializeValue.mjs
function serializeValue(value) {
	if (value == null) return "";
	if (typeof value === "string") return value;
	try {
		return JSON.stringify(value);
	} catch {
		return String(value);
	}
}
// node_modules/@base-ui/react/internals/resolveValueLabel.mjs
function isGroup(item) {
	return typeof item === "object" && item != null && Array.isArray(item.items);
}
function isGroupedItems(items) {
	return isGroup(items?.[0]);
}
function flattenLeafItems(items) {
	return isGroupedItems(items) ? items.flatMap((group) => group.items) : items;
}
function someLabeledItem(items, predicate) {
	return isGroupedItems(items) ? items.some((group) => group.items.some(predicate)) : items.some(predicate);
}
/**
* Checks if the items array contains an item with a null value that has a non-null label.
*/
function hasNullItemLabel(items) {
	if (!Array.isArray(items)) return items != null && "null" in items;
	return someLabeledItem(items, (item) => item != null && item.value == null && item.label != null);
}
function stringifyAsLabel(item, itemToStringLabel) {
	if (itemToStringLabel && item != null) return itemToStringLabel(item) ?? "";
	if (item && typeof item === "object") {
		if ("label" in item && item.label != null) return String(item.label);
		if ("value" in item) return String(item.value);
	}
	return serializeValue(item);
}
function stringifyAsValue(item, itemToStringValue) {
	if (itemToStringValue && item != null) return itemToStringValue(item) ?? "";
	if (item && typeof item === "object" && "value" in item && "label" in item) return serializeValue(item.value);
	return serializeValue(item);
}
// node_modules/@base-ui/react/utils/popups/value-popup/ValuePopupStore.mjs
/**
* State common to popups that pick a value from a list of items: Select, Combobox and
* Autocomplete.
*/
/**
* Non-reactive values common to popups that pick a value from a list of items.
*/
var valuePopupSelectors = {
	...popupStoreSelectors,
	id: (state) => state.id,
	labelId: (state) => state.labelId,
	itemToStringLabel: (state) => state.itemToStringLabel,
	isItemEqualToValue: (state) => state.isItemEqualToValue,
	selectedValue: (state) => state.selectedValue,
	selectionMode: (state) => state.selectionMode,
	forceMounted: (state) => state.forceMounted,
	openMethod: (state) => state.openMethod,
	instantType: (state) => state.instantType,
	activeIndex: (state) => state.activeIndex,
	selectedIndex: (state) => state.selectedIndex,
	isActive: (state, index) => state.activeIndex === index,
	triggerElement: (state) => state.triggerElement,
	listElement: (state) => state.listElement,
	popupSide: (state) => state.popupSide,
	anchor: (state) => state.anchorOverride ?? state.anchorElement,
	disabled: (state) => state.disabled,
	readOnly: (state) => state.readOnly,
	required: (state) => state.required,
	modal: (state) => state.modal
};
/**
* The store of a popup that picks a value from a list of items. It has a single anchor (see
* `getAnchorElement`) and no trigger registry.
*/
var ValuePopupStore = class extends BasePopupStore {
	/**
	* Returns the element the popup belongs to, which the interaction hooks see as its anchor.
	*/
	setState(newState) {
		const previous = this.state;
		const anchorElement = this.getAnchorElement(newState);
		if (anchorElement !== this.getAnchorElement(previous) || popupStoreSelectors.open(newState) !== popupStoreSelectors.open(previous) || newState.positionerElement !== previous.positionerElement) {
			super.setState({
				...newState,
				anchorElement
			});
			return;
		}
		super.setState(newState);
	}
	anchorsToActiveTrigger() {
		return false;
	}
	prepareOpenChange(nextOpen, eventDetails) {
		return { instantType: getPressPopupInstantType(nextOpen, eventDetails.reason, eventDetails.event) };
	}
	prepareOpenPropChange() {
		return { instantType: void 0 };
	}
};
// node_modules/@base-ui/react/combobox/store.mjs
/**
* Non-reactive values shared with the combobox parts. Nothing here is observable through
* `selectors`, so writing to a ref never notifies subscribers.
*/
var selectors$2 = {
	...valuePopupSelectors,
	items: (state) => state.items,
	hasNullItemLabel: (state, enabled) => enabled ? hasNullItemLabel(state.items) : false,
	hasSelectionChips: (state) => {
		const selectedValue = state.selectedValue;
		return Array.isArray(selectedValue) && selectedValue.length > 0;
	},
	hasSelectedValue: (state) => {
		const { selectedValue, selectionMode } = state;
		if (selectedValue == null) return false;
		if (selectionMode === "multiple" && Array.isArray(selectedValue)) return selectedValue.length > 0;
		return true;
	},
	inline: (state) => state.inline,
	isSelected: (state, itemValue) => {
		const comparer = state.isItemEqualToValue;
		const selectedValue = state.selectedValue;
		if (Array.isArray(selectedValue)) return selectedValue.some((selectedItem) => compareItemEquality(itemValue, selectedItem, comparer));
		return compareItemEquality(itemValue, selectedValue, comparer);
	},
	listProps: (state) => state.listProps,
	inputProps: (state) => state.inputProps,
	itemRoot: (state) => state.itemRoot,
	popupElementId: (state) => state.popupElementId,
	inputElement: (state) => state.inputElement,
	inputGroupElement: (state) => state.inputGroupElement,
	interactionOpen: (state) => popupStoreSelectors.open(state) || state.inline,
	interactionPositionerElement: (state) => state.positionerElement,
	inputInsidePopup: (state) => state.inputInsidePopup,
	inputOwnsFormValue: (state) => state.inputOwnsFormValue,
	name: (state) => state.name,
	form: (state) => state.form,
	grid: (state) => state.grid,
	virtualized: (state) => state.virtualized,
	autoHighlight: (state) => state.autoHighlight,
	adaptiveOrigin: (state) => state.adaptiveOrigin
};
var ComboboxStore = class extends ValuePopupStore {
	/**
	* The store the interaction hooks read. An inline list renders for as long as it's in the tree,
	* so the hooks see it as open (`interactionOpen`) even while the open state is `false`. They also
	* see the positioner element for as long as it's in the DOM. Everything else is the store itself.
	*/
	interactions = createInteractionView(this);
	getAnchorElement(state) {
		return state.inputInsidePopup ? state.triggerElement : state.inputElement;
	}
	isOpenChangeIgnored(nextOpen) {
		return nextOpen === this.select("open");
	}
	prepareUnmount() {
		this.context.handleUnmount();
		return {};
	}
};
function createInteractionView(store) {
	const getKey = (key) => {
		if (key === "open") return "interactionOpen";
		return key === "positionerElement" ? "interactionPositionerElement" : key;
	};
	return {
		select: (key) => store.select(getKey(key)),
		useState: (key) => store.useState(getKey(key)),
		set: (key, value) => store.set(key, value),
		setOpen: store.setOpen,
		context: store.context,
		clearPositioning: () => store.clearPositioning()
	};
}
// node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
/**
* Present when the field is in a valid state.
*/
var valid = "data-valid";
/**
* Present when the field is in an invalid state.
*/
var invalid = "data-invalid";
// node_modules/@base-ui/react/internals/field-constants/constants.mjs
var DEFAULT_VALIDITY_STATE = {
	badInput: false,
	customError: false,
	patternMismatch: false,
	rangeOverflow: false,
	rangeUnderflow: false,
	stepMismatch: false,
	tooLong: false,
	tooShort: false,
	typeMismatch: false,
	valid: null,
	valueMissing: false
};
var DEFAULT_FIELD_STATE_ATTRIBUTES = {
	valid: null,
	touched: false,
	dirty: false,
	filled: false,
	focused: false
};
var DEFAULT_FIELD_ROOT_STATE = {
	disabled: false,
	...DEFAULT_FIELD_STATE_ATTRIBUTES
};
var fieldValidityMapping = { valid(value) {
	if (value === null) return null;
	if (value) return { [valid]: "" };
	return { [invalid]: "" };
} };
// node_modules/@base-ui/react/internals/field-root-context/FieldRootContext.mjs
var DEFAULT_FIELD_ROOT_CONTEXT = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: DEFAULT_VALIDITY_STATE,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: NOOP,
	disabled: void 0,
	setTouched: NOOP,
	setDirty: NOOP,
	setFilled: NOOP,
	setFocused: NOOP,
	focusOwnerRef: { current: void 0 },
	validationMode: "onSubmit",
	shouldValidateOnChange: () => false,
	state: DEFAULT_FIELD_ROOT_STATE,
	registerFieldControl: NOOP,
	validation: {
		getValidationProps: (_disabled, props = EMPTY_OBJECT) => props,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: NOOP,
		getInputControl: () => null,
		commit: async () => {},
		change: NOOP
	}
};
var FieldRootContext = /*#__PURE__*/ import_react.createContext(DEFAULT_FIELD_ROOT_CONTEXT);
function useFieldRootContext(optional = true) {
	const context = import_react.useContext(FieldRootContext);
	if (context.setValidityData === NOOP && !optional) throw new Error(formatErrorMessage(28));
	return context;
}
// node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function useRegisterFieldControl(controlRef, id, value, getFormValueOverride, enabled = true, name) {
	const { registerFieldControl } = useFieldRootContext();
	const sourceRef = useRefWithInit(() => Symbol());
	useIsoLayoutEffect(() => {
		const source = sourceRef.current;
		if (!enabled) {
			registerFieldControl(source, void 0);
			return;
		}
		registerFieldControl(source, {
			controlRef,
			getValue: getFormValueOverride,
			id,
			name,
			value
		});
	}, [
		controlRef,
		enabled,
		getFormValueOverride,
		id,
		name,
		registerFieldControl,
		sourceRef,
		value
	]);
	useIsoLayoutEffect(() => {
		const source = sourceRef.current;
		return () => {
			registerFieldControl(source, void 0);
		};
	}, [registerFieldControl, sourceRef]);
}
// node_modules/@base-ui/react/internals/form-context/FormContext.mjs
var FormContext = /*#__PURE__*/ import_react.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: NOOP,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
function useFormContext() {
	return import_react.useContext(FormContext);
}
// node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
/**
* A context for providing [labelable elements](https://html.spec.whatwg.org/multipage/forms.html#category-label)\
* with an accessible name (label) and description.
*/
var LabelableContext = /*#__PURE__*/ import_react.createContext({
	controlId: void 0,
	registerControlId: NOOP,
	resetControlId: NOOP,
	labelId: void 0,
	setLabelId: NOOP,
	messageIds: [],
	setMessageIds: NOOP,
	getDescriptionProps: (externalProps) => externalProps
});
function useLabelableContext() {
	return import_react.useContext(LabelableContext);
}
// node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function useLabelableId(params = {}) {
	const { id, enabled = true } = params;
	const { controlId, registerControlId, resetControlId } = useLabelableContext();
	const defaultId = useBaseUiId();
	const controlSourceRef = useRefWithInit(() => Symbol());
	const hasRegisteredRef = import_react.useRef(false);
	const hadExplicitIdRef = import_react.useRef(false);
	const unregisterControlId = useStableCallback(() => {
		if (!hasRegisteredRef.current || registerControlId === NOOP) return;
		hasRegisteredRef.current = false;
		registerControlId(controlSourceRef.current, void 0);
	});
	useIsoLayoutEffect(() => {
		if (!enabled || registerControlId === NOOP) {
			unregisterControlId();
			return;
		}
		let nextId;
		if (id !== void 0) {
			hadExplicitIdRef.current = true;
			nextId = id;
		} else if (hadExplicitIdRef.current) nextId = defaultId;
		else {
			resetControlId();
			return;
		}
		if (nextId === void 0) {
			unregisterControlId();
			return;
		}
		hasRegisteredRef.current = true;
		registerControlId(controlSourceRef.current, nextId);
	}, [
		id,
		enabled,
		registerControlId,
		resetControlId,
		defaultId,
		controlSourceRef,
		unregisterControlId
	]);
	useIsoLayoutEffect(() => {
		return unregisterControlId;
	}, [unregisterControlId]);
	return (enabled ? controlId : void 0) ?? id ?? defaultId;
}
// node_modules/@base-ui/react/combobox/root/utils/index.mjs
/**
* Derives the default id assigned to `Combobox.Popup` when the input is rendered inside it.
* Shared by the popup (which applies it) and the trigger (which references it via `aria-controls`)
* so the convention only lives in one place.
*/
function getComboboxPopupId(rootId) {
	return rootId == null ? void 0 : `${rootId}-popup`;
}
/**
* Enhanced filter using Intl.Collator for more robust string matching.
* Uses the provided `itemToStringLabel` function if available, otherwise falls back to:
* • When `item` is an object with a `value` property, that property is used.
* • When `item` is a primitive (e.g. `string`), it is used directly.
*/
function createCollatorItemFilter(collatorFilter, itemToStringLabel) {
	return (item, query) => {
		if (item == null) return false;
		return collatorFilter.contains(item, query, itemToStringLabel);
	};
}
/**
* Whether `query` matches `selectedLabel` when surrounding whitespace on either side is ignored.
*/
function matchesSelectedLabel(collatorFilter, selectedLabel, query) {
	const trimmedSelected = selectedLabel.trim();
	const trimmedQuery = query.trim();
	return trimmedSelected !== "" && trimmedSelected.length === trimmedQuery.length && collatorFilter.contains(trimmedSelected, trimmedQuery);
}
// node_modules/@base-ui/utils/stringifyLocale.mjs
function stringifyLocale(locale) {
	if (Array.isArray(locale)) return locale.map((value) => stringifyLocale(value)).join(",");
	if (locale == null) return "";
	return String(locale);
}
// node_modules/@base-ui/react/internals/filter.mjs
var filterCache = /* @__PURE__ */ new Map();
function getFilter(options = {}) {
	const { locale, ...restOptions } = options;
	const collatorOptions = {
		usage: "search",
		sensitivity: "base",
		ignorePunctuation: true,
		...restOptions
	};
	const cacheKey = `${stringifyLocale(locale)}|${JSON.stringify(collatorOptions)}`;
	const cachedFilter = filterCache.get(cacheKey);
	if (cachedFilter) return cachedFilter;
	const collator = new Intl.Collator(locale, collatorOptions);
	const filter = {
		contains(item, query, itemToString) {
			if (!query) return true;
			const itemString = stringifyAsLabel(item, itemToString);
			for (let i = 0; i <= itemString.length - query.length; i += 1) if (collator.compare(itemString.slice(i, i + query.length), query) === 0) return true;
			return false;
		},
		startsWith(item, query, itemToString) {
			if (!query) return true;
			const itemString = stringifyAsLabel(item, itemToString);
			return collator.compare(itemString.slice(0, query.length), query) === 0;
		},
		endsWith(item, query, itemToString) {
			if (!query) return true;
			const itemString = stringifyAsLabel(item, itemToString);
			const queryLength = query.length;
			return itemString.length >= queryLength && collator.compare(itemString.slice(itemString.length - queryLength), query) === 0;
		}
	};
	filterCache.set(cacheKey, filter);
	return filter;
}
// node_modules/@base-ui/react/combobox/root/utils/useFilter.mjs
/**
* Matches items against a query using `Intl.Collator` for robust string matching.
*/
var useCoreFilter = getFilter;
// node_modules/@base-ui/react/utils/scrollable.mjs
function isScrollableY(element, allowOverflowIntent = false) {
	const { overflowY } = getComputedStyle$1(element);
	if (overflowY !== "auto" && overflowY !== "scroll") return false;
	return allowOverflowIntent ? element.clientHeight > 0 : element.scrollHeight > element.clientHeight;
}
// node_modules/@base-ui/react/internals/getHiddenInputType.mjs
/**
* The visually hidden input of a control without a native input (Select, Combobox) is only needed
* for submission, constraint validation, autofill, Field validation or focus via `inputRef`.
* Otherwise it can be `type="hidden"`, which password managers skip instead of treating each one
* as a form field and rescanning the page whenever one is added or removed.
*/
function getHiddenInputType(inField, name, autoComplete, required, inputRef) {
	return inField || name || autoComplete || required || inputRef ? void 0 : "hidden";
}
// node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
var DirectionContext = /*#__PURE__*/ import_react.createContext(void 0);
function useDirection() {
	return import_react.useContext(DirectionContext)?.direction ?? "ltr";
}
// node_modules/@base-ui/react/internals/handleHiddenInputInvalid.mjs
/**
* Chrome doesn't show the native validation message for a zero-size input, which a hidden input
* without a `name` is (`visuallyHiddenInputPinned`). The browser fires `invalid` right before it
* shows the message, so grow the input to 1px there. Only inputs that failed validation pay for
* the compositor layer a 1px fixed input gets. Inputs that are already 1px don't change.
*/
function handleHiddenInputInvalid(event) {
	const { style } = event.currentTarget;
	style.width = "1px";
	style.height = "1px";
}
// node_modules/@base-ui/react/combobox/items/itemCollection.mjs
function findCollectionItem(valueToItem, itemValue, isEqual) {
	const exactItem = valueToItem.get(itemValue);
	if (exactItem !== void 0 || isEqual === defaultItemEquality) return exactItem;
	for (const [derivedValue, item] of valueToItem) if (compareItemEquality(derivedValue, itemValue, isEqual)) return item;
}
/**
* An opaque collection created by `createItems()`.
*
* It carries the source item and derived value types so the root can infer the list item and
* selection value types.
*
* Pass it directly to the root's `items` prop; it has no public members.
*/
/**
* Internal shape of a collection. The extra members let the root project items to
* their values and resolve a selected value back to its label while items are unmounted.
*/
// node_modules/@base-ui/react/combobox/root/AriaCombobox.mjs
/**
* @internal
*/
function AriaCombobox(props) {
	const { id: idProp, onOpenChangeComplete: onOpenChangeCompleteProp, defaultSelectedValue = null, selectedValue: selectedValueProp, onSelectedValueChange, defaultInputValue, inputValue: inputValueProp, open: openProp, defaultOpen = false, selectionMode, name: nameProp, form, disabled: disabledProp = false, readOnly = false, required = false, inputRef: inputRefProp, grid = false, items: itemsProp, filteredItems: filteredItemsProp, filter: filterProp, filterQuery: filterQueryProp, openOnInputClick = true, autoHighlight = false, keepHighlight = false, highlightItemOnHover = true, loopFocus = true, itemToStringLabel: itemToStringLabelProp, itemToStringValue, isItemEqualToValue = defaultItemEquality, virtualized = false, inline: inlineProp = false, fillInputOnItemPress = true, modal = false, limit = -1, autoComplete = "list", formAutoComplete, locale, submitOnItemClick = false } = props;
	const { clearErrors } = useFormContext();
	const { setDirty, validityData, setFilled, name: fieldName, disabled: fieldDisabled, setTouched, setFocused, validationMode, validation, setValidityData } = useFieldRootContext();
	const direction = useDirection();
	const id = useLabelableId({ id: idProp });
	const collatorFilter = useCoreFilter({ locale });
	const collection = Array.isArray(itemsProp) ? null : itemsProp;
	if (collection && typeof collection.label !== "function") throw new Error(formatErrorMessage(100));
	const items = collection ? collection.data : itemsProp;
	const itemToValue = collection?.value;
	const storeItems = itemToValue ? void 0 : items;
	const externalWindow = import_react.useMemo(() => {
		if (!filteredItemsProp || !itemToValue) return;
		const flat = flattenLeafItems(filteredItemsProp);
		const values = flat.map(itemToValue);
		let valueToItem;
		return {
			values,
			findItem(itemValue, isEqual) {
				if (!valueToItem) {
					valueToItem = /* @__PURE__ */ new Map();
					for (let i = 0; i < values.length; i += 1) if (!valueToItem.has(values[i])) valueToItem.set(values[i], flat[i]);
				}
				return findCollectionItem(valueToItem, itemValue, isEqual);
			}
		};
	}, [filteredItemsProp, itemToValue]);
	const itemToStringLabel = import_react.useMemo(() => {
		if (!collection) return itemToStringLabelProp;
		return (itemValue) => {
			return collection.label(itemValue, isItemEqualToValue, (unresolvedValue) => {
				const externalItem = externalWindow?.findItem(unresolvedValue, isItemEqualToValue);
				if (externalItem != null) return collection.itemLabel(externalItem);
				return stringifyAsLabel(unresolvedValue, itemToStringLabelProp);
			});
		};
	}, [
		collection,
		itemToStringLabelProp,
		externalWindow,
		isItemEqualToValue
	]);
	const filterItemToString = import_react.useMemo(() => {
		if (!collection) return itemToStringLabelProp;
		return Object.assign((item) => collection.itemLabel(item), { selected: (value) => stringifyAsLabel(value, itemToStringLabel) });
	}, [
		collection,
		itemToStringLabel,
		itemToStringLabelProp
	]);
	function stringifyValueLabel(item) {
		return stringifyAsLabel(item, itemToStringLabel);
	}
	const [queryChangedAfterOpen, setQueryChangedAfterOpen] = import_react.useState(false);
	const [closeQuery, setCloseQuery] = import_react.useState(null);
	const previousCloseQueryRef = import_react.useRef(closeQuery);
	const listRef = import_react.useRef([]);
	const labelsRef = import_react.useRef([]);
	const popupRef = import_react.useRef(null);
	const inputRef = import_react.useRef(null);
	const hiddenInputElementRef = import_react.useRef(null);
	const startDismissRef = import_react.useRef(null);
	const endDismissRef = import_react.useRef(null);
	const emptyRef = import_react.useRef(null);
	const hadInputClearRef = import_react.useRef(false);
	const chipsContainerRef = import_react.useRef(null);
	const clearRef = import_react.useRef(null);
	const selectionEventRef = import_react.useRef(null);
	const lastHighlight = useRefWithInit(() => ({
		index: -1,
		query: null
	})).current;
	const pendingQueryHighlightRef = import_react.useRef(null);
	/**
	* Contains the currently visible list of item values post-filtering.
	*/
	const valuesRef = import_react.useRef([]);
	/**
	* The item element that received the last `pointerdown`, used to detect whether a
	* `mouseup` on an item belongs to a drag-select gesture that started elsewhere.
	*/
	const pointerDownItemRef = import_react.useRef(null);
	const disabled = fieldDisabled || disabledProp;
	const name = fieldName ?? nameProp;
	const multiple = selectionMode === "multiple";
	const single = selectionMode === "single";
	const hasInputValue = inputValueProp !== void 0 || defaultInputValue !== void 0;
	const hasItems = items !== void 0;
	const hasFilteredItemsProp = filteredItemsProp !== void 0;
	const hasItemData = hasItems || hasFilteredItemsProp;
	let autoHighlightMode;
	if (autoHighlight === "always") autoHighlightMode = "always";
	else autoHighlightMode = autoHighlight ? "input-change" : false;
	const [selectedValue, setSelectedValueUnwrapped] = useControlled({
		controlled: selectedValueProp,
		default: multiple ? defaultSelectedValue ?? EMPTY_ARRAY : defaultSelectedValue,
		name: "Combobox",
		state: "selectedValue"
	});
	const filter = import_react.useMemo(() => {
		if (filterProp === null) return () => true;
		if (filterProp !== void 0) return filterProp;
		return createCollatorItemFilter(collatorFilter, filterItemToString);
	}, [
		filterProp,
		collatorFilter,
		filterItemToString
	]);
	const initialDefaultInputValue = useRefWithInit(() => {
		if (hasInputValue) return defaultInputValue ?? "";
		if (single) return stringifyValueLabel(selectedValue);
		return "";
	}).current;
	const [inputValue, setInputValueUnwrapped] = useControlled({
		controlled: inputValueProp,
		default: initialDefaultInputValue,
		name: "Combobox",
		state: "inputValue"
	});
	const rootValues = {
		id,
		selectedValue,
		items: storeItems,
		inline: inlineProp,
		selectionMode,
		name,
		form,
		disabled,
		readOnly,
		required,
		grid,
		virtualized,
		openOnInputClick,
		itemToStringLabel,
		modal,
		autoHighlight: autoHighlightMode,
		isItemEqualToValue,
		submitOnItemClick,
		hasInputValue
	};
	const animatedPopupRef = useRefWithInit(() => ({
		target: popupRef,
		get current() {
			return this.target.current;
		}
	})).current;
	const { store, open, transitionStatus } = useSingleAnchorPopupRoot({
		open: openProp,
		defaultOpen,
		onOpenChange: (nextOpen, eventDetails) => handleOpenChange(nextOpen, eventDetails),
		onOpenChangeComplete: onOpenChangeCompleteProp,
		actionsRef: props.actionsRef
	}, (initialState, defaultPopupId) => new ComboboxStore({
		...createInitialPopupStoreState(defaultPopupId),
		...initialState,
		...rootValues,
		labelId: void 0,
		forceMounted: false,
		activeIndex: null,
		selectedIndex: null,
		listProps: {},
		inputProps: {},
		itemRoot: {
			props: EMPTY_OBJECT,
			id,
			selectionMode,
			disabled,
			readOnly,
			isItemEqualToValue
		},
		listElement: null,
		popupElementId: void 0,
		triggerElement: null,
		inputElement: null,
		inputGroupElement: null,
		popupSide: null,
		openMethod: null,
		inputInsidePopup: true,
		inputOwnsFormValue: selectionMode === "none",
		instantType: void 0,
		adaptiveOrigin: void 0
	}, {
		...createPopupStoreContext(),
		handleUnmount: NOOP,
		setInputValue: NOOP,
		setSelectedValue: NOOP,
		setIndices: NOOP,
		handleSelection: NOOP,
		forceMount: NOOP,
		requestSubmit: NOOP,
		listRef,
		labelsRef,
		popupRef,
		emptyRef,
		inputRef,
		startDismissRef,
		endDismissRef,
		chipsContainerRef,
		clearRef,
		valuesRef,
		pointerDownItemRef,
		selectionEventRef
	}, selectors$2), animatedPopupRef);
	const isGrouped = isGroupedItems(items);
	const query = !open && closeQuery !== null ? closeQuery : String(inputValue).trim();
	const selectedLabelString = single ? stringifyValueLabel(selectedValue) : "";
	const shouldBypassFiltering = single && !queryChangedAfterOpen && query !== "" && matchesSelectedLabel(collatorFilter, selectedLabelString, query);
	const inputQuery = filterQueryProp ?? query;
	const filterQuery = shouldBypassFiltering ? "" : inputQuery;
	const shouldIgnoreExternalFiltering = hasItems && hasFilteredItemsProp && shouldBypassFiltering && (!collection || collection.hasValue(selectedValue, isItemEqualToValue));
	const flatItems = import_react.useMemo(() => items ? flattenLeafItems(items) : EMPTY_ARRAY, [items]);
	const filteredItems = import_react.useMemo(() => {
		if (filteredItemsProp && !shouldIgnoreExternalFiltering) return filteredItemsProp;
		if (!items) return EMPTY_ARRAY;
		if (isGrouped) {
			const groupedItems = items;
			const resultingGroups = [];
			let currentCount = 0;
			for (const group of groupedItems) {
				if (limit > -1 && currentCount >= limit) break;
				const remainingLimit = limit > -1 ? limit - currentCount : 1e400;
				const itemsToTake = filterQuery === "" ? group.items.slice(0, remainingLimit) : [];
				if (filterQuery !== "") for (const item of group.items) {
					if (itemsToTake.length >= remainingLimit) break;
					if (filter(item, filterQuery, filterItemToString)) itemsToTake.push(item);
				}
				if (itemsToTake.length > 0) {
					const newGroup = {
						...group,
						items: itemsToTake
					};
					resultingGroups.push(newGroup);
					currentCount += itemsToTake.length;
				}
			}
			return resultingGroups;
		}
		if (filterQuery === "") return limit > -1 ? flatItems.slice(0, limit) : flatItems;
		const limitedItems = [];
		for (const item of flatItems) {
			if (limit > -1 && limitedItems.length >= limit) break;
			if (filter(item, filterQuery, filterItemToString)) limitedItems.push(item);
		}
		return limitedItems;
	}, [
		filteredItemsProp,
		shouldIgnoreExternalFiltering,
		items,
		isGrouped,
		filterQuery,
		limit,
		filter,
		filterItemToString,
		flatItems
	]);
	/**
	* The filtered items flattened across groups and projected to their selection values.
	*/
	const flatFilteredValues = import_react.useMemo(() => {
		if (externalWindow && filteredItems === filteredItemsProp) return externalWindow.values;
		const flat = flattenLeafItems(filteredItems);
		return itemToValue ? flat.map((item) => itemToValue(item)) : flat;
	}, [
		filteredItems,
		filteredItemsProp,
		externalWindow,
		itemToValue
	]);
	useOnFirstRender(() => {
		if (inlineProp && open && hasItems && selectionMode !== "none") store.set("selectedIndex", findSelectionIndex(flatFilteredValues, selectedValue, isItemEqualToValue, multiple));
	});
	const fieldRawValue = selectionMode === "none" ? inputValue : selectedValue;
	const fieldStringValue = import_react.useMemo(() => {
		if (selectionMode === "none") return fieldRawValue;
		if (Array.isArray(selectedValue)) return selectedValue.map((value) => stringifyAsValue(value, itemToStringValue));
		return stringifyAsValue(selectedValue, itemToStringValue);
	}, [
		fieldRawValue,
		itemToStringValue,
		selectionMode,
		selectedValue
	]);
	const activeIndex = store.useState("activeIndex");
	const selectedIndex = store.useState("selectedIndex");
	const positionerElement = store.useState("positionerElement");
	const listElement = store.useState("listElement");
	const triggerElement = store.useState("triggerElement");
	const inputElement = store.useState("inputElement");
	const inputGroupElement = store.useState("inputGroupElement");
	const inline = store.useState("inline");
	const inputInsidePopup = store.useState("inputInsidePopup");
	const inputOwnsFormValue = store.useState("inputOwnsFormValue");
	const inputTracksSelection = single && !hasInputValue && !inputInsidePopup;
	const syncLabelOnItemsChange = inputTracksSelection && !queryChangedAfterOpen;
	const listQuery = hasItemData && (open || inline) ? syncLabelOnItemsChange ? selectedLabelString : inputQuery : null;
	const inputMatchesSelectedValue = single && !inputInsidePopup && inputValue === selectedLabelString;
	const triggerRef = useValueAsRef(triggerElement);
	const { openMethod, triggerProps } = useOpenInteractionType(open);
	const getStringifiedValueForForm = useStableCallback(() => fieldStringValue);
	useRegisterFieldControl(inputInsidePopup ? triggerRef : inputRef, id, fieldRawValue, getStringifiedValueForForm, !disabled, nameProp);
	const forceMount = useStableCallback(() => {
		if (items) labelsRef.current = flatFilteredValues.map(stringifyValueLabel);
		else store.set("forceMounted", true);
	});
	/**
	* Emits `onItemHighlighted` for the item at `index`, or clears the highlight when `index` is `-1`
	* (a no-op if nothing was highlighted). Omit `type` when reindexing to preserve the
	* navigation choice; highlights without an event are reported as `none`.
	*/
	function emitHighlight(value, index, type, event) {
		if (index === -1 && lastHighlight.index === -1) return;
		lastHighlight.value = value;
		lastHighlight.index = index;
		if (type !== void 0) {
			lastHighlight.pointer = type === pointer;
			lastHighlight.query = index === -1 || type === "none" ? null : listQuery;
			lastHighlight.selection = selectedValue;
		}
		const reason = event && type ? type : none;
		const onInlineHighlight = lastHighlight.pointer ? void 0 : props.onInlineHighlight;
		props.onItemHighlighted?.(value, createGenericEventDetails(reason, event, { index }));
		onInlineHighlight?.(value);
	}
	const setIndices = useStableCallback((options) => {
		const update = {};
		if (options.activeIndex !== void 0) update.activeIndex = options.activeIndex;
		if (options.selectedIndex !== void 0) update.selectedIndex = options.selectedIndex;
		store.update(update);
		const activeIndexOption = options.activeIndex;
		if (activeIndexOption === void 0) return;
		emitHighlight(activeIndexOption === null ? void 0 : valuesRef.current[activeIndexOption], activeIndexOption ?? -1, options.type || "none", options.event);
	});
	const setInputValue = useStableCallback((next, eventDetails) => {
		props.onInputValueChange?.(next, eventDetails);
		if (eventDetails.isCanceled) return;
		hadInputClearRef.current = eventDetails.reason === inputClear;
		if (eventDetails.reason === "input-change") {
			if (open && closeQuery !== null) setCloseQuery(null);
			const event = eventDetails.event;
			const inputType = event.inputType;
			if (event.type === "compositionend" || inputType != null && inputType !== "" && inputType !== "insertReplacementText") {
				const hasQuery = next.trim() !== "";
				if (hasQuery) setQueryChangedAfterOpen(true);
				pendingQueryHighlightRef.current = { hasQuery };
				const list = store.state.listElement;
				if (!store.state.virtualized && list) {
					const popup = popupRef.current;
					for (const ancestor of getOverflowAncestors(list.firstElementChild ?? list)) {
						if (!isHTMLElement(ancestor) || (popup ? !contains(popup, ancestor) : ancestor.getAttribute("role") === "dialog")) break;
						if (isScrollableY(ancestor)) {
							ancestor.scrollTop = 0;
							break;
						}
					}
				}
				if (hasQuery && autoHighlightMode && store.state.activeIndex == null && (open || inline)) store.set("activeIndex", 0);
			}
		} else if (eventDetails.reason === "input-clear" && next === "" && store.state.inputInsidePopup) pendingQueryHighlightRef.current = {
			hasQuery: false,
			selection: true
		};
		setInputValueUnwrapped(next);
	});
	const handleInterruptedReopen = useStableCallback((isInputChange) => {
		const clearsPendingInput = !isInputChange && inputInsidePopup && !inline && inputValue !== "" && (String(inputValue).trim() === closeQuery || inputValue === selectedLabelString);
		if (!isInputChange && (clearsPendingInput || inputValue === "" || inputMatchesSelectedValue)) setQueryChangedAfterOpen(false);
		setCloseQuery(null);
		if (clearsPendingInput) setInputValue("", createChangeEventDetails(inputClear));
	});
	const handleOpenChange = useStableCallback((nextOpen, eventDetails) => {
		if (eventDetails.reason === "escape-key" && hasItems && flatFilteredValues.length === 0 && !emptyRef.current) eventDetails.allowPropagation();
		props.onOpenChange?.(nextOpen, eventDetails);
		if (pendingQueryHighlightRef.current?.hasQuery && eventDetails.reason === "input-change" === eventDetails.isCanceled) pendingQueryHighlightRef.current = null;
		if (eventDetails.isCanceled) return;
		lastHighlight.openedByKey = nextOpen && eventDetails.reason === "list-navigation";
		if (nextOpen && closeQuery !== null) handleInterruptedReopen(eventDetails.reason === inputChange);
		if (!nextOpen && queryChangedAfterOpen) {
			if (single) {
				if (!inline) setCloseQuery(query);
				if (query === "") setQueryChangedAfterOpen(false);
			} else if (multiple) {
				if (!inline) setCloseQuery(query);
				if (inputInsidePopup) setIndices({ activeIndex: null });
				if (!inputInsidePopup || inline) setInputValue("", createChangeEventDetails(inputClear, eventDetails.event, void 0, { isItemPress: eventDetails.reason === itemPress }));
			}
		}
		if (!nextOpen && inputInsidePopup && (eventDetails.reason === "focus-out" || eventDetails.reason === "outside-press")) {
			setTouched(true);
			setFocused(false);
			if (validationMode === "onBlur") {
				const valueToValidate = selectionMode === "none" ? inputValue : selectedValue;
				validation.commit(valueToValidate);
			}
		}
	});
	const setSelectedValue = useStableCallback((nextValue, eventDetails) => {
		onSelectedValueChange?.(nextValue, eventDetails);
		if (eventDetails.isCanceled) return;
		setSelectedValueUnwrapped(nextValue);
		if (selectionMode === "none" && popupRef.current && fillInputOnItemPress || single && !store.state.inputInsidePopup) setInputValue(stringifyValueLabel(nextValue), createChangeEventDetails(eventDetails.reason, eventDetails.event));
	});
	const handleSelection = useStableCallback((event, itemValue) => {
		const targetEl = getTarget(event);
		const overrideEvent = selectionEventRef.current ?? event;
		selectionEventRef.current = null;
		const eventDetails = createChangeEventDetails(itemPress, overrideEvent);
		const href = closest(targetEl, "a")?.getAttribute("href");
		if (href) {
			if (href.startsWith("#")) store.setOpen(false, eventDetails);
			return;
		}
		if (multiple) {
			const currentSelectedValue = Array.isArray(selectedValue) ? selectedValue : [];
			const isCurrentlySelected = selectedValueIncludes(currentSelectedValue, itemValue, isItemEqualToValue);
			const nextValue = isCurrentlySelected ? removeItem(currentSelectedValue, itemValue, isItemEqualToValue) : [...currentSelectedValue, itemValue];
			setSelectedValue(nextValue, eventDetails);
			if (eventDetails.isCanceled) return;
			if (!(inputRef.current ? inputRef.current.value.trim() !== "" : false)) return;
			if (store.state.inputInsidePopup) {
				setInputValue("", createChangeEventDetails(inputClear, eventDetails.event, void 0, { isItemPress: true }));
				const pendingHighlight = pendingQueryHighlightRef.current;
				if (pendingHighlight && !isCurrentlySelected) pendingHighlight.toggledValue = itemValue;
			} else store.setOpen(false, eventDetails);
		} else {
			setSelectedValue(itemValue, eventDetails);
			if (eventDetails.isCanceled) return;
			store.setOpen(false, eventDetails);
		}
	});
	const requestSubmit = useStableCallback(() => {
		const formElement = hiddenInputElementRef.current?.form ?? store.state.inputElement?.form;
		if (formElement && typeof formElement.requestSubmit === "function") formElement.requestSubmit();
	});
	const handleUnmount = useStableCallback(() => {
		setQueryChangedAfterOpen(false);
		setCloseQuery(null);
		if (selectionMode === "none") setIndices({
			activeIndex: null,
			selectedIndex: null
		});
		else setIndices({ activeIndex: null });
		if (single || multiple && !hadInputClearRef.current) {
			const stringVal = single && !store.state.inputInsidePopup ? stringifyValueLabel(selectedValue) : "";
			if (inputRef.current && inputRef.current.value !== stringVal) setInputValue(stringVal, createChangeEventDetails(stringVal === "" ? inputClear : none));
		}
	});
	const resolvedPopupRef = import_react.useMemo(() => {
		if (inline && positionerElement) return { current: closest(positionerElement, "[role=\"dialog\"]") };
		return popupRef;
	}, [inline, positionerElement]);
	useIsoLayoutEffect(() => {
		animatedPopupRef.target = resolvedPopupRef;
	}, [animatedPopupRef, resolvedPopupRef]);
	useIsoLayoutEffect(function syncSelectedIndex() {
		const closeQueryReleased = previousCloseQueryRef.current !== null && closeQuery === null;
		previousCloseQueryRef.current = closeQuery;
		if (open && (!closeQueryReleased || !hasItems)) return;
		if (!open) pointerDownItemRef.current = null;
		if (selectionMode === "none") return;
		const registry = hasItems ? flatFilteredValues : valuesRef.current;
		setIndices({ selectedIndex: findSelectionIndex(registry, selectedValue, isItemEqualToValue, multiple) });
	}, [
		open,
		closeQuery,
		selectedValue,
		selectionMode,
		multiple,
		hasItems,
		flatFilteredValues,
		isItemEqualToValue,
		setIndices
	]);
	useIsoLayoutEffect(() => {
		if (items) {
			valuesRef.current = flatFilteredValues;
			listRef.current.length = flatFilteredValues.length;
		}
	}, [items, flatFilteredValues]);
	useIsoLayoutEffect(() => {
		if (!open && pendingQueryHighlightRef.current?.hasQuery) pendingQueryHighlightRef.current = null;
	}, [open]);
	const syncHighlight = useStableCallback(() => {
		if (lastHighlight.query !== listQuery || pendingQueryHighlightRef.current) lastHighlight.query = null;
		if (!open && inline && resolvedPopupRef.current) {
			lastHighlight.query = null;
			pendingQueryHighlightRef.current = null;
			return;
		}
		const candidateItems = hasItemData ? flatFilteredValues : valuesRef.current;
		const pendingHighlight = pendingQueryHighlightRef.current;
		if (pendingHighlight) {
			const listIsNavigable = open || inline || store.state.positionerElement?.hidden === false;
			if (pendingHighlight.hasQuery) {
				const input = inputRef.current;
				if (!autoHighlightMode || String(inputValue).trim() === "" || inline && autoHighlightMode !== "always" && (!input || activeElement(input.ownerDocument) !== input)) pendingQueryHighlightRef.current = null;
				else if (listIsNavigable && (candidateItems[0] !== void 0 || !hasItemData)) {
					store.set("activeIndex", 0);
					pendingQueryHighlightRef.current = null;
				}
			} else if (String(inputValue).trim() === "") {
				pendingQueryHighlightRef.current = null;
				if (listIsNavigable) {
					const clearedBySelection = pendingHighlight.selection;
					if (autoHighlightMode === "always" && !clearedBySelection && store.state.selectionMode === "none") store.set("activeIndex", 0);
					queueMicrotask(() => {
						if (!store.select("open") && (!store.state.inline || resolvedPopupRef.current) || inputRef.current && inputRef.current.value.trim() !== "") return;
						const currentSelectedValue = store.state.selectedValue;
						const isMultiple = store.state.selectionMode === "multiple";
						if (isMultiple && Array.isArray(currentSelectedValue) ? currentSelectedValue.length > 0 : store.state.selectionMode !== "none" && currentSelectedValue != null) {
							const registry = hasItemData ? flatFilteredValues : valuesRef.current;
							const toggledIndex = findItemIndex(registry, pendingHighlight.toggledValue, store.state.isItemEqualToValue);
							store.set("activeIndex", toggledIndex !== -1 ? toggledIndex : findSelectionIndex(registry, currentSelectedValue, store.state.isItemEqualToValue, isMultiple));
						} else if (clearedBySelection) store.set("activeIndex", null);
						else if (autoHighlightMode === "always") store.set("activeIndex", 0);
					});
				}
			}
		}
		if (!open && !inline) return;
		const storeActiveIndex = store.state.activeIndex;
		if (storeActiveIndex == null) {
			if (autoHighlightMode === "always" && candidateItems.length > 0) {
				store.set("activeIndex", 0);
				return;
			}
			emitHighlight(void 0, -1, none);
			return;
		}
		const itemValue = candidateItems[storeActiveIndex];
		const previousValue = lastHighlight.value;
		const isSameItem = compareItemEquality(itemValue, previousValue, isItemEqualToValue);
		if (lastHighlight.query !== null && previousValue !== void 0 && lastHighlight.index === storeActiveIndex && !isSameItem) {
			const newIndex = findItemIndex(flatFilteredValues, previousValue, isItemEqualToValue);
			if (newIndex !== -1) {
				store.set("activeIndex", newIndex);
				emitHighlight(flatFilteredValues[newIndex], newIndex);
				return;
			}
		}
		if (storeActiveIndex >= candidateItems.length) {
			emitHighlight(void 0, -1, none);
			store.set("activeIndex", null);
			return;
		}
		if (lastHighlight.index !== storeActiveIndex || !isSameItem) emitHighlight(itemValue, storeActiveIndex, none);
	});
	useIsoLayoutEffect(syncHighlight, [
		activeIndex,
		autoHighlightMode,
		syncHighlight,
		lastHighlight,
		listQuery,
		hasItemData,
		flatFilteredValues,
		inline,
		open,
		resolvedPopupRef,
		store,
		inputValue
	]);
	useIsoLayoutEffect(() => {
		if (selectionMode === "none") {
			setFilled(String(inputValue) !== "");
			return;
		}
		setFilled(multiple ? Array.isArray(selectedValue) && selectedValue.length > 0 : selectedValue != null);
	}, [
		setFilled,
		selectionMode,
		inputValue,
		selectedValue,
		multiple
	]);
	import_react.useEffect(() => {
		if (hasItems && autoHighlightMode && flatFilteredValues.length === 0) setIndices({ activeIndex: null });
	}, [
		hasItems,
		autoHighlightMode,
		flatFilteredValues.length,
		setIndices
	]);
	function handleQueryChanged() {
		if (open && query !== "" && query !== String(initialDefaultInputValue) && !inputMatchesSelectedValue) setQueryChangedAfterOpen(true);
	}
	function handleOpenChanged() {
		if (open && closeQuery !== null) handleInterruptedReopen(false);
	}
	let syncedSelectedLabel = false;
	function syncInputToSelectedLabel() {
		if (!syncedSelectedLabel && inputValue !== selectedLabelString) {
			syncedSelectedLabel = true;
			setInputValue(selectedLabelString, createChangeEventDetails(none));
		}
	}
	function handleSelectedValueChanged() {
		if (selectionMode === "none") return;
		clearErrors(name);
		setDirty(isSelectedValueDirty(selectedValue, validityData.initialValue, isItemEqualToValue));
		validation.change(selectedValue);
		if (inputTracksSelection) syncInputToSelectedLabel();
	}
	function syncInputAfterItemsOrLabelChange() {
		if (syncLabelOnItemsChange) syncInputToSelectedLabel();
	}
	function handleInputValueChanged() {
		if (selectionMode !== "none") return;
		clearErrors(name);
		setDirty(inputValue !== validityData.initialValue);
		validation.change(inputValue);
	}
	useValueChanged(query, handleQueryChanged);
	useValueChanged(open, handleOpenChanged);
	useValueChanged(selectedValue, handleSelectedValueChanged);
	useValueChanged(selectedLabelString, syncInputAfterItemsOrLabelChange);
	useValueChanged(items, syncInputAfterItemsOrLabelChange);
	useValueChanged(inputValue, handleInputValueChanged);
	const ariaHasPopup = grid ? "grid" : "listbox";
	const expanded = open || inline;
	const ariaExpanded = expanded ? "true" : "false";
	const ariaControls = expanded ? listElement?.id : void 0;
	const role = import_react.useMemo(() => {
		const isPlainInput = inputElement?.tagName === "INPUT";
		const shouldTreatAsInput = inputElement == null || isPlainInput;
		const shouldApplyAria = shouldTreatAsInput || expanded;
		const reference = shouldTreatAsInput ? {
			autoComplete: "off",
			spellCheck: "false",
			autoCorrect: "off",
			autoCapitalize: "none"
		} : {};
		if (shouldApplyAria) {
			reference.role = "combobox";
			reference["aria-expanded"] = ariaExpanded;
			reference["aria-haspopup"] = ariaHasPopup;
			reference["aria-controls"] = ariaControls;
			reference["aria-autocomplete"] = readOnly ? "none" : autoComplete;
		}
		return {
			reference,
			floating: { role: "presentation" }
		};
	}, [
		inputElement,
		expanded,
		ariaExpanded,
		ariaHasPopup,
		ariaControls,
		autoComplete,
		readOnly
	]);
	const click = useClick(store.interactions, {
		enabled: !disabled && openOnInputClick,
		event: "mousedown-only",
		toggle: false,
		touchOpenDelay: inputInsidePopup ? 0 : 100,
		reason: inputPress
	});
	const dismiss = useDismiss(store.interactions, {
		enabled: !disabled && !inline,
		outsidePressEvent: {
			mouse: "sloppy",
			touch: "intentional"
		},
		bubbles: inline ? true : void 0,
		outsidePress(event) {
			const target = getTarget(event);
			return !contains(triggerElement, target) && !contains(clearRef.current, target) && !contains(chipsContainerRef.current, target) && !contains(inputGroupElement, target);
		}
	});
	const listNavigation$1 = useListNavigation(store.interactions, {
		enabled: !disabled,
		id,
		listRef,
		activeIndex,
		selectedIndex,
		virtual: true,
		loopFocus,
		allowEscape: loopFocus && !autoHighlightMode,
		focusItemOnOpen: queryChangedAfterOpen || selectionMode === "none" && !autoHighlightMode ? false : "auto",
		focusItemOnHover: highlightItemOnHover,
		resetOnPointerLeave: !keepHighlight,
		orientation: grid ? "horizontal" : void 0,
		rtl: direction === "rtl",
		disabledIndices: EMPTY_ARRAY,
		grid: grid ? gridNavigation : void 0,
		onNavigate(nextActiveIndex, event) {
			if (!event && !open && !(inline && nextActiveIndex === null) || !open && transitionStatus === "ending") return;
			const openedByKey = lastHighlight.openedByKey;
			lastHighlight.openedByKey = false;
			const previousSelection = lastHighlight.selection;
			if (!event && nextActiveIndex !== null && lastHighlight.query !== null && (Object.is(previousSelection, selectedValue) || (multiple ? !isSelectedValueDirty(selectedValue, previousSelection, isItemEqualToValue) : compareItemEquality(selectedValue, previousSelection, isItemEqualToValue)))) return;
			setIndices({
				activeIndex: nextActiveIndex,
				type: openedByKey && !event ? keyboard : getHighlightReason(event),
				event: event?.nativeEvent
			});
		}
	});
	const inputProps = import_react.useMemo(() => mergeProps(listNavigation$1.reference, { onKeyDown(event) {
		if (grid && store.state.activeIndex == null && (event.key === "ArrowLeft" || event.key === "ArrowRight")) event.preventBaseUIHandler();
	} }, dismiss.reference, click.reference, role.reference), [
		listNavigation$1.reference,
		dismiss.reference,
		click.reference,
		role.reference,
		grid,
		store
	]);
	const popupProps = import_react.useMemo(() => mergeProps(FOCUSABLE_POPUP_PROPS, dismiss.floating), [dismiss.floating]);
	const listProps = import_react.useMemo(() => mergeProps(listNavigation$1.floating, role.floating), [listNavigation$1.floating, role.floating]);
	const itemRoot = import_react.useMemo(() => {
		const listNavigationItemProps = listNavigation$1.item;
		return {
			props: listNavigationItemProps ? {
				...listNavigationItemProps,
				onFocus: void 0
			} : EMPTY_OBJECT,
			id,
			selectionMode,
			disabled,
			readOnly,
			isItemEqualToValue
		};
	}, [
		listNavigation$1.item,
		id,
		selectionMode,
		disabled,
		readOnly,
		isItemEqualToValue
	]);
	store.useContextCallback("handleUnmount", handleUnmount);
	store.useContextCallback("setInputValue", setInputValue);
	store.useContextCallback("setSelectedValue", setSelectedValue);
	store.useContextCallback("setIndices", setIndices);
	store.useContextCallback("handleSelection", handleSelection);
	store.useContextCallback("forceMount", forceMount);
	store.useContextCallback("requestSubmit", requestSubmit);
	const propBags = {
		popupProps,
		listProps,
		inputProps,
		activeTriggerProps: triggerProps,
		itemRoot
	};
	useOnFirstRender(() => {
		store.update(propBags);
	});
	const syncedValues = {
		...rootValues,
		...propBags,
		openMethod
	};
	useIsoLayoutEffect(() => {
		store.update({
			...syncedValues,
			inputOwnsFormValue: selectionMode === "none" && (inlineProp || !store.state.inputInsidePopup)
		});
	}, [store, ...Object.values(syncedValues)]);
	const hiddenInputRef = useMergedRefs(inputRefProp, validation.inputRef, hiddenInputElementRef);
	const itemsContextValue = import_react.useMemo(() => ({
		hasItems,
		filteredItems,
		flatFilteredValues
	}), [
		hasItems,
		filteredItems,
		flatFilteredValues
	]);
	const serializedValue = import_react.useMemo(() => {
		if (Array.isArray(fieldRawValue)) return "";
		return stringifyAsValue(fieldRawValue, itemToStringValue);
	}, [fieldRawValue, itemToStringValue]);
	const hasMultipleSelection = multiple && Array.isArray(selectedValue) && selectedValue.length > 0;
	const hiddenInputOwnsValue = !multiple && !(selectionMode === "none" && inputOwnsFormValue);
	const hiddenInputName = hiddenInputOwnsValue ? name : void 0;
	const hiddenInputs = import_react.useMemo(() => {
		if (!multiple || !Array.isArray(selectedValue) || !name) return null;
		return selectedValue.map((value) => {
			const currentSerializedValue = stringifyAsValue(value, itemToStringValue);
			return /*#__PURE__*/ (0, import_jsx_runtime.jsx)("input", {
				type: "hidden",
				form,
				name,
				value: currentSerializedValue,
				disabled
			}, currentSerializedValue);
		});
	}, [
		multiple,
		selectedValue,
		form,
		name,
		itemToStringValue,
		disabled
	]);
	const children = /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
		props.children,
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("input", {
			...validation.getValidationProps(disabled, {
				onFocus() {
					if (inputInsidePopup) {
						triggerElement?.focus();
						return;
					}
					(inputRef.current || triggerElement)?.focus();
				},
				onChange(event) {
					if (!hiddenInputOwnsValue || event.nativeEvent.defaultPrevented || disabled || readOnly) return;
					const nextValue = event.currentTarget.value;
					const nextValueLower = nextValue.toLowerCase();
					const details = createChangeEventDetails(none, event.nativeEvent);
					const findSerializedMatchIndex = () => valuesRef.current.findIndex((candidate) => stringifyAsValue(candidate, itemToStringValue).toLowerCase() === nextValueLower || stringifyValueLabel(candidate).toLowerCase() === nextValueLower);
					function handleChange() {
						if (selectionMode === "none") {
							setInputValue(nextValue, details);
							return;
						}
						let matchingIndex = findSerializedMatchIndex();
						if (matchingIndex === -1) matchingIndex = valuesRef.current.findIndex((_, index) => {
							const renderedLabel = labelsRef.current[index];
							return renderedLabel != null && renderedLabel.toLowerCase() === nextValueLower;
						});
						const matchingValue = valuesRef.current[matchingIndex];
						if (matchingValue != null) setSelectedValue(matchingValue, details);
					}
					if (single) {
						forceMount();
						if (items && findSerializedMatchIndex() === -1) store.set("forceMounted", true);
					}
					queueMicrotask(handleChange);
				}
			}),
			id: id && hiddenInputName == null ? `${id}-hidden-input` : void 0,
			form,
			name: hiddenInputName,
			type: getHiddenInputType(setValidityData !== NOOP, name, formAutoComplete, required, inputRefProp),
			autoComplete: formAutoComplete,
			disabled,
			required: required && !hasMultipleSelection,
			readOnly,
			value: serializedValue,
			ref: hiddenInputRef,
			style: hiddenInputName ? visuallyHiddenInput : visuallyHiddenInputPinned,
			onInvalid: handleHiddenInputInvalid,
			tabIndex: -1,
			"aria-hidden": true,
			suppressHydrationWarning: true
		}),
		hiddenInputs
	] });
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxRootContext.Provider, {
		value: store,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxHasItemsContext.Provider, {
			value: hasItems,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxDerivedItemsContext.Provider, {
				value: itemsContextValue,
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxInputValueContext.Provider, {
					value: inputValue,
					children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxDisabledContext.Provider, {
						value: disabled,
						children
					})
				})
			})
		})
	});
}
/**
* Indicates which side the corresponding popup is positioned relative to its anchor.
* @type {'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null}
*/
var popupSide = "data-popup-side";
/**
* Present when the corresponding items list is empty.
*/
var listEmpty = "data-list-empty";
// node_modules/@base-ui/react/combobox/utils/stateAttributesMapping.mjs
var triggerStateAttributesMapping = {
	...pressableTriggerOpenStateMapping,
	...fieldValidityMapping,
	popupSide: (side) => side ? { [popupSide]: side } : null,
	listEmpty: (empty) => empty ? { [listEmpty]: "" } : null
};
// node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
/**
* Returns the field's `setFocused`, recording which control the focused state belongs to.
*
* Disabling or unmounting a focused control moves focus away without firing `blur`, so the focused
* state would otherwise stay latched. A field can have several focus targets, so a control only
* clears the shared state when focus last landed on itself. The stable callback doubles as that
* identity.
*/
function useSetFieldFocused(disabled, focusTargetRef, onFocusedChange) {
	const { setFocused, focusOwnerRef } = useFieldRootContext();
	const setFieldFocused = useStableCallback((focused) => {
		if (focused ? !disabled : focusOwnerRef.current === setFieldFocused) {
			focusOwnerRef.current = focused && setFieldFocused;
			onFocusedChange?.(focused);
			setFocused(focused);
		}
	});
	useIsoLayoutEffect(() => {
		const el = focusTargetRef.current;
		if ((el?.getRootNode())?.activeElement === el) setFieldFocused(true);
		return () => setFieldFocused(false);
	}, [
		disabled,
		focusTargetRef,
		setFieldFocused
	]);
	return setFieldFocused;
}
// node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var BOUNDARY_OFFSET = 5;
/**
* Determines if a mouse event occurred within the bounds of an element
* (including its pseudo-elements), with a small tolerance for pointer drift.
*/
function isMouseWithinBounds(event, element) {
	const bounds = getPseudoElementBounds(element);
	return event.clientX >= bounds.left - BOUNDARY_OFFSET && event.clientX <= bounds.right + BOUNDARY_OFFSET && event.clientY >= bounds.top - BOUNDARY_OFFSET && event.clientY <= bounds.bottom + BOUNDARY_OFFSET;
}
function getPseudoElementBounds(element) {
	const elementRect = element.getBoundingClientRect();
	const win = getWindow(element);
	if (jsdom) return elementRect;
	const beforeStyles = win.getComputedStyle(element, "::before");
	const afterStyles = win.getComputedStyle(element, "::after");
	if (!(beforeStyles.content !== "none" || afterStyles.content !== "none")) return elementRect;
	const beforeWidth = parseFloat(beforeStyles.width) || 0;
	const beforeHeight = parseFloat(beforeStyles.height) || 0;
	const afterWidth = parseFloat(afterStyles.width) || 0;
	const afterHeight = parseFloat(afterStyles.height) || 0;
	const totalWidth = Math.max(elementRect.width, beforeWidth, afterWidth);
	const totalHeight = Math.max(elementRect.height, beforeHeight, afterHeight);
	const widthDiff = totalWidth - elementRect.width;
	const heightDiff = totalHeight - elementRect.height;
	return {
		left: elementRect.left - widthDiff / 2,
		right: elementRect.right + widthDiff / 2,
		top: elementRect.top - heightDiff / 2,
		bottom: elementRect.bottom + heightDiff / 2
	};
}
// node_modules/@base-ui/react/utils/popups/interactions/useTypeahead.mjs
/**
* Matches items as the user types. Keys typed in quick succession build one search, which
* starts from the item after the active one and resets after a pause. Typing the same letter
* again cycles through the items that start with it.
*/
function useTypeahead(props) {
	const { getLabel, getCount, elementsRef, getActiveIndex, onMatch: onMatchProp, disabledIndices, onTyping: onTypingProp, resetMs = 750, selectedIndex = null, stopTypingKeys = false } = props;
	const onTyping = useStableCallback(onTypingProp);
	const timeout = useTimeout();
	const stringRef = import_react.useRef("");
	const prevIndexRef = import_react.useRef(-1);
	const matchIndexRef = import_react.useRef(null);
	const isTyping = useStableCallback(() => stringRef.current !== "");
	return {
		onKeyDown: useStableCallback((event) => {
			function getElement(index) {
				return elementsRef?.current[index];
			}
			function isItemAvailable(index) {
				const element = getElement(index);
				if (element && !isElementVisible(element) || element?.matches(":disabled")) return false;
				return disabledIndices == null || !isListIndexDisabled(EMPTY_ARRAY, index, disabledIndices);
			}
			function getMatchingIndex(string, startIndex = 0) {
				const count = getCount();
				if (count === 0) return -1;
				const normalizedStartIndex = (startIndex % count + count) % count;
				const lowerString = string.toLowerCase();
				for (let offset = 0; offset < count; offset += 1) {
					const index = (normalizedStartIndex + offset) % count;
					if (!getLabel(index)?.toLowerCase().startsWith(lowerString) || !isItemAvailable(index)) continue;
					return index;
				}
				return -1;
			}
			if (stringRef.current.length > 0 && event.key === " ") {
				stopEvent(event);
				onTyping?.(true);
			}
			if (stringRef.current.length > 0 && stringRef.current[0] !== " ") {
				if (getMatchingIndex(stringRef.current) === -1 && event.key !== " ") onTyping?.(false);
			}
			if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
			if (stopTypingKeys && event.key !== " ") {
				stopEvent(event);
				onTyping?.(true);
			}
			const isNewSession = stringRef.current === "";
			if (isNewSession) prevIndexRef.current = selectedIndex ?? getActiveIndex() ?? -1;
			if (stringRef.current === event.key && getMatchingIndex(event.key + event.key) === -1) {
				stringRef.current = "";
				prevIndexRef.current = matchIndexRef.current;
			}
			stringRef.current += event.key;
			timeout.start(resetMs, () => {
				stringRef.current = "";
				prevIndexRef.current = matchIndexRef.current;
				onTyping?.(false);
			});
			const startIndex = ((isNewSession ? selectedIndex ?? getActiveIndex() ?? -1 : prevIndexRef.current) ?? 0) + 1;
			const index = getMatchingIndex(stringRef.current, startIndex);
			if (index !== -1) {
				onMatchProp?.(index, event);
				matchIndexRef.current = index;
			} else if (event.key !== " ") {
				stringRef.current = "";
				onTyping?.(false);
			}
		}),
		isTyping,
		endSession: useStableCallback(() => {
			timeout.clear();
			stringRef.current = "";
			prevIndexRef.current = matchIndexRef.current;
			onTyping?.(false);
		}),
		reset: useStableCallback(() => {
			timeout.clear();
			matchIndexRef.current = null;
			if (stringRef.current !== "") {
				stringRef.current = "";
				onTyping?.(false);
			}
		})
	};
}
// node_modules/@base-ui/react/utils/popups/interactions/usePopupTypeahead.mjs
/**
* Typeahead for a popup and its trigger. While the popup is open, typing keys don't reach other
* handlers. The typing session continues while focus moves between the trigger and the popup, and
* resets when the popup opens or closes.
* @see https://floating-ui.com/docs/useTypeahead
*/
function usePopupTypeahead(store, props) {
	const { listRef, activeIndex, enabled = true, selectedIndex = null, ...typeaheadProps } = props;
	const open = store.useState("open");
	const { onKeyDown, endSession, reset } = useTypeahead({
		...typeaheadProps,
		selectedIndex,
		getActiveIndex: () => activeIndex,
		getLabel: (index) => listRef.current[index],
		getCount: () => listRef.current.length,
		stopTypingKeys: open
	});
	const onBlur = useStableCallback((event) => {
		const next = event.relatedTarget;
		const currentDomReferenceElement = store.select("anchorElement");
		const currentFloatingElement = store.select("positionerElement");
		if (contains(currentDomReferenceElement, next) || contains(currentFloatingElement, next)) return;
		endSession();
	});
	useIsoLayoutEffect(() => {
		if (!open && selectedIndex !== null) return;
		reset();
	}, [
		open,
		selectedIndex,
		reset
	]);
	const sharedProps = import_react.useMemo(() => ({
		onKeyDown,
		onBlur
	}), [onKeyDown, onBlur]);
	return import_react.useMemo(() => enabled ? {
		reference: sharedProps,
		floating: sharedProps
	} : {}, [enabled, sharedProps]);
}
// node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function resolveAriaLabelledBy(fieldLabelId, localLabelId) {
	return fieldLabelId ?? localLabelId;
}
// node_modules/@base-ui/react/combobox/utils/parts.mjs
/**
* The popup side is only meaningful while the positioner is mounted, as the store retains the
* last resolved side after the popup unmounts.
*/
function usePopupSide(store) {
	const mounted = store.useState("mounted");
	const popupSide = store.useState("popupSide");
	const positionerElement = store.useState("positionerElement");
	return mounted && positionerElement ? popupSide : null;
}
/**
* Whether the filtered list has no items to show.
*/
function useListEmpty() {
	return useComboboxDerivedItemsContext().filteredItems.length === 0;
}
/**
* The arrow keys that move the chip highlight backwards and forwards, in that order.
*/
function getChipNavigationKeys(direction) {
	return direction === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
/**
* Commits the highlighted item by clicking it, tagging the originating event so the item's
* handler can attribute the selection to it.
*/
function clickHighlightedItem(store, activeIndex, nativeEvent) {
	const listItem = store.context.listRef.current[activeIndex];
	if (listItem) {
		store.context.selectionEventRef.current = nativeEvent;
		listItem.click();
		store.context.selectionEventRef.current = null;
	}
}
// node_modules/@base-ui/react/combobox/trigger/ComboboxTrigger.mjs
/**
* A button that opens the popup.
* Renders a `<button>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxTrigger = /*#__PURE__*/ import_react.forwardRef(function ComboboxTrigger(componentProps, forwardedRef) {
	const { render, className, nativeButton = true, disabled: disabledProp = false, id: idProp, style, ...elementProps } = componentProps;
	const { state: fieldState, disabled: fieldDisabled, setTouched, validationMode, validation } = useFieldRootContext();
	const { labelId: fieldLabelId } = useLabelableContext();
	const store = useComboboxRootContext();
	const selectionMode = store.useState("selectionMode");
	const comboboxDisabled = useComboboxDisabledContext();
	const readOnly = store.useState("readOnly");
	const required = store.useState("required");
	const positionerElement = store.useState("positionerElement");
	const listElement = store.useState("listElement");
	const storedPopupId = store.useState("popupElementId");
	const triggerProps = store.useState("triggerProps", true);
	const inputInsidePopup = store.useState("inputInsidePopup");
	const rootId = store.useState("id");
	const comboboxLabelId = store.useState("labelId");
	const open = store.useState("open");
	const selectedValue = store.useState("selectedValue");
	const activeIndex = store.useState("activeIndex");
	const selectedIndex = store.useState("selectedIndex");
	const hasSelectedValue = store.useState("hasSelectedValue");
	const inputValue = useComboboxInputValueContext();
	const focusTimeout = useTimeout();
	const disabled = fieldDisabled || comboboxDisabled || disabledProp;
	const listEmpty = useListEmpty();
	const popupSide = usePopupSide(store);
	const triggerRef = import_react.useRef(null);
	const setFocused = useSetFieldFocused(disabled, triggerRef);
	useLabelableId({ id: inputInsidePopup ? idProp : void 0 });
	const id = inputInsidePopup ? idProp ?? rootId : idProp;
	const ariaLabelledBy = resolveAriaLabelledBy(fieldLabelId, comboboxLabelId);
	let ariaControls;
	if (open && inputInsidePopup) ariaControls = storedPopupId ?? getComboboxPopupId(rootId);
	else if (open) ariaControls = listElement?.id;
	const currentPointerTypeRef = import_react.useRef("");
	function trackPointerType(event) {
		currentPointerTypeRef.current = event.pointerType;
	}
	const { reference: triggerTypeaheadProps } = usePopupTypeahead(store.interactions, {
		enabled: !open && !readOnly && !comboboxDisabled && selectionMode === "single",
		listRef: store.context.labelsRef,
		activeIndex,
		selectedIndex,
		onMatch(index) {
			const nextSelectedValue = store.context.valuesRef.current[index];
			if (nextSelectedValue !== void 0) store.context.setSelectedValue(nextSelectedValue, createChangeEventDetails(none));
		}
	});
	const { reference: triggerClickProps } = useClick(store.interactions, {
		enabled: !comboboxDisabled,
		event: "mousedown",
		stickIfOpen: false
	});
	const { buttonRef, getButtonProps } = useButton({
		native: nativeButton,
		disabled
	});
	const state = {
		...fieldState,
		readOnly,
		open,
		disabled,
		popupSide,
		listEmpty,
		placeholder: selectionMode === "none" ? false : !hasSelectedValue
	};
	return useRenderElement("button", componentProps, {
		ref: [
			forwardedRef,
			buttonRef,
			triggerRef,
			store.useStateSetter("triggerElement")
		],
		state,
		props: [
			triggerProps,
			triggerClickProps,
			triggerTypeaheadProps,
			{
				id,
				tabIndex: inputInsidePopup ? 0 : -1,
				role: inputInsidePopup ? "combobox" : void 0,
				"aria-expanded": open,
				"aria-haspopup": inputInsidePopup ? "dialog" : "listbox",
				"aria-controls": ariaControls,
				"aria-required": inputInsidePopup ? required || void 0 : void 0,
				"aria-readonly": inputInsidePopup ? readOnly || void 0 : void 0,
				"aria-labelledby": ariaLabelledBy,
				onPointerDown: trackPointerType,
				onPointerEnter: trackPointerType,
				onFocus() {
					setFocused(true);
					if (disabled) return;
					focusTimeout.start(0, store.context.forceMount);
				},
				onBlur(event) {
					if (contains(positionerElement, event.relatedTarget)) return;
					setTouched(true);
					setFocused(false);
					if (validationMode === "onBlur") {
						const valueToValidate = selectionMode === "none" ? inputValue : selectedValue;
						validation.commit(valueToValidate);
					}
				},
				onMouseDown(event) {
					if (disabled) return;
					if (!inputInsidePopup) store.interactions.set("anchorElement", event.currentTarget);
					store.context.forceMount();
					if (currentPointerTypeRef.current !== "touch") {
						store.context.inputRef.current?.focus();
						if (!inputInsidePopup) event.preventDefault();
					}
					if (open) return;
					const doc = ownerDocument(event.currentTarget);
					function handleMouseUp(mouseEvent) {
						const currentTriggerElement = store.state.triggerElement;
						if (!currentTriggerElement) return;
						const mouseUpTarget = getTarget(mouseEvent);
						const positioner = store.state.positionerElement;
						const list = store.state.listElement;
						if (contains(currentTriggerElement, mouseUpTarget) || contains(positioner, mouseUpTarget) || contains(list, mouseUpTarget)) return;
						if (isMouseWithinBounds(mouseEvent, currentTriggerElement)) return;
						store.setOpen(false, createChangeEventDetails(cancelOpen, mouseEvent));
					}
					if (inputInsidePopup) doc.addEventListener("mouseup", handleMouseUp, { once: true });
				},
				onKeyDown(event) {
					if (event.key === "ArrowDown" || event.key === "ArrowUp") {
						stopEvent(event);
						store.setOpen(true, createChangeEventDetails(listNavigation, event.nativeEvent));
						store.context.inputRef.current?.focus();
					}
				}
			},
			validation.getValidationProps(disabled, elementProps),
			getButtonProps
		],
		stateAttributesMapping: triggerStateAttributesMapping
	});
});
// node_modules/@base-ui/react/combobox/chips/ComboboxChipsContext.mjs
/**
* The rendered chip elements.
*/
var ComboboxChipsContext = /*#__PURE__*/ import_react.createContext(void 0);
function useComboboxChipsContext() {
	return import_react.useContext(ComboboxChipsContext);
}
// node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerContext.mjs
var ComboboxPositionerContext = /*#__PURE__*/ import_react.createContext(void 0);
function useComboboxPositionerContext(optional) {
	const context = import_react.useContext(ComboboxPositionerContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(21));
	return context;
}
// node_modules/@base-ui/react/combobox/utils/ComboboxInternalDismissButton.mjs
/**
* @internal
*/
var ComboboxInternalDismissButton = /*#__PURE__*/ import_react.forwardRef(function ComboboxInternalDismissButton(_, forwardedRef) {
	const store = useComboboxRootContext();
	const { buttonRef, getButtonProps } = useButton({ native: false });
	const mergedRef = useMergedRefs(forwardedRef, buttonRef);
	function handleDismiss(event) {
		store.setOpen(false, createChangeEventDetails(closePress, event.nativeEvent, event.currentTarget));
	}
	const dismissProps = getButtonProps({ onClick: handleDismiss });
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {
		ref: mergedRef,
		...dismissProps,
		"aria-label": "Dismiss",
		tabIndex: void 0,
		style: visuallyHiddenInput
	});
});
// node_modules/@base-ui/react/combobox/input/ComboboxInput.mjs
/**
* A text input to search for items in the list.
* Renders an `<input>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxInput = /*#__PURE__*/ import_react.forwardRef(function ComboboxInput(componentProps, forwardedRef) {
	const { render, className, disabled: disabledProp = false, id: idProp, style, ...elementProps } = componentProps;
	const { state: fieldState, disabled: fieldDisabled, setTouched, validationMode, validation } = useFieldRootContext();
	const { labelId: fieldLabelId } = useLabelableContext();
	const chipsRef = useComboboxChipsContext();
	const positioning = useComboboxPositionerContext(true);
	const hasPositionerParent = Boolean(positioning);
	const store = useComboboxRootContext();
	const inputValue = useComboboxInputValueContext();
	const direction = useDirection();
	const required = store.useState("required");
	const comboboxDisabled = useComboboxDisabledContext();
	const readOnly = store.useState("readOnly");
	const name = store.useState("name");
	const form = store.useState("form");
	const selectionMode = store.useState("selectionMode");
	const autoHighlightMode = store.useState("autoHighlight");
	const inputProps = store.useState("inputProps");
	const triggerProps = store.useState("triggerProps", true);
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const selectedValue = store.useState("selectedValue");
	const rootId = store.useState("id");
	const inline = store.useState("inline");
	const modal = store.useState("modal");
	const autoHighlightEnabled = Boolean(autoHighlightMode);
	const popupSide = usePopupSide(store);
	const disabled = fieldDisabled || comboboxDisabled || disabledProp;
	const listEmpty = useListEmpty();
	const setFocused = useSetFieldFocused(disabled, store.context.inputRef);
	const isInsidePopup = hasPositionerParent || inline;
	const focusManagerModal = !isInsidePopup || modal;
	const id = useBaseUiId(idProp ?? (!isInsidePopup ? rootId : void 0));
	const fieldStateForInput = hasPositionerParent ? DEFAULT_FIELD_STATE_ATTRIBUTES : fieldState;
	const [composingValue, setComposingValue] = import_react.useState(null);
	const isComposingRef = import_react.useRef(false);
	const lastActiveIndexRef = import_react.useRef(null);
	useIsoLayoutEffect(() => {
		if (!open) lastActiveIndexRef.current = null;
	}, [open]);
	const inputOwnsFormValue = selectionMode === "none" && !hasPositionerParent;
	const setInputElement = useStableCallback((element) => {
		const nextIsInsidePopup = hasPositionerParent || store.state.inline;
		if (nextIsInsidePopup && !store.state.hasInputValue) store.context.setInputValue("", createChangeEventDetails(none));
		store.update({
			inputElement: element,
			inputInsidePopup: nextIsInsidePopup,
			inputOwnsFormValue
		});
	});
	const validationProps = hasPositionerParent ? elementProps : validation.getValidationProps(disabled, elementProps);
	function clearHighlight(event) {
		store.context.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: getHighlightReason(event),
			event
		});
	}
	const element = useRenderElement("input", componentProps, {
		state: {
			...fieldStateForInput,
			open,
			disabled,
			readOnly,
			popupSide,
			listEmpty
		},
		ref: [
			forwardedRef,
			store.context.inputRef,
			setInputElement
		],
		props: [
			inputProps,
			triggerProps,
			{
				value: composingValue ?? inputValue,
				"aria-readonly": readOnly || void 0,
				"aria-required": required || void 0,
				"aria-labelledby": fieldLabelId,
				disabled,
				readOnly,
				required: selectionMode === "none" ? required : void 0,
				form,
				...inputOwnsFormValue && name && { name },
				id,
				onFocus() {
					setFocused(true);
					if (!inline) return;
					const nextActiveIndex = lastActiveIndexRef.current;
					lastActiveIndexRef.current = null;
					if (nextActiveIndex == null || !Object.hasOwn(store.context.valuesRef.current, nextActiveIndex)) return;
					store.context.setIndices({ activeIndex: nextActiveIndex });
				},
				onBlur() {
					setTouched(true);
					setFocused(false);
					const activeIndex = store.state.activeIndex;
					if (inline && activeIndex !== null && autoHighlightMode !== "always") {
						lastActiveIndexRef.current = activeIndex;
						store.context.setIndices({ activeIndex: null });
					}
					if (validationMode === "onBlur") {
						const valueToValidate = selectionMode === "none" ? inputValue : selectedValue;
						validation.commit(valueToValidate);
					}
				},
				onCompositionStart(event) {
					if (android) return;
					isComposingRef.current = true;
					setComposingValue(event.currentTarget.value);
				},
				onCompositionEnd(event) {
					isComposingRef.current = false;
					const next = event.currentTarget.value;
					setComposingValue(null);
					store.context.setInputValue(next, createChangeEventDetails(inputChange, event.nativeEvent));
				},
				onChange(event) {
					const nativeEvent = event.nativeEvent;
					const inputType = nativeEvent.inputType;
					const autofillLikeInput = !inputType || inputType === "insertReplacementText";
					const shouldOpenOnInput = isComposingRef.current || !autofillLikeInput;
					function maybeOpenOnInput(trimmed) {
						if (readOnly || disabled || !trimmed || !shouldOpenOnInput) return;
						store.setOpen(true, createChangeEventDetails(inputChange, nativeEvent));
						if (!autoHighlightEnabled) clearHighlight(nativeEvent);
					}
					if (isComposingRef.current) {
						const nextVal = event.currentTarget.value;
						setComposingValue(nextVal);
						if (nextVal === "" && !store.state.openOnInputClick && !store.state.inputInsidePopup) store.setOpen(false, createChangeEventDetails(inputClear, nativeEvent));
						const trimmed = nextVal.trim();
						const shouldMaintainHighlight = autoHighlightEnabled && trimmed !== "";
						maybeOpenOnInput(trimmed);
						if (open && store.state.activeIndex !== null && !shouldMaintainHighlight) clearHighlight(nativeEvent);
						return;
					}
					const inputChangeDetails = createChangeEventDetails(inputChange, nativeEvent);
					store.context.setInputValue(event.currentTarget.value, inputChangeDetails);
					if (inputChangeDetails.isCanceled) return;
					const empty = event.currentTarget.value === "";
					const clearDetails = createChangeEventDetails(inputClear, nativeEvent);
					if (empty && !store.state.inputInsidePopup) {
						if (selectionMode === "single") store.context.setSelectedValue(null, clearDetails);
						if (!store.state.openOnInputClick) store.setOpen(false, clearDetails);
					}
					maybeOpenOnInput(event.currentTarget.value.trim());
					if (open && store.state.activeIndex !== null && !autoHighlightEnabled) clearHighlight(nativeEvent);
				},
				onKeyDown(event) {
					if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
					if (disabled || readOnly) {
						if (readOnly && event.key === "Enter" && open && store.state.activeIndex !== null) stopEvent(event);
						return;
					}
					const input = event.currentTarget;
					const scrollAmount = input.scrollWidth - input.clientWidth;
					const isRTL = direction === "rtl";
					if (event.key === "Home") {
						stopEvent(event);
						const cursor = gecko && isRTL ? input.value.length : 0;
						input.setSelectionRange(cursor, cursor);
						input.scrollLeft = 0;
						return;
					}
					if (event.key === "End") {
						stopEvent(event);
						const cursor = gecko && isRTL ? 0 : input.value.length;
						input.setSelectionRange(cursor, cursor);
						input.scrollLeft = isRTL ? -scrollAmount : scrollAmount;
						return;
					}
					if (!mounted && event.key === "Escape") {
						const isClear = selectionMode === "multiple" && Array.isArray(selectedValue) ? selectedValue.length === 0 : selectedValue === null;
						const details = createChangeEventDetails(escapeKey, event.nativeEvent);
						const value = selectionMode === "multiple" ? [] : null;
						store.context.setInputValue("", details);
						store.context.setSelectedValue(value, details);
						if (!isClear && !store.state.inline && !details.isPropagationAllowed) event.stopPropagation();
						return;
					}
					if (chipsRef && event.key === "Backspace" && input.value === "" && Array.isArray(selectedValue) && selectedValue.length > 0) {
						const renderedChipsCount = chipsRef.current.length;
						const removalIndex = renderedChipsCount > 0 ? renderedChipsCount - 1 : selectedValue.length - 1;
						const newValue = selectedValue.filter((_, index) => index !== removalIndex);
						clearHighlight(event.nativeEvent);
						store.context.setSelectedValue(newValue, createChangeEventDetails(none, event.nativeEvent));
						return;
					}
					if (chipsRef && event.key === getChipNavigationKeys(direction)[0] && (input.selectionStart ?? 0) === 0 && selectedValue.length > 0) {
						event.preventDefault();
						chipsRef.current[chipsRef.current.length - 1]?.focus();
					}
					if (event.which === 229) return;
					if (event.key === " " && open && input.value === "") {
						stopEvent(event);
						if (store.state.activeIndex !== null) clickHighlightedItem(store, store.state.activeIndex, event.nativeEvent);
						return;
					}
					if (event.key === "Enter" && open) {
						const activeIndex = store.state.activeIndex;
						const nativeEvent = event.nativeEvent;
						if (activeIndex === null) {
							if (inline) return;
							store.setOpen(false, createChangeEventDetails(none, nativeEvent));
							return;
						}
						stopEvent(event);
						clickHighlightedItem(store, activeIndex, nativeEvent);
					}
				}
			},
			validationProps
		],
		stateAttributesMapping: triggerStateAttributesMapping
	});
	const renderedInput = hasPositionerParent ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FieldRootContext.Provider, {
		value: DEFAULT_FIELD_ROOT_CONTEXT,
		children: element
	}) : element;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [open && focusManagerModal && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxInternalDismissButton, { ref: store.context.startDismissRef }), renderedInput] });
});
// node_modules/@base-ui/react/combobox/clear/ComboboxClear.mjs
var stateAttributesMapping = {
	...transitionStatusMapping,
	...triggerOpenStateMapping
};
/**
* Clears the value when clicked.
* Renders a `<button>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxClear = /*#__PURE__*/ import_react.forwardRef(function ComboboxClear(componentProps, forwardedRef) {
	const { render, className, disabled: disabledProp = false, nativeButton = true, keepMounted = false, style, ...elementProps } = componentProps;
	const { disabled: fieldDisabled } = useFieldRootContext();
	const store = useComboboxRootContext();
	const selectionMode = store.useState("selectionMode");
	const comboboxDisabled = store.useState("disabled");
	const readOnly = store.useState("readOnly");
	const open = store.useState("open");
	const selectedValue = store.useState("selectedValue");
	const hasSelectionChips = store.useState("hasSelectionChips");
	const inputValue = useComboboxInputValueContext();
	let visible = false;
	if (selectionMode === "none") visible = inputValue !== "";
	else if (selectionMode === "single") visible = selectedValue != null;
	else visible = hasSelectionChips;
	const disabled = fieldDisabled || comboboxDisabled || disabledProp;
	const { buttonRef, getButtonProps } = useButton({
		native: nativeButton,
		disabled
	});
	const { mounted, transitionStatus, setMounted } = useTransitionStatus(visible);
	const state = {
		disabled,
		visible,
		open,
		transitionStatus
	};
	useOpenChangeComplete({
		open: visible,
		ref: store.context.clearRef,
		onComplete() {
			if (!visible) setMounted(false);
		}
	});
	const element = useRenderElement("button", componentProps, {
		state,
		ref: [
			forwardedRef,
			buttonRef,
			store.context.clearRef
		],
		props: [
			{
				tabIndex: -1,
				children: "x",
				onMouseDown(event) {
					event.preventDefault();
				},
				onClick(event) {
					if (disabled || readOnly) return;
					const type = getHighlightReason(event);
					store.context.setInputValue("", createChangeEventDetails(clearPress, event.nativeEvent));
					if (selectionMode !== "none") {
						store.context.setSelectedValue(Array.isArray(selectedValue) ? [] : null, createChangeEventDetails(clearPress, event.nativeEvent));
						store.context.setIndices({
							activeIndex: null,
							selectedIndex: null,
							type,
							event: event.nativeEvent
						});
					} else store.context.setIndices({
						activeIndex: null,
						type,
						event: event.nativeEvent
					});
					store.context.inputRef.current?.focus();
				}
			},
			elementProps,
			getButtonProps
		],
		stateAttributesMapping
	});
	if (!(keepMounted || mounted)) return null;
	return element;
});
// node_modules/@base-ui/react/combobox/collection/GroupCollectionContext.mjs
/**
* The items of the closest `Combobox.Group` that received `items`.
*/
var GroupCollectionContext = /*#__PURE__*/ import_react.createContext(null);
// node_modules/@base-ui/react/combobox/collection/ComboboxCollection.mjs
/**
* Renders filtered list items.
* Doesn't render its own HTML element.
*
* If rendering a flat list, pass a function child to the `List` component instead, which implicitly wraps it.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
function ComboboxCollection(props) {
	const { children } = props;
	const { filteredItems } = useComboboxDerivedItemsContext();
	const itemsToRender = import_react.useContext(GroupCollectionContext) || filteredItems;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: itemsToRender.map(children) });
}
// node_modules/@base-ui/react/combobox/list/ComboboxList.mjs
/**
* A list container for the items.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxList = /*#__PURE__*/ import_react.forwardRef(function ComboboxList(componentProps, forwardedRef) {
	var _ComboboxCollection;
	const { render, className, style, children, ...elementProps } = componentProps;
	const store = useComboboxRootContext();
	const hasPositionerContext = Boolean(useComboboxPositionerContext(true));
	const { filteredItems, hasItems } = useComboboxDerivedItemsContext();
	const selectionMode = store.useState("selectionMode");
	const grid = store.useState("grid");
	const readOnly = store.useState("readOnly");
	const listProps = store.useState("listProps");
	const virtualized = store.useState("virtualized");
	const forceMounted = store.useState("forceMounted");
	const multiple = selectionMode === "multiple";
	const empty = filteredItems.length === 0;
	const setPositionerElement = store.useStateSetter("positionerElement");
	const setListElement = store.useStateSetter("listElement");
	const resolvedChildren = import_react.useMemo(() => {
		if (typeof children === "function") return _ComboboxCollection || (_ComboboxCollection = /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxCollection, { children }));
		return children;
	}, [children]);
	const state = { empty };
	const defaultPopupId = store.useState("defaultPopupId");
	const element = useRenderElement("div", componentProps, {
		state,
		ref: [
			forwardedRef,
			setListElement,
			hasPositionerContext ? null : setPositionerElement
		],
		props: [
			listProps,
			{
				children: resolvedChildren,
				tabIndex: -1,
				id: defaultPopupId,
				role: grid ? "grid" : "listbox",
				"aria-multiselectable": multiple ? "true" : void 0,
				"aria-readonly": !grid && readOnly ? true : void 0,
				onKeyDown(event) {
					if (store.state.disabled || store.state.readOnly) return;
					if (event.key === "Enter") {
						const activeIndex = store.state.activeIndex;
						if (activeIndex == null) return;
						stopEvent(event);
						clickHighlightedItem(store, activeIndex, event.nativeEvent);
					}
				}
			},
			elementProps
		]
	});
	if (virtualized) return element;
	const labelsRef = hasItems && !forceMounted ? void 0 : store.context.labelsRef;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CompositeList, {
		elementsRef: store.context.listRef,
		labelsRef,
		children: element
	});
});
// node_modules/@base-ui/react/internals/useInitialLiveRegionTextMutation.mjs
var LIVE_REGION_MARKER = "⁠";
function findLastTextNode(root) {
	const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
	let lastTextNode = null;
	while (walker.nextNode()) {
		const textNode = walker.currentNode;
		if (textNode.nodeValue !== "") lastTextNode = textNode;
	}
	return lastTextNode;
}
/**
* @param present Whether the live region element is currently rendered. Lets a conditionally
* rendered region re-run the marker each time its element (re)appears with text.
*/
function useInitialLiveRegionTextMutation(present = true) {
	const timeout = useTimeout();
	const rootRef = import_react.useRef(null);
	import_react.useEffect(() => {
		if (!present || ios) return;
		const root = rootRef.current;
		if (root == null) return;
		const textNode = findLastTextNode(root);
		if (textNode == null) return;
		const originalValue = textNode.data;
		const markedValue = `${originalValue}${LIVE_REGION_MARKER}`;
		textNode.nodeValue = markedValue;
		timeout.start(200, () => {
			if (textNode.nodeValue === markedValue) textNode.nodeValue = originalValue;
		});
		return () => {
			timeout.clear();
			if (textNode.nodeValue === markedValue) textNode.nodeValue = originalValue;
		};
	}, [
		present,
		rootRef,
		timeout
	]);
	return rootRef;
}
// node_modules/@base-ui/react/combobox/portal/ComboboxPortalContext.mjs
var ComboboxPortalContext = /*#__PURE__*/ import_react.createContext(void 0);
function useComboboxPortalContext() {
	const context = import_react.useContext(ComboboxPortalContext);
	if (context === void 0) throw new Error(formatErrorMessage(20));
	return context;
}
// node_modules/@base-ui/react/combobox/portal/ComboboxPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxPortal = /*#__PURE__*/ import_react.forwardRef(function ComboboxPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	const store = useComboboxRootContext();
	const mounted = store.useState("mounted");
	const forceMounted = store.useState("forceMounted");
	if (!(mounted || keepMounted || forceMounted)) return null;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FloatingPortal, {
			ref: forwardedRef,
			...portalProps
		})
	});
});
// node_modules/@base-ui/react/utils/popups/positioning/useFloating.mjs
/**
* Provides data to position a floating element and context to add interactions.
* The caller supplies the root store, which owns the reference and floating elements.
* @see https://floating-ui.com/docs/useFloating
*/
function useBaseUIFloating(options) {
	const { rootStore: store } = options;
	const anchor = store.useState("anchor");
	const positionerElement = store.useState("positionerElement");
	const anchorElement = store.useState("anchorElement");
	const open = store.useState("open");
	const [positionerAnchor, setPositionerAnchor] = import_react.useState(null);
	const tree = store.useState("popupTree");
	const storeElements = import_react.useMemo(() => ({
		reference: anchor,
		floating: positionerElement
	}), [anchor, positionerElement]);
	const position = useFloating({
		...options,
		elements: {
			...storeElements,
			...positionerAnchor && { reference: positionerAnchor }
		}
	});
	const setPositionReference = import_react.useCallback((node) => {
		const computedPositionReference = isElement(node) ? {
			getBoundingClientRect: () => node.getBoundingClientRect(),
			getClientRects: () => node.getClientRects(),
			contextElement: node
		} : node;
		setPositionerAnchor(computedPositionReference);
		position.refs.setReference(computedPositionReference);
	}, [position.refs]);
	const refs = import_react.useMemo(() => ({
		...position.refs,
		setPositionReference
	}), [position.refs, setPositionReference]);
	const elements = import_react.useMemo(() => ({
		...position.elements,
		domReference: anchorElement
	}), [position.elements, anchorElement]);
	const context = import_react.useMemo(() => ({
		...position,
		open,
		refs,
		elements,
		rootStore: store
	}), [
		position,
		refs,
		elements,
		store,
		open
	]);
	useIsoLayoutEffect(() => {
		store.context.positioning = context;
		const node = tree?.getNode(store.select("popupNodeId"));
		if (node) node.context = context;
	});
	return import_react.useMemo(() => ({
		...position,
		context,
		refs,
		elements
	}), [
		position,
		refs,
		elements,
		context
	]);
}
// node_modules/@base-ui/react/utils/popups/positioning/arrow.mjs
/**
* Based on Floating UI's arrow middleware. The floating element is always the
* offset parent, and the padding is the same on both ends of the axis.
* @see https://floating-ui.com/docs/arrow
*/
var arrow = (arrowRef, padding) => ({
	name: "arrow",
	options: padding,
	async fn(state) {
		const { placement, rects, platform, elements, middlewareData } = state;
		const element = arrowRef.current;
		const axis = getAlignmentAxis(placement);
		const length = getAxisLength(axis);
		const arrowSize = (await (element && platform.getDimensions(element)))?.[length] ?? 0;
		const endDiff = rects.reference[length] + rects.reference[axis] - state[axis] - rects.floating[length];
		const startDiff = state[axis] - rects.reference[axis];
		const clientSize = elements.floating[axis === "y" ? "clientHeight" : "clientWidth"] || rects.floating[length];
		const centerToReference = endDiff / 2 - startDiff / 2;
		const half = clientSize / 2 - arrowSize / 2;
		const min = Math.min(element ? padding : 0, half - 1);
		const center = half + centerToReference;
		const offset = clamp$1(min, center, clientSize - arrowSize - min);
		const shouldAddOffset = !middlewareData.arrow && getAlignment(placement) != null && center !== offset && rects.reference[length] / 2 - min - arrowSize / 2 < 0;
		const alignmentOffset = shouldAddOffset ? center - offset : 0;
		return {
			[axis]: state[axis] + alignmentOffset,
			data: {
				[axis]: offset,
				centerOffset: center - offset - alignmentOffset,
				...shouldAddOffset && { alignmentOffset }
			},
			reset: shouldAddOffset
		};
	}
});
// node_modules/@base-ui/react/utils/popups/positioning/hideMiddleware.mjs
var hide = {
	name: "hide",
	async fn(state) {
		const { width, height, x, y } = state.rects.reference;
		const anchorHidden = width === 0 && height === 0 && x === 0 && y === 0;
		const overflow = await state.platform.detectOverflow(state, { elementContext: "reference" });
		return { data: { referenceHidden: overflow.top - height >= 0 || overflow.right - width >= 0 || overflow.bottom - height >= 0 || overflow.left - width >= 0 || anchorHidden } };
	}
};
// node_modules/@base-ui/react/utils/popups/positioning/CommonPositionerCssVars.mjs
/**
* The available width between the trigger and the edge of the viewport.
* @type {number}
*/
var availableWidth = "--available-width";
/**
* The available height between the trigger and the edge of the viewport.
* @type {number}
*/
var availableHeight = "--available-height";
/**
* The anchor's width.
* @type {number}
*/
var anchorWidth = "--anchor-width";
/**
* The anchor's height.
* @type {number}
*/
var anchorHeight = "--anchor-height";
/**
* The coordinates that this element is anchored to. Used for animations and transitions.
* @type {string}
*/
var transformOrigin = "--transform-origin";
// node_modules/@base-ui/react/internals/useAnchorPositioning.mjs
var AVAILABLE_WIDTH_VAR = availableWidth;
var AVAILABLE_HEIGHT_VAR = availableHeight;
function getLogicalSide(sideParam, renderedSide, isRtl) {
	if ((sideParam === "inline-start" || sideParam === "inline-end") && (renderedSide === "right" || renderedSide === "left")) return renderedSide === "right" === isRtl ? "inline-start" : "inline-end";
	return renderedSide;
}
function getPhysicalSide(side, isRtl) {
	if (side === "inline-start") return isRtl ? "right" : "left";
	if (side === "inline-end") return isRtl ? "left" : "right";
	return side;
}
function getOffsetData(state, sideParam, isRtl) {
	const { rects, placement } = state;
	return {
		side: getLogicalSide(sideParam, getSide(placement), isRtl),
		align: getAlignment(placement) || "center",
		anchor: {
			width: rects.reference.width,
			height: rects.reference.height
		},
		positioner: {
			width: rects.floating.width,
			height: rects.floating.height
		}
	};
}
/**
* Provides standardized anchor positioning behavior for floating elements. Wraps Floating UI's
* `useFloating` hook.
*/
function useAnchorPositioning(params) {
	const { anchor, positionMethod = "absolute", side: sideParam = "bottom", sideOffset = 0, align = "center", alignOffset = 0, collisionBoundary = "clipping-ancestors", collisionPadding: collisionPaddingParam = 5, sticky = false, arrowPadding = 5, disableAnchorTracking = false, inline: inlineMiddleware, keepMounted, interactionStore, mounted, collisionAvoidance, shift: shift$3, adaptiveOrigin, lazyFlip } = params;
	const collisionAvoidanceSide = collisionAvoidance.side || "flip";
	const collisionAvoidanceAlign = collisionAvoidance.align || "flip";
	const collisionAvoidanceFallbackAxisSide = collisionAvoidance.fallbackAxisSide || "end";
	const shiftCrossAxis = shift$3?.crossAxis;
	const shiftRootBoundary = shift$3?.rootBoundary;
	const anchorDep = typeof anchor === "function" ? true : anchor;
	const latest = useValueAsRef({
		anchor,
		mounted,
		sideOffset,
		alignOffset
	});
	const isRtl = useDirection() === "rtl";
	const [mountPlacement, setMountPlacement] = import_react.useState(null);
	if (!mounted && mountPlacement !== null) setMountPlacement(null);
	const lockAlign = lazyFlip === "placement";
	const mountSide = mountPlacement ? getSide(mountPlacement) : null;
	const mountAlign = mountPlacement && lockAlign ? getAlignment(mountPlacement) || "center" : null;
	const side = mountSide || getPhysicalSide(sideParam, isRtl);
	const placementAlign = mountAlign || align;
	const placement = placementAlign === "center" ? side : `${side}-${placementAlign}`;
	const collisionPadding = getPaddingObject(0);
	const flipPadding = getPaddingObject(0);
	function setPadding(edge, opposite) {
		const padding = typeof collisionPaddingParam === "number" ? collisionPaddingParam : collisionPaddingParam[edge] || 0;
		collisionPadding[edge] = padding;
		flipPadding[edge] = padding + 1 + (sideParam === opposite ? 1 : 0);
	}
	setPadding("top", "bottom");
	setPadding("right", "left");
	setPadding("bottom", "top");
	setPadding("left", "right");
	const commonCollisionProps = {
		boundary: collisionBoundary === "clipping-ancestors" ? "clippingAncestors" : collisionBoundary,
		padding: collisionPadding
	};
	const arrowElementRef = import_react.useRef(null);
	const sideOffsetDep = typeof sideOffset !== "function" ? sideOffset : 0;
	const alignOffsetDep = typeof alignOffset !== "function" ? alignOffset : 0;
	const middleware = [];
	if (inlineMiddleware) middleware.push(inlineMiddleware);
	middleware.push(offset((state) => {
		let { sideOffset: mainAxis, alignOffset: crossAxis } = latest.current;
		if (typeof mainAxis === "function" || typeof crossAxis === "function") {
			const data = getOffsetData(state, sideParam, isRtl);
			mainAxis = evaluate(mainAxis, data);
			crossAxis = evaluate(crossAxis, data);
		}
		return {
			mainAxis,
			crossAxis,
			alignmentAxis: crossAxis
		};
	}, [
		sideOffsetDep,
		alignOffsetDep,
		isRtl,
		sideParam
	]));
	const shiftDisabled = collisionAvoidanceAlign === "none" && collisionAvoidanceSide !== "shift";
	const crossAxisShiftEnabled = !shiftDisabled && (sticky || shiftCrossAxis || collisionAvoidanceSide === "shift");
	const flipOptions = {
		...commonCollisionProps,
		padding: flipPadding,
		mainAxis: !shiftCrossAxis && collisionAvoidanceSide === "flip",
		crossAxis: collisionAvoidanceAlign === "flip" ? "alignment" : false,
		fallbackAxisSideDirection: collisionAvoidanceFallbackAxisSide
	};
	const flipMiddleware = collisionAvoidanceSide === "none" ? null : flip(({ middlewareData }) => middlewareData.size ? {
		...flipOptions,
		padding: collisionPadding
	} : flipOptions, [flipOptions]);
	const shiftMiddleware = shiftDisabled ? null : shift({
		...commonCollisionProps,
		rootBoundary: shiftRootBoundary,
		mainAxis: collisionAvoidanceAlign !== "none",
		crossAxis: crossAxisShiftEnabled,
		limiter: sticky || shiftCrossAxis ? void 0 : limitShift((limitData) => {
			if (!arrowElementRef.current) return {};
			const { width, height } = arrowElementRef.current.getBoundingClientRect();
			const sideAxis = getSideAxis(limitData.placement);
			const arrowSize = sideAxis === "y" ? width : height;
			const offsetAmount = sideAxis === "y" ? collisionPadding.left + collisionPadding.right : collisionPadding.top + collisionPadding.bottom;
			return { offset: arrowSize / 2 + offsetAmount / 2 };
		})
	}, [
		commonCollisionProps,
		sticky,
		shiftCrossAxis,
		shiftRootBoundary,
		collisionPadding,
		collisionAvoidanceAlign
	]);
	if (collisionAvoidanceSide === "shift" || collisionAvoidanceAlign === "shift" || placementAlign === "center") middleware.push(shiftMiddleware, flipMiddleware);
	else middleware.push(flipMiddleware, shiftMiddleware);
	middleware.push(size({
		...commonCollisionProps,
		apply({ elements: { floating }, availableWidth, availableHeight, rects }) {
			if (!latest.current.mounted) return;
			const floatingStyle = floating.style;
			floatingStyle.setProperty(AVAILABLE_WIDTH_VAR, `${availableWidth}px`);
			floatingStyle.setProperty(AVAILABLE_HEIGHT_VAR, `${availableHeight}px`);
			const dpr = getWindow(floating).devicePixelRatio || 1;
			const { x, y, width, height } = rects.reference;
			const anchorWidth$1 = (Math.round((x + width) * dpr) - Math.round(x * dpr)) / dpr;
			const anchorHeight$1 = (Math.round((y + height) * dpr) - Math.round(y * dpr)) / dpr;
			floatingStyle.setProperty(anchorWidth, `${anchorWidth$1}px`);
			floatingStyle.setProperty(anchorHeight, `${anchorHeight$1}px`);
		}
	}), arrow(arrowElementRef, arrowPadding), {
		name: "transformOrigin",
		fn(state) {
			const { elements: { floating }, middlewareData, placement: renderedPlacement, platform, rects, y } = state;
			const renderedSide = getSide(renderedPlacement);
			const renderedAlign = getAlignment(renderedPlacement);
			const crossAxis = getAlignmentAxis(renderedPlacement);
			const isVertical = crossAxis === "x";
			const arrowEl = arrowElementRef.current;
			const sideOffsetValue = typeof sideOffset === "function" ? sideOffset(getOffsetData(state, sideParam, isRtl)) : sideOffset;
			let crossOrigin;
			if (!arrowEl && renderedAlign && Math.abs(middlewareData.shift?.[crossAxis] || 0) <= 1) crossOrigin = renderedAlign === "start" === (isVertical && platform.isRTL?.(floating) === true) ? "100%" : "0%";
			else crossOrigin = `${(middlewareData.arrow?.[crossAxis] || 0) + (arrowEl?.[isVertical ? "clientWidth" : "clientHeight"] || 0) / 2}px`;
			let sideOrigin = renderedSide === "top" || renderedSide === "left" ? `calc(100% + ${sideOffsetValue}px)` : `${-sideOffsetValue}px`;
			if (crossAxisShiftEnabled && isVertical && Math.abs(middlewareData.shift?.y || 0) > sideOffsetValue) sideOrigin = `${rects.reference.y + rects.reference.height / 2 - y}px`;
			floating.style.setProperty(transformOrigin, isVertical ? `${crossOrigin} ${sideOrigin}` : `${sideOrigin} ${crossOrigin}`);
			return {};
		}
	}, hide, adaptiveOrigin);
	useIsoLayoutEffect(() => {
		if (!mounted) interactionStore.clearPositioning();
	}, [mounted, interactionStore]);
	const autoUpdateOptions = import_react.useMemo(() => ({
		ancestorScroll: !disableAnchorTracking,
		elementResize: !disableAnchorTracking && typeof ResizeObserver !== "undefined",
		layoutShift: !disableAnchorTracking && typeof IntersectionObserver !== "undefined"
	}), [disableAnchorTracking]);
	const { refs, elements, x, y, middlewareData, update, placement: renderedPlacement, context, isPositioned, floatingStyles: originalFloatingStyles } = useBaseUIFloating({
		rootStore: interactionStore,
		open: keepMounted ? mounted : void 0,
		placement,
		middleware,
		strategy: positionMethod,
		whileElementsMounted: keepMounted ? void 0 : (...args) => autoUpdate(...args, autoUpdateOptions)
	});
	const refresh = useStableCallback(update);
	const arrowRef = useStableCallback((element) => {
		arrowElementRef.current = element;
		if (isPositioned) queueMicrotask(refresh);
	});
	const adaptiveStyles = middlewareData.adaptiveOrigin;
	const resolvedPosition = isPositioned ? positionMethod : "fixed";
	const floatingStyles = import_react.useMemo(() => {
		let base;
		if (!isPositioned) base = {
			position: resolvedPosition,
			top: 0,
			left: 0
		};
		else if (adaptiveOrigin) base = {
			position: resolvedPosition,
			...adaptiveStyles ?? {
				left: x,
				top: y
			}
		};
		else base = {
			...originalFloatingStyles,
			position: resolvedPosition
		};
		base[AVAILABLE_WIDTH_VAR] = "100vw";
		base[AVAILABLE_HEIGHT_VAR] = "100vh";
		if (!isPositioned) base.opacity = 0;
		return base;
	}, [
		adaptiveOrigin,
		resolvedPosition,
		adaptiveStyles,
		x,
		y,
		originalFloatingStyles,
		isPositioned
	]);
	const registeredPositionReferenceRef = import_react.useRef(null);
	useIsoLayoutEffect(() => {
		if (!mounted) return;
		const anchorValue = latest.current.anchor;
		const resolvedAnchor = typeof anchorValue === "function" ? anchorValue() : anchorValue;
		const finalAnchor = (isRef(resolvedAnchor) ? resolvedAnchor.current : resolvedAnchor) || null;
		if (finalAnchor !== registeredPositionReferenceRef.current) {
			refs.setPositionReference(finalAnchor);
			registeredPositionReferenceRef.current = finalAnchor;
		}
	}, [
		mounted,
		refs,
		anchorDep,
		latest
	]);
	import_react.useEffect(() => {
		if (!mounted) return;
		const anchorValue = latest.current.anchor;
		if (typeof anchorValue === "function") return;
		if (isRef(anchorValue) && anchorValue.current !== registeredPositionReferenceRef.current) {
			refs.setPositionReference(anchorValue.current);
			registeredPositionReferenceRef.current = anchorValue.current;
		}
	}, [
		mounted,
		refs,
		anchorDep,
		latest
	]);
	import_react.useEffect(() => {
		if (keepMounted && mounted && elements.reference && elements.floating) return autoUpdate(elements.reference, elements.floating, update, autoUpdateOptions);
	}, [
		keepMounted,
		mounted,
		elements,
		update,
		autoUpdateOptions
	]);
	const renderedSide = getSide(renderedPlacement);
	const logicalRenderedSide = getLogicalSide(sideParam, renderedSide, isRtl);
	const renderedAlign = getAlignment(renderedPlacement) || "center";
	const anchorHidden = Boolean(middlewareData.hide?.referenceHidden);
	useIsoLayoutEffect(() => {
		if (lazyFlip && mounted && isPositioned && (renderedSide !== side || lockAlign && renderedAlign !== placementAlign)) setMountPlacement(renderedPlacement);
	}, [
		lazyFlip,
		lockAlign,
		mounted,
		isPositioned,
		renderedPlacement,
		renderedSide,
		renderedAlign,
		side,
		placementAlign
	]);
	const arrowStyles = import_react.useMemo(() => ({
		position: "absolute",
		top: middlewareData.arrow?.y,
		left: middlewareData.arrow?.x
	}), [middlewareData.arrow]);
	const arrowUncentered = middlewareData.arrow?.centerOffset !== 0;
	return import_react.useMemo(() => ({
		positionerStyles: floatingStyles,
		arrowStyles,
		arrowRef,
		arrowUncentered,
		side: logicalRenderedSide,
		align: renderedAlign,
		physicalSide: renderedSide,
		anchorHidden,
		refs,
		context,
		isPositioned,
		update
	}), [
		floatingStyles,
		arrowStyles,
		arrowRef,
		arrowUncentered,
		logicalRenderedSide,
		renderedAlign,
		renderedSide,
		anchorHidden,
		refs,
		context,
		isPositioned,
		update
	]);
}
function isRef(param) {
	return param != null && "current" in param;
}
// node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function getDisabledMountTransitionStyles(transitionStatus) {
	return transitionStatus === "starting" ? DISABLED_TRANSITIONS_STYLE : EMPTY_OBJECT;
}
// node_modules/@base-ui/react/utils/popups/positioning/usePositioner.mjs
/**
* Renders the shared outer Positioner element used by popup components.
* Applies the common role, hidden state, transition styles, state attributes, and optional inert styling.
*/
function usePositioner(componentProps, state, { styles, transitionStatus, props, refs, hidden, inert = false }) {
	const style = { ...styles };
	if (inert) style.pointerEvents = "none";
	return useRenderElement("div", componentProps, {
		state,
		ref: refs,
		props: [
			{
				role: "presentation",
				hidden,
				style
			},
			getDisabledMountTransitionStyles(transitionStatus),
			props
		],
		stateAttributesMapping: popupStateMapping
	});
}
// node_modules/@base-ui/react/utils/popups/popupPositioner.mjs
/**
* The state every popup Positioner shares.
*/
/**
* Runs what every popup Positioner does: it positions the popup against its anchor, registers the
* positioner element, and renders it with the shared state.
* The part adds what is specific to its popup, such as a backdrop or a scroll lock.
*/
function usePopupPositioner(store, componentProps, options) {
	const { render, className, style, anchor, positionMethod, side, align, sideOffset, alignOffset, collisionBoundary, collisionPadding, arrowPadding, sticky, disableAnchorTracking, collisionAvoidance, ...elementProps } = componentProps;
	const { forwardedRef, keepMounted, positioning: positioningOverrides } = options;
	const open = store.useState("open");
	const mounted = store.useState("mounted");
	const transitionStatus = store.useState("transitionStatus");
	const instantType = store.useState("instantType");
	const adaptiveOrigin = store.useState("adaptiveOrigin");
	const positioning = useAnchorPositioning({
		anchor,
		interactionStore: store,
		positionMethod,
		mounted,
		side,
		sideOffset,
		align,
		alignOffset,
		arrowPadding,
		collisionBoundary,
		collisionPadding,
		sticky,
		disableAnchorTracking,
		keepMounted,
		collisionAvoidance: collisionAvoidance ?? POPUP_COLLISION_AVOIDANCE,
		adaptiveOrigin,
		...positioningOverrides
	});
	const partState = options.state;
	const partStateValues = partState ? Object.values(partState) : EMPTY_ARRAY;
	return {
		element: usePositioner(componentProps, import_react.useMemo(() => ({
			open,
			side: positioning.side,
			align: positioning.align,
			anchorHidden: positioning.anchorHidden,
			instant: instantType,
			...partState
		}), [
			open,
			positioning.side,
			positioning.align,
			positioning.anchorHidden,
			instantType,
			...partStateValues
		]), {
			styles: positioning.positionerStyles,
			transitionStatus,
			props: elementProps,
			refs: [forwardedRef, store.useStateSetter("positionerElement")],
			hidden: !mounted,
			inert: options.inert ?? !open
		}),
		positioning,
		open,
		mounted
	};
}
// node_modules/@base-ui/react/utils/popups/useAnchoredPopupScrollLock.mjs
var VIEWPORT_WIDTH_TOLERANCE_PX = 20;
/**
* Manages scroll lock for anchored popups. For non-touch opens, scroll lock is applied when
* enabled. For touch opens, scroll lock is applied only when the positioner width is effectively
* viewport-sized.
*/
function useAnchoredPopupScrollLock(enabled, touchOpen, positionerElement, referenceElement) {
	const [touchOpenShouldLockScroll, setTouchOpenShouldLockScroll] = import_react.useState(false);
	useIsoLayoutEffect(() => {
		if (!enabled || !touchOpen || positionerElement == null) {
			setTouchOpenShouldLockScroll(false);
			return;
		}
		const viewportWidth = ownerDocument(positionerElement).documentElement.clientWidth;
		const popupWidth = positionerElement.offsetWidth;
		setTouchOpenShouldLockScroll(viewportWidth > 0 && popupWidth > 0 && popupWidth >= viewportWidth - VIEWPORT_WIDTH_TOLERANCE_PX);
	}, [
		enabled,
		touchOpen,
		positionerElement
	]);
	useScrollLock(enabled && (!touchOpen || touchOpenShouldLockScroll), referenceElement);
}
// node_modules/@base-ui/react/combobox/positioner/ComboboxPositioner.mjs
/**
* Positions the popup against the trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxPositioner = /*#__PURE__*/ import_react.forwardRef(function ComboboxPositioner(componentProps, forwardedRef) {
	const store = useComboboxRootContext();
	const keepMounted = useComboboxPortalContext();
	const modal = store.useState("modal");
	const openMethod = store.useState("openMethod");
	const positionerElement = store.useState("positionerElement");
	const triggerElement = store.useState("triggerElement");
	const inputElement = store.useState("inputElement");
	const inputGroupElement = store.useState("inputGroupElement");
	const inputInsidePopup = store.useState("inputInsidePopup");
	const empty = useListEmpty();
	const { element, positioning, open, mounted } = usePopupPositioner(store, componentProps, {
		forwardedRef,
		keepMounted,
		positioning: {
			anchor: componentProps.anchor ?? (inputInsidePopup ? triggerElement : inputGroupElement ?? inputElement),
			collisionAvoidance: componentProps.collisionAvoidance ?? DROPDOWN_COLLISION_AVOIDANCE,
			lazyFlip: true
		},
		state: { empty }
	});
	useAnchoredPopupScrollLock(open && modal, openMethod === "touch", positionerElement, triggerElement);
	useIsoLayoutEffect(() => {
		store.set("popupSide", positioning.side);
	}, [store, positioning.side]);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ComboboxPositionerContext.Provider, {
		value: positioning,
		children: [mounted && modal && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(InternalBackdrop, {
			inert: inertValue(!open),
			cutout: inputGroupElement ?? inputElement ?? triggerElement
		}), element]
	});
});
// node_modules/@base-ui/react/combobox/popup/ComboboxPopup.mjs
/**
* A container for the list.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxPopup = /*#__PURE__*/ import_react.forwardRef(function ComboboxPopup(componentProps, forwardedRef) {
	const { render, className, style, initialFocus, finalFocus, ...elementProps } = componentProps;
	const store = useComboboxRootContext();
	const positioning = useComboboxPositionerContext();
	const mounted = store.useState("mounted");
	const open = store.useState("open");
	const openMethod = store.useState("openMethod");
	const instantType = store.useState("instantType");
	const popupProps = store.useState("popupProps");
	const transitionStatus = store.useState("transitionStatus");
	const inputInsidePopup = store.useState("inputInsidePopup");
	const inputElement = store.useState("inputElement");
	const modal = store.useState("modal");
	const rootId = store.useState("id");
	const empty = useListEmpty();
	const popupId = elementProps.id ?? (inputInsidePopup ? getComboboxPopupId(rootId) : void 0);
	useIsoLayoutEffect(() => {
		store.set("popupElementId", store.context.popupRef.current?.id || popupId);
		return () => {
			store.set("popupElementId", void 0);
		};
	}, [store, popupId]);
	useOpenChangeComplete({
		open,
		ref: store.context.popupRef,
		onComplete() {
			if (open) store.context.onOpenChangeComplete?.(true);
		}
	});
	const element = useRenderElement("div", componentProps, {
		state: {
			open,
			side: positioning.side,
			align: positioning.align,
			anchorHidden: positioning.anchorHidden,
			transitionStatus,
			empty,
			instant: instantType
		},
		ref: [
			forwardedRef,
			store.context.popupRef,
			store.useStateSetter("popupElement")
		],
		props: [
			popupProps,
			{
				id: popupId,
				role: inputInsidePopup ? "dialog" : "presentation",
				onFocus(event) {
					const target = getTarget(event.nativeEvent);
					if (openMethod !== "touch" && (contains(store.state.listElement, target) || target === event.currentTarget)) store.context.inputRef.current?.focus();
				}
			},
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps
		],
		stateAttributesMapping: popupTransitionStateMapping
	});
	const resolvedInitialFocus = initialFocus === void 0 ? inputInsidePopup ? (interactionType) => interactionType === "touch" ? store.context.popupRef.current : inputElement : false : initialFocus;
	const resolvedFinalFocus = finalFocus ?? (inputInsidePopup ? void 0 : false);
	const focusManagerModal = !inputInsidePopup || modal;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FloatingFocusManager, {
		store: store.interactions,
		disabled: !mounted,
		modal: focusManagerModal,
		openInteractionType: openMethod,
		initialFocus: resolvedInitialFocus,
		returnFocus: resolvedFinalFocus,
		getInsideElements: () => [store.context.startDismissRef.current, store.context.endDismissRef.current],
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [element, focusManagerModal && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxInternalDismissButton, { ref: store.context.endDismissRef })] })
	});
});
// node_modules/@base-ui/react/combobox/item/ComboboxItemContext.mjs
/**
* Whether the item is selected.
*/
var ComboboxItemContext = /*#__PURE__*/ import_react.createContext(void 0);
function useComboboxItemContext() {
	const context = import_react.useContext(ComboboxItemContext);
	if (context === void 0) throw new Error(formatErrorMessage(19));
	return context;
}
// node_modules/@base-ui/react/combobox/row/ComboboxRowContext.mjs
var ComboboxRowContext = /*#__PURE__*/ import_react.createContext(false);
function useComboboxRowContext() {
	return import_react.useContext(ComboboxRowContext);
}
// node_modules/@base-ui/react/combobox/item/ComboboxItem.mjs
function ComboboxItemInner(props) {
	const { componentProps, forwardedRef, virtualized, indexFromFilter } = props;
	const { render, className, style, value: itemValue = null, index: indexProp, disabled: disabledProp = false, nativeButton = false, ...elementProps } = componentProps;
	const listItem = useCompositeListItem({
		guess: true,
		index: indexProp
	});
	const store = useComboboxRootContext();
	const isRow = useComboboxRowContext();
	const hasItems = useComboboxHasItemsContext();
	const { props: itemProps, id: rootId, selectionMode, disabled: rootDisabled, readOnly, isItemEqualToValue } = store.useState("itemRoot");
	const disabled = rootDisabled || disabledProp;
	const selectable = selectionMode !== "none";
	const index = indexProp ?? indexFromFilter ?? listItem.index;
	const hasRegistered = index !== -1;
	const highlighted = store.useState("isActive", index);
	const matchesSelectedValue = store.useState("isSelected", itemValue);
	const itemRef = import_react.useRef(null);
	const id = rootId != null && hasRegistered ? `${rootId}-${index}` : void 0;
	const selected = Boolean(matchesSelectedValue) && selectable;
	useIsoLayoutEffect(() => {
		if (!(hasRegistered && (virtualized || indexProp != null))) return;
		const list = store.context.listRef.current;
		list[index] = itemRef.current;
		return () => {
			delete list[index];
		};
	}, [
		hasRegistered,
		virtualized,
		index,
		indexProp,
		store
	]);
	useIsoLayoutEffect(() => {
		if (!hasRegistered || hasItems) return;
		const visibleValues = store.context.valuesRef.current;
		visibleValues[index] = itemValue;
		return () => {
			delete visibleValues[index];
		};
	}, [
		hasRegistered,
		hasItems,
		index,
		itemValue,
		store
	]);
	useIsoLayoutEffect(() => {
		if (!hasRegistered || hasItems) return;
		const selectedValue = store.state.selectedValue;
		let nextIndex = store.state.selectedIndex;
		if (store.state.selectionMode === "multiple" && Array.isArray(selectedValue)) nextIndex = resolveSelectedIndex(index, itemValue, store.context.valuesRef.current, selectedValue, isItemEqualToValue, nextIndex);
		else if (compareItemEquality(itemValue, selectedValue, isItemEqualToValue)) nextIndex = index;
		store.set("selectedIndex", nextIndex);
	}, [
		hasRegistered,
		hasItems,
		store,
		index,
		itemValue,
		isItemEqualToValue
	]);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		focusableWhenDisabled: true,
		native: nativeButton,
		composite: true
	});
	const state = {
		disabled,
		selected,
		highlighted
	};
	function commitSelection(nativeEvent) {
		function selectItem() {
			store.context.handleSelection(nativeEvent, itemValue);
		}
		if (store.state.submitOnItemClick) {
			import_react_dom.flushSync(selectItem);
			store.context.requestSubmit();
		} else selectItem();
	}
	const defaultProps = {
		id,
		role: isRow ? "gridcell" : "option",
		"aria-selected": selectable ? selected : void 0,
		tabIndex: void 0,
		onPointerDownCapture(event) {
			if (event.isPrimary) store.context.pointerDownItemRef.current = event.currentTarget;
			event.preventDefault();
		},
		onMouseDown(event) {
			event.preventDefault();
		},
		onClick(event) {
			if (disabled || readOnly) return;
			commitSelection(event.nativeEvent);
		},
		onMouseUp(event) {
			const pointerStartedOnItem = store.context.pointerDownItemRef.current === event.currentTarget;
			store.context.pointerDownItemRef.current = null;
			if (disabled || readOnly || event.button !== 0 || pointerStartedOnItem || !highlighted) return;
			commitSelection(event.nativeEvent);
		}
	};
	const element = useRenderElement("div", componentProps, {
		ref: [
			buttonRef,
			forwardedRef,
			listItem.ref,
			itemRef
		],
		state,
		props: [
			itemProps,
			defaultProps,
			elementProps,
			getButtonProps
		]
	});
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxItemContext.Provider, {
		value: selected,
		children: element
	});
}
/**
* Resolves the index from the filtered items for the virtualized fallback (no `index` prop).
* Isolated here so that this per-keystroke subscription to the derived-items context is only
* paid by virtualized items. Those re-render on every input change anyway — the parent
* virtualizer re-windows the list as the filtered set changes — so the extra subscription costs
* them nothing, while it keeps every non-virtualized item off that context.
*/
function ComboboxItemVirtualizedIndex(props) {
	const { componentProps, forwardedRef } = props;
	const isItemEqualToValue = useComboboxRootContext().useState("isItemEqualToValue");
	const { flatFilteredValues } = useComboboxDerivedItemsContext();
	const indexFromFilter = findItemIndex(flatFilteredValues, componentProps.value ?? null, isItemEqualToValue);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxItemInner, {
		componentProps,
		forwardedRef,
		virtualized: true,
		indexFromFilter
	});
}
/**
* An individual item in the list.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxItem = /*#__PURE__*/ import_react.memo(/*#__PURE__*/ import_react.forwardRef(function ComboboxItem(componentProps, forwardedRef) {
	const virtualized = useComboboxRootContext().useState("virtualized");
	if (virtualized && componentProps.index == null) return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxItemVirtualizedIndex, {
		componentProps,
		forwardedRef
	});
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ComboboxItemInner, {
		componentProps,
		forwardedRef,
		virtualized,
		indexFromFilter: void 0
	});
}));
// node_modules/@base-ui/react/combobox/empty/ComboboxEmpty.mjs
/**
* Renders its children only when the list is empty.
* Requires the `items` prop on the root component.
* Announces changes politely to screen readers.
* This component's root element must remain mounted in the DOM to announce
* changes consistently across screen readers. Avoid hiding or removing the
* component itself with `display: none`, `hidden`, `aria-hidden`, or conditional
* rendering. Prefer updating or conditionally rendering its children instead.
* Renders a `<div>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxEmpty = /*#__PURE__*/ import_react.forwardRef(function ComboboxEmpty(componentProps, forwardedRef) {
	const { render, className, style, children: childrenProp, ...elementProps } = componentProps;
	const { filteredItems } = useComboboxDerivedItemsContext();
	const store = useComboboxRootContext();
	const emptyRef = useInitialLiveRegionTextMutation();
	const children = filteredItems.length === 0 ? childrenProp : null;
	return useRenderElement("div", componentProps, {
		ref: [
			forwardedRef,
			store.context.emptyRef,
			emptyRef
		],
		props: [{
			children,
			role: "status",
			"aria-live": "polite",
			"aria-atomic": true
		}, elementProps]
	});
});
// node_modules/@base-ui/react/combobox/root/ComboboxRoot.mjs
/**
* Groups all parts of the combobox.
* Doesn't render its own HTML element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
function ComboboxRoot(props) {
	const { multiple = false, defaultValue, value, onValueChange, autoComplete, ...other } = props;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(AriaCombobox, {
		...other,
		selectionMode: multiple ? "multiple" : "single",
		selectedValue: value,
		defaultSelectedValue: defaultValue,
		onSelectedValueChange: onValueChange,
		formAutoComplete: autoComplete
	});
}
// node_modules/@base-ui/react/utils/ItemIndicator.mjs
var ItemIndicator = /*#__PURE__*/ import_react.memo(/*#__PURE__*/ import_react.forwardRef(function ItemIndicator(componentProps, forwardedRef) {
	const { render, className, style, keepMounted, selected, ...elementProps } = componentProps;
	const indicatorRef = import_react.useRef(null);
	const { transitionStatus, setMounted } = useTransitionStatus(selected);
	const element = useRenderElement("span", componentProps, {
		ref: [forwardedRef, indicatorRef],
		state: {
			selected,
			transitionStatus
		},
		props: [{
			"aria-hidden": true,
			children: "✔️"
		}, elementProps],
		stateAttributesMapping: transitionStatusMapping
	});
	useOpenChangeComplete({
		batch: true,
		enabled: !selected,
		open: selected,
		ref: indicatorRef,
		onComplete() {
			if (!selected) setMounted(false);
		}
	});
	return element;
}));
// node_modules/@base-ui/react/combobox/item-indicator/ComboboxItemIndicator.mjs
/**
* Indicates whether the item is selected.
* Renders a `<span>` element.
*
* Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
*/
var ComboboxItemIndicator = /*#__PURE__*/ import_react.forwardRef(function ComboboxItemIndicator(componentProps, forwardedRef) {
	const selected = useComboboxItemContext();
	if (!(componentProps.keepMounted || selected)) return null;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ItemIndicator, {
		...componentProps,
		selected,
		ref: forwardedRef
	});
});
// node_modules/@base-ui/react/context-menu/root/ContextMenuRootContext.mjs
var ContextMenuRootContext = /*#__PURE__*/ import_react.createContext(void 0);
function useContextMenuRootContext(optional = true) {
	const context = import_react.useContext(ContextMenuRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(25));
	return context;
}
// node_modules/@base-ui/react/menu/root/MenuRootContext.mjs
var MenuRootContext = /*#__PURE__*/ import_react.createContext(void 0);
var MenuDisabledContext = /*#__PURE__*/ import_react.createContext(false);
function useMenuRootContext(optional) {
	const context = import_react.useContext(MenuRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(36));
	return context;
}
// node_modules/@base-ui/react/menu/filter-root/MenuFilterContext.mjs
/**
* The filter implementation that a filterable root hands to the parts below it. Only the roots
* `Menu.FilterProvider` renders import it, so a plain menu never bundles it. Parts whose whole
* structure differs are swapped as components; parts that only register with the filter call an
* injected hook, so a menu that never renders them doesn't bundle a second implementation.
*/
/** Static below a filter root: the implementation never changes, so subscribers never re-render. */
var MenuFilterImplContext = /*#__PURE__*/ import_react.createContext(null);
/**
* The filter implementation when the menu this part belongs to is filterable, otherwise `null`.
* `virtualFocus` marks a filter root; a plain `Menu.Root` never sets it. The result is fixed for
* a mounted part: a filter root can't appear above it without remounting it.
*/
function useMenuFilterImpl(scope = "root") {
	const impl = import_react.useContext(MenuFilterImplContext);
	const root = import_react.useContext(MenuRootContext);
	if (impl === null || root === void 0) return null;
	return (scope === "submenu-trigger" ? root.virtualFocus || root.parentVirtualFocus : root.virtualFocus) ? impl : null;
}
var UNFILTERED = {
	visible: true,
	ref: null
};
function useUnfilteredItem() {
	return UNFILTERED;
}
/**
* Registers an item part with the filter of the menu it belongs to. A plain menu's items are
* always visible.
*/
function useMenuFilterItem(props, forwardedRef, scope = "root") {
	const impl = useMenuFilterImpl(scope);
	const item = ((scope === "submenu-trigger" ? impl?.useSubmenuTrigger : impl?.useItem) ?? useUnfilteredItem)({
		label: props.label,
		children: props.children,
		render: props.render
	});
	const ref = useMergedRefs(forwardedRef, item.ref);
	return {
		visible: item.visible,
		ref,
		props: item.props
	};
}
// node_modules/@base-ui/react/menu/utils/menuTreeEvents.mjs
/**
* The events the menus of one popup tree share.
*/
var menuTreeEvents = /* @__PURE__ */ new WeakMap();
/**
* Returns the events the menus in the given popup tree share.
*/
function getMenuTreeEvents(tree) {
	let events = menuTreeEvents.get(tree);
	if (!events) {
		events = createEventEmitter();
		menuTreeEvents.set(tree, events);
	}
	return events;
}
// node_modules/@base-ui/react/menu/item/useMenuItemCommonProps.mjs
function preventMouseDownDefault(event) {
	event.preventDefault();
}
/**
* Returns common props shared by all menu item types.
* This hook extracts the shared logic for id, role, tabIndex, and interaction handlers.
*/
function useMenuItemCommonProps(params) {
	const { closeOnClick, highlighted, id, itemRef, isSubmenuTrigger } = params;
	const rootContext = useMenuRootContext();
	const contextMenuContext = useContextMenuRootContext(true);
	const { store } = rootContext;
	const virtualFocus = isSubmenuTrigger ? rootContext.parentVirtualFocus : rootContext.virtualFocus;
	const listStore = isSubmenuTrigger && rootContext.parent.type === "menu" ? rootContext.parent.store : store;
	const ariaSelected = listStore.useState("webkitAriaSelected", highlighted);
	const nodeId = listStore.useState("popupNodeId");
	const typingRef = listStore.context.typingRef;
	const menuEvents = getMenuTreeEvents(store.useState("popupTree"));
	const highlightedWhileOpen = store.useState("highlightedWhileOpen", highlighted);
	return {
		id,
		role: "menuitem",
		tabIndex: !virtualFocus && highlightedWhileOpen ? 0 : -1,
		"aria-selected": ariaSelected,
		onMouseDown: virtualFocus ? preventMouseDownDefault : void 0,
		onKeyDown(event) {
			if (event.key === " " && typingRef.current) event.preventDefault();
		},
		onMouseMove(event) {
			if (!nodeId) return;
			menuEvents.emit("nodeItemHover", {
				nodeId,
				target: event.currentTarget
			});
		},
		onClick(event) {
			if (closeOnClick) menuEvents.emit("treeClose", {
				domEvent: event.nativeEvent,
				reason: itemPress
			});
		},
		onMouseUp(event) {
			if (contextMenuContext) {
				const initialCursorPoint = contextMenuContext.initialCursorPointRef.current;
				contextMenuContext.initialCursorPointRef.current = null;
				if (initialCursorPoint && Math.abs(event.clientX - initialCursorPoint.x) <= 1 && Math.abs(event.clientY - initialCursorPoint.y) <= 1) return;
				if (!mac && event.button === 2) return;
			}
			if (itemRef.current && !isSubmenuTrigger && store.context.allowMouseUpTriggerRef.current && (!contextMenuContext || event.button === 2)) {
				if (!virtualFocus) itemRef.current.focus({ preventScroll: true });
				dispatchClickWithModifiers(itemRef.current, event, {
					detail: 1,
					pointerType: "mouse"
				});
			}
		}
	};
}
// node_modules/@base-ui/react/menu/item/useMenuItem.mjs
function useMenuItem(params) {
	const { closeOnClick, disabled, highlighted, id, nativeButton, isSubmenuTrigger } = params;
	const itemRef = import_react.useRef(null);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		focusableWhenDisabled: true,
		native: nativeButton,
		composite: true
	});
	const commonProps = useMenuItemCommonProps({
		closeOnClick,
		highlighted,
		id,
		itemRef,
		isSubmenuTrigger
	});
	function getItemProps(externalProps) {
		return mergeProps(commonProps, externalProps, getButtonProps);
	}
	return {
		getItemProps,
		itemRef: useMergedRefs(itemRef, buttonRef)
	};
}
/**
* `useMenuItem` for an item of the nearest menu, with the list registration and store state every
* such item needs.
*/
function useRegularMenuItem(params, forwardedRef) {
	const { store } = useMenuRootContext();
	const listItem = useCompositeListItem({
		guess: true,
		label: params.label
	});
	const id = useBaseUiId(params.id);
	const rootDisabled = store.useState("disabled");
	const highlighted = store.useState("isActive", listItem.index);
	const itemProps = store.useState("itemProps");
	const disabled = params.disabled || rootDisabled;
	const { getItemProps, itemRef } = useMenuItem({
		closeOnClick: params.closeOnClick,
		disabled,
		highlighted,
		id,
		nativeButton: params.nativeButton
	});
	return {
		disabled,
		highlighted,
		itemProps,
		getItemProps,
		ref: [
			itemRef,
			forwardedRef,
			listItem.ref
		]
	};
}
// node_modules/@base-ui/react/menu/item/MenuItem.mjs
var MenuItemPlain = /*#__PURE__*/ import_react.forwardRef(function MenuItemPlain(componentProps, forwardedRef) {
	const { render, className, id: idProp, label, nativeButton = false, disabled: disabledProp = false, closeOnClick = true, style, ...elementProps } = componentProps;
	const { disabled, highlighted, itemProps, getItemProps, ref } = useRegularMenuItem({
		label,
		id: idProp,
		disabled: disabledProp,
		closeOnClick,
		nativeButton
	}, forwardedRef);
	return useRenderElement("div", componentProps, {
		state: {
			disabled,
			highlighted
		},
		props: [
			itemProps,
			elementProps,
			getItemProps
		],
		ref
	});
});
var MenuItem = /*#__PURE__*/ import_react.forwardRef(function MenuItem(props, forwardedRef) {
	const filterItem = useMenuFilterItem(props, forwardedRef);
	if (!filterItem.visible) return null;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(MenuItemPlain, {
		...props,
		ref: filterItem.ref
	});
});
// node_modules/@base-ui/react/utils/popups/interactions/useHoverShared.mjs
function resolveValue(value, pointerType) {
	if (pointerType != null && !isMouseLikePointerType(pointerType)) return 0;
	if (typeof value === "function") return value();
	return value;
}
function getDelay(value, prop, pointerType) {
	const result = resolveValue(value, pointerType);
	if (typeof result === "number") return result;
	return result?.[prop];
}
function getRestMs(value) {
	if (typeof value === "function") return value();
	return value;
}
function isClickLikeOpenEvent(openEventType, interactedInside) {
	return interactedInside || openEventType === "click" || openEventType === "mousedown";
}
function isHoverOpenEvent(openEventType) {
	return openEventType?.includes("mouse") && openEventType !== "mousedown";
}
// node_modules/@base-ui/react/utils/popups/interactions/hoverIntent.mjs
/**
* Options of one trigger. Several triggers can share a popup, so each trigger passes its own
* options with every call. Values behind `Latest` are read when they are needed, so a timer or
* the safe polygon that runs later sees the trigger's latest props.
*/
var pointerEventsOwnerByScopeElement = /* @__PURE__ */ new WeakMap();
/**
* Decides when hovering opens and closes one popup: the open and close delays, rest detection,
* the safe polygon between the trigger and the popup, and blocking pointer events outside them.
*
* Every popup with hover interactions has one, shared by all its triggers and its popup.
* Get it with `getHoverIntent()`.
*/
var HoverIntent = class {
	/**
	* The pointer type of the latest trigger interaction.
	*/
	pointerType = void 0;
	interactedInside = false;
	safePolygonHandler = void 0;
	blockMouseMove = true;
	blockedPointerEvents = null;
	restTimeoutPending = false;
	openChangeTimeout = new Timeout();
	restTimeout = new Timeout();
	/**
	* The safe polygon options of the active trigger.
	*/
	handleCloseOptions = void 0;
	constructor(store) {
		this.store = store;
		store.context.events.on("droppedClose", () => this.cancel());
	}
	isClickLikeOpen() {
		return isClickLikeOpenEvent(this.store.context.openEvent?.type, this.interactedInside);
	}
	/**
	* Cancels a pending hover open: the open delay and rest detection.
	*/
	cancelPendingOpen() {
		this.openChangeTimeout.clear();
		this.restTimeout.clear();
		this.restTimeoutPending = false;
	}
	/**
	* Stops what the triggers have in flight when the popup closes: the safe polygon, both timers
	* and rest detection. Mouse movement can't open the popup until a trigger is entered again.
	*/
	cancel() {
		this.stopSafePolygon();
		this.cancelPendingOpen();
		this.blockMouseMove = true;
	}
	/**
	* Forgets the interaction once the popup has closed.
	*/
	reset() {
		this.pointerType = void 0;
		this.restTimeoutPending = false;
		this.interactedInside = false;
		this.restoreOutsidePointerEvents();
	}
	/**
	* Removes the safe polygon's `mousemove` listener.
	*/
	stopSafePolygon = () => {
		if (!this.safePolygonHandler) return;
		ownerDocument(this.store.select("anchorElement")).removeEventListener("mousemove", this.safePolygonHandler);
		this.safePolygonHandler = void 0;
	};
	/**
	* Blocks pointer events within `scopeElement`, except on the trigger and positioner elements,
	* so the pointer can travel to the popup without hovering anything else.
	* Takes over the scope element from another popup that blocks it.
	*/
	blockOutsidePointerEvents(elements) {
		const { scopeElement, triggerElement, positionerElement } = elements;
		const existingOwner = pointerEventsOwnerByScopeElement.get(scopeElement);
		if (existingOwner && existingOwner !== this) existingOwner.restoreOutsidePointerEvents();
		this.restoreOutsidePointerEvents();
		this.blockedPointerEvents = elements;
		pointerEventsOwnerByScopeElement.set(scopeElement, this);
		scopeElement.style.pointerEvents = "none";
		triggerElement.style.pointerEvents = "auto";
		positionerElement.style.pointerEvents = "auto";
	}
	/**
	* Undoes `blockOutsidePointerEvents()`, unless another popup has taken over the scope element.
	*/
	restoreOutsidePointerEvents = () => {
		const blocked = this.blockedPointerEvents;
		if (!blocked) return;
		const { scopeElement, triggerElement, positionerElement } = blocked;
		if (pointerEventsOwnerByScopeElement.get(scopeElement) === this) {
			scopeElement.style.removeProperty("pointer-events");
			triggerElement.style.removeProperty("pointer-events");
			positionerElement.style.removeProperty("pointer-events");
			pointerEventsOwnerByScopeElement.delete(scopeElement);
		}
		this.blockedPointerEvents = null;
	};
	onTriggerMouseEnter(event, options) {
		const { store } = this;
		this.openChangeTimeout.clear();
		this.blockMouseMove = false;
		if (options.mouseOnly && !isMouseLikePointerType(this.pointerType)) return;
		const restMsValue = getRestMs(options.restMs.current);
		const openDelay = getDelay(options.delay.current, "open", this.pointerType);
		const eventTarget = getTarget(event);
		const currentTarget = event.currentTarget ?? null;
		const currentDomReference = store.select("anchorElement");
		let triggerNode = currentTarget;
		if (isElement(eventTarget) && !store.context.triggerElements.hasElement(eventTarget)) {
			for (const triggerElement of store.context.triggerElements.elements()) if (contains(triggerElement, eventTarget)) {
				triggerNode = triggerElement;
				break;
			}
		}
		if (isElement(currentTarget) && isElement(currentDomReference) && !store.context.triggerElements.hasElement(currentTarget) && contains(currentTarget, currentDomReference)) triggerNode = currentDomReference;
		const isOverInactive = triggerNode == null ? false : this.isOverInactiveTrigger(currentDomReference, triggerNode, eventTarget);
		const isOpen = store.select("open");
		const isInClosingTransition = store.select("transitionStatus") === "ending";
		const isHoverCloseTransition = !isOpen && isInClosingTransition && options.isHoverCloseActive.current;
		const isReenteringSameTriggerDuringCloseTransition = !isOverInactive && isElement(triggerNode) && isElement(currentDomReference) && contains(currentDomReference, triggerNode) && isHoverCloseTransition;
		const isRestOnlyDelay = restMsValue > 0 && !openDelay;
		const shouldOpenImmediately = isOverInactive && (isOpen || isHoverCloseTransition) || isReenteringSameTriggerDuringCloseTransition;
		const shouldOpen = !isOpen || isOverInactive;
		const open = () => {
			if (options.shouldOpen()) store.setOpen(true, createChangeEventDetails(triggerHover, event, triggerNode));
		};
		if (shouldOpenImmediately) {
			this.cancelPendingOpen();
			open();
			return;
		}
		if (isRestOnlyDelay || !shouldOpen) return;
		if (openDelay) this.openChangeTimeout.start(openDelay, open);
		else open();
	}
	onTriggerMouseLeave(event, options) {
		const { store } = this;
		if (this.isClickLikeOpen()) {
			this.restoreOutsidePointerEvents();
			return;
		}
		this.stopSafePolygon();
		const doc = ownerDocument(store.select("anchorElement"));
		this.restTimeout.clear();
		this.restTimeoutPending = false;
		const handleCloseContextBase = this.store.context.positioning ?? options.getHandleCloseContext?.();
		if (isTargetInsideEnabledTrigger(event.relatedTarget, store.context.triggerElements)) return;
		const handleClose = options.handleClose.current;
		if (handleClose && handleCloseContextBase) {
			if (!store.select("open")) this.openChangeTimeout.clear();
			const currentTrigger = options.triggerElementRef.current;
			const tree = store.select("popupTree");
			this.safePolygonHandler = handleClose({
				...handleCloseContextBase,
				tree,
				nodeId: store.select("popupNodeId"),
				x: event.clientX,
				y: event.clientY,
				onClose: () => {
					this.restoreOutsidePointerEvents();
					this.stopSafePolygon();
					if (options.enabled.current && !this.isClickLikeOpen() && currentTrigger === store.select("anchorElement")) this.closeWithDelay(event, options.delay.current);
				}
			});
			doc.addEventListener("mousemove", this.safePolygonHandler);
			this.safePolygonHandler(event);
			return;
		}
		if (this.pointerType !== "touch" || !contains(store.select("positionerElement"), event.relatedTarget)) this.closeWithDelay(event, options.delay.current);
	}
	onTriggerMouseMove(event, options) {
		const { store } = this;
		const { nativeEvent } = event;
		const trigger = event.currentTarget;
		const currentDomReference = store.select("anchorElement");
		const currentOpen = store.select("open");
		const isOverInactive = this.isOverInactiveTrigger(currentDomReference, trigger, event.target);
		if (options.mouseOnly && !isMouseLikePointerType(this.pointerType)) return;
		if (currentOpen && isOverInactive && this.handleCloseOptions?.blockPointerEvents) {
			const positionerElement = store.select("positionerElement");
			if (positionerElement) {
				const scopeElement = this.handleCloseOptions?.getScope?.() ?? trigger.ownerDocument.body;
				this.blockOutsidePointerEvents({
					scopeElement,
					triggerElement: trigger,
					positionerElement
				});
			}
		}
		const restMsValue = getRestMs(options.restMs.current);
		if (currentOpen && !isOverInactive || restMsValue === 0) return;
		if (!isOverInactive && this.restTimeoutPending && event.movementX ** 2 + event.movementY ** 2 < 2) return;
		this.restTimeout.clear();
		const handleMouseMove = () => {
			this.restTimeoutPending = false;
			if (this.isClickLikeOpen()) return;
			const latestOpen = store.select("open");
			if (!this.blockMouseMove && (!latestOpen || isOverInactive) && options.shouldOpen()) store.setOpen(true, createChangeEventDetails(triggerHover, nativeEvent, trigger));
		};
		if (this.pointerType === "touch") import_react_dom.flushSync(handleMouseMove);
		else if (isOverInactive && currentOpen) handleMouseMove();
		else {
			this.restTimeoutPending = true;
			this.restTimeout.start(restMsValue, handleMouseMove);
		}
	}
	/**
	* Blocks pointer events outside the popup and its trigger while a hover-opened popup is open,
	* if the active trigger's safe polygon asks for it.
	* Returns whether pointer events were blocked.
	*/
	blockOutsidePointerEventsForPopup(triggerElement, positionerElement, tree, parentId) {
		if (!this.handleCloseOptions?.blockPointerEvents || !isHoverOpenEvent(this.store.context.openEvent?.type)) return false;
		const doc = ownerDocument(positionerElement);
		const parentFloating = tree?.getNode(parentId)?.context?.elements.floating;
		if (parentFloating) parentFloating.style.pointerEvents = "";
		const previousScopeElement = this.blockedPointerEvents?.scopeElement ?? null;
		const cachedScopeElement = previousScopeElement !== positionerElement ? previousScopeElement : null;
		const parentScopeElement = parentFloating !== positionerElement ? parentFloating : null;
		const scopeElement = this.handleCloseOptions?.getScope?.() ?? cachedScopeElement ?? parentScopeElement ?? closest(triggerElement, "[data-rootownerid]") ?? doc.body;
		this.blockOutsidePointerEvents({
			scopeElement,
			triggerElement,
			positionerElement
		});
		return true;
	}
	onPopupMouseEnter() {
		this.openChangeTimeout.clear();
		this.restoreOutsidePointerEvents();
	}
	onPopupMouseLeave(event, closeDelay) {
		const { store } = this;
		if (isTargetInsideEnabledTrigger(event.relatedTarget, store.context.triggerElements)) return;
		if (store.select("popupTree")?.descendantContains(store.select("popupNodeId"), event.relatedTarget, true)) return;
		if (this.safePolygonHandler) {
			this.safePolygonHandler(event);
			return;
		}
		this.restoreOutsidePointerEvents();
		if (isHoverOpenEvent(this.store.context.openEvent?.type) && !this.isClickLikeOpen()) this.closeWithDelay(event, closeDelay);
	}
	onPopupPointerDown(event) {
		const target = getTarget(event);
		const boundary = event.currentTarget;
		if (!isInteractiveElement(target, boundary)) {
			this.interactedInside = false;
			return;
		}
		const nestedTrigger = closest(target, "[aria-haspopup]");
		this.interactedInside = nestedTrigger !== boundary && contains(boundary, nestedTrigger);
	}
	closeWithDelay(event, delay) {
		const close = () => {
			this.store.setOpen(false, createChangeEventDetails(triggerHover, event));
			this.store.select("popupTree")?.events.emit("nodeHoverClose", event);
		};
		const closeDelay = getDelay(delay, "close", this.pointerType);
		if (closeDelay) this.openChangeTimeout.start(closeDelay, close);
		else {
			this.openChangeTimeout.clear();
			close();
		}
	}
	isOverInactiveTrigger(currentDomReference, currentTarget, target) {
		const allTriggers = this.store.context.triggerElements;
		if (allTriggers.hasElement(currentTarget)) return !currentDomReference || !contains(currentDomReference, currentTarget);
		if (!isElement(target)) return false;
		const targetElement = target;
		return allTriggers.hasMatchingElement((trigger) => contains(trigger, targetElement)) && (!currentDomReference || !contains(currentDomReference, targetElement));
	}
};
var hoverIntents = /* @__PURE__ */ new WeakMap();
/**
* Returns the popup's `HoverIntent`, creating it on first use.
*/
function getHoverIntent(store) {
	let intent = hoverIntents.get(store.context);
	if (!intent) {
		intent = new HoverIntent(store);
		hoverIntents.set(store.context, intent);
	}
	return intent;
}
// node_modules/@base-ui/react/utils/popups/interactions/useHoverPopupInteraction.mjs
/**
* Provides hover interactions that should be attached to the popup's positioner element.
*/
function useHoverPopupInteraction(store, parameters = {}) {
	const { enabled = true, closeDelay: closeDelayProp = 0 } = parameters;
	const open = store.useState("open");
	const positionerElement = store.useState("positionerElement");
	const anchorElement = store.useState("anchorElement");
	const tree = store.useState("popupTree");
	const nodeId = store.useState("popupNodeId");
	const parentNodeId = store.useState("popupParentNodeId");
	const ownerNodeId = nodeId ?? parentNodeId;
	const intent = getHoverIntent(store);
	const childClosedTimeout = useTimeout();
	useIsoLayoutEffect(() => {
		if (!open) intent.reset();
	}, [open, intent]);
	import_react.useEffect(() => () => {
		intent.cancelPendingOpen();
		intent.restoreOutsidePointerEvents();
	}, [intent]);
	useIsoLayoutEffect(() => {
		if (!enabled) return;
		if (open && isElement(anchorElement) && positionerElement && intent.blockOutsidePointerEventsForPopup(anchorElement, positionerElement, tree, ownerNodeId)) return intent.restoreOutsidePointerEvents;
	}, [
		enabled,
		open,
		anchorElement,
		positionerElement,
		intent,
		tree,
		ownerNodeId
	]);
	import_react.useEffect(() => {
		if (!enabled) return;
		function hasParentChildren() {
			return !!(ownerNodeId && tree?.descendants(ownerNodeId).length);
		}
		function onFloatingMouseEnter() {
			intent.onPopupMouseEnter();
			childClosedTimeout.clear();
			tree?.events.off("nodeHoverClose", onNodeClosed);
		}
		function onFloatingMouseLeave(event) {
			if (hasParentChildren() && tree) {
				tree.events.on("nodeHoverClose", onNodeClosed);
				return;
			}
			intent.onPopupMouseLeave(event, closeDelayProp);
		}
		function onPopupPointerDown(event) {
			intent.onPopupPointerDown(event);
		}
		function onNodeClosed(event) {
			if (!tree || !ownerNodeId || hasParentChildren()) return;
			childClosedTimeout.start(0, () => {
				tree.events.off("nodeHoverClose", onNodeClosed);
				store.setOpen(false, createChangeEventDetails(triggerHover, event));
				tree.events.emit("nodeHoverClose", event);
			});
		}
		const floating = positionerElement;
		return mergeCleanups(floating && addEventListener(floating, "mouseenter", onFloatingMouseEnter), floating && addEventListener(floating, "mouseleave", onFloatingMouseLeave), floating && addEventListener(floating, "pointerdown", onPopupPointerDown, true), () => {
			tree?.events.off("nodeHoverClose", onNodeClosed);
		});
	}, [
		enabled,
		positionerElement,
		store,
		closeDelayProp,
		intent,
		tree,
		ownerNodeId,
		childClosedTimeout
	]);
}
// node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
var ToolbarRootContext = /*#__PURE__*/ import_react.createContext(void 0);
function useToolbarRootContext(optional) {
	const context = import_react.useContext(ToolbarRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(69));
	return context;
}
// node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRootContext.mjs
var MenuSubmenuRootContext = /*#__PURE__*/ import_react.createContext(void 0);
function useMenuSubmenuRootContext() {
	return import_react.useContext(MenuSubmenuRootContext);
}
// node_modules/@base-ui/react/internals/resolvePopupLabel.mjs
function resolvePopupLabel(props, activeTriggerElement, activeTriggerId) {
	const render = unwrapLazyRenderProp(props.render);
	const renderedElementProps = /*#__PURE__*/ import_react.isValidElement(render) ? render.props : void 0;
	const ariaLabel = props["aria-label"] ?? renderedElementProps?.["aria-label"];
	let ariaLabelledBy = props["aria-labelledby"] ?? renderedElementProps?.["aria-labelledby"];
	if (ariaLabelledBy == null && !ariaLabel) ariaLabelledBy = activeTriggerElement ? activeTriggerElement.id || void 0 : activeTriggerId || void 0;
	return ariaLabelledBy;
}
// node_modules/@base-ui/react/menu/popup/MenuPopup.mjs
/**
* @internal
*/
var MenuPopupPlain = /*#__PURE__*/ import_react.forwardRef(function MenuPopupPlain(componentProps, forwardedRef) {
	const { render, className, style, finalFocus, id: idProp, initialFocus: initialFocusProp, ...elementProps } = componentProps;
	const { store, generatedPopupId, setRenderedPopupId, virtualFocus, orientation } = useMenuRootContext();
	const inheritedSubmenuRootContext = useMenuSubmenuRootContext();
	const { side, align } = useMenuPositionerContext();
	const insideToolbar = useToolbarRootContext(true) != null;
	const open = store.useState("open");
	const transitionStatus = store.useState("transitionStatus");
	const popupProps = store.useState("popupProps");
	const mounted = store.useState("mounted");
	const instantType = store.useState("instantType");
	const activeTriggerElement = store.useState("activeTriggerElement");
	const parent = store.useState("parent");
	const lastOpenChangeReason = store.useState("lastOpenChangeReason");
	const rootId = store.useState("rootId");
	const floatingTreeRoot = store.useState("popupTree");
	const closeDelay = store.useState("closeDelay");
	const hoverEnabled = store.useState("hoverEnabled");
	const disabled = store.useState("disabled");
	const openMethod = store.useState("openMethod");
	const activeTriggerId = store.useState("activeTriggerId");
	const listElement = store.useState("listElement");
	const [id, registerIdRef] = useRenderedId(componentProps, generatedPopupId, setRenderedPopupId);
	const ariaLabelledBy = resolvePopupLabel(componentProps, activeTriggerElement, activeTriggerId);
	const submenuRootContext = parent.type === "menu" ? inheritedSubmenuRootContext : void 0;
	const isContextMenu = parent.type === "context-menu";
	let initialFocus = initialFocusProp ?? parent.type !== "menu";
	if (initialFocusProp === void 0 && listElement && parent.type !== "menu") initialFocus = () => {
		if (store.state.activeIndex !== null) return false;
		return listElement;
	};
	useOpenChangeComplete({
		open,
		ref: store.context.popupRef,
		onComplete() {
			if (open) store.context.onOpenChangeComplete?.(true);
		}
	});
	import_react.useEffect(() => {
		function handleClose(event) {
			store.setOpen(false, createChangeEventDetails(event.reason, event.domEvent));
		}
		const menuEvents = getMenuTreeEvents(floatingTreeRoot);
		menuEvents.on("treeClose", handleClose);
		return () => {
			menuEvents.off("treeClose", handleClose);
		};
	}, [floatingTreeRoot, store]);
	useHoverPopupInteraction(store, {
		enabled: hoverEnabled && !disabled && !isContextMenu && parent.type !== "menubar",
		closeDelay
	});
	const setPopupElement = store.useStateSetter("popupElement");
	const { parentVirtualFocusRef, handleFocus } = (import_react.useContext(MenuFilterImplContext)?.useParentHandoff ?? useNoParentHandoff)(store, parent, open, virtualFocus);
	const element = useRenderElement("div", componentProps, {
		state: {
			transitionStatus,
			side,
			align,
			open,
			nested: parent.type === "menu",
			instant: instantType
		},
		ref: [
			forwardedRef,
			store.context.popupRef,
			setPopupElement,
			registerIdRef
		],
		stateAttributesMapping: popupTransitionStateMapping,
		props: [
			popupProps,
			{
				id,
				...listElement ? { role: "presentation" } : {
					role: "menu",
					"aria-orientation": orientation === "horizontal" ? "horizontal" : void 0,
					"aria-labelledby": ariaLabelledBy
				},
				onKeyDown(event) {
					submenuRootContext?.onPopupKeyDown?.(event);
					if (insideToolbar && COMPOSITE_KEYS.has(event.key)) event.stopPropagation();
				},
				onFocus: handleFocus
			},
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps,
			{ "data-rootownerid": rootId }
		]
	});
	const returnFocus = parent.type === void 0 || isContextMenu || activeTriggerElement != null || parent.type === "menubar" && lastOpenChangeReason !== "outside-press";
	const dynamicReturnFocus = submenuRootContext?.getReturnElement ?? parentVirtualFocusRef;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FloatingFocusManager, {
		store,
		openInteractionType: openMethod,
		modal: isContextMenu,
		disabled: !mounted,
		returnFocus: finalFocus ?? dynamicReturnFocus ?? returnFocus,
		explicitReturnFocus: finalFocus === void 0 && dynamicReturnFocus ? false : void 0,
		initialFocus,
		restoreFocus: true,
		getInsideElements: parent.type === void 0 ? () => [store.context.beforeTriggerFocusGuardRef.current] : void 0,
		previousFocusableElement: activeTriggerElement,
		nextFocusableElement: parent.type === void 0 ? store.context.triggerFocusTargetRef : void 0,
		beforeContentFocusGuardRef: store.context.beforeContentFocusGuardRef,
		children: element
	});
});
var NO_PARENT_HANDOFF = {
	parentVirtualFocusRef: void 0,
	handleFocus: void 0
};
function useNoParentHandoff() {
	return NO_PARENT_HANDOFF;
}
/**
* A container for the menu items.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
var MenuPopup = /*#__PURE__*/ import_react.forwardRef(function MenuPopup(props, forwardedRef) {
	const Popup = useMenuFilterImpl()?.Popup ?? MenuPopupPlain;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Popup, {
		...props,
		ref: forwardedRef
	});
});
// node_modules/@base-ui/react/menu/portal/MenuPortalContext.mjs
var MenuPortalContext = /*#__PURE__*/ import_react.createContext(void 0);
function useMenuPortalContext() {
	const value = import_react.useContext(MenuPortalContext);
	if (value === void 0) throw new Error(formatErrorMessage(32));
	return value;
}
// node_modules/@base-ui/react/menu/portal/MenuPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
var MenuPortal = /*#__PURE__*/ import_react.forwardRef(function MenuPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	const { store, parent } = useMenuRootContext();
	if (!(store.useState("mounted") || keepMounted)) return null;
	const portalOwnerRole = parent.type === "menu" || parent.type === "menubar" ? "group" : void 0;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(MenuPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FloatingPortal, {
			ref: forwardedRef,
			...portalProps,
			portalOwnerRole
		})
	});
});
// node_modules/@base-ui/react/internals/useTriggerSwitchTransition.mjs
/**
* Popover and Menu declare different `instantType` unions, so only the members
* this hook touches are typed.
*/
/**
* Lets the positioner animate while a popup moves between detached triggers.
*
* The positioner is normally marked instant, so a hand-off from one trigger to
* another would teleport. Clearing `instantType` for the duration of the move
* lets it transition, and `trigger-change` is restored once the move finishes.
*
* The restoration is deferred until the move's animations finish, so it can
* outlive the move that scheduled it. The trigger element is retained through
* the exit transition, so a close alone does not change `domReference` and
* nothing would otherwise re-run this effect to abort it — a popup that closes
* and reopens on the same trigger mid-exit would inherit the stale callback and
* lose its own transition. Closing therefore cancels the pending restoration
* explicitly.
*
* Applying `trigger-change` to a closed popup is prevented separately, by the
* stores' `instantType` selector, since a controlled `open={false}` commit
* reaches the popup without passing through `setOpen`.
*/
function useTriggerSwitchTransition(parameters) {
	const { store, domReference, positionerElement, open } = parameters;
	const previousTriggerRef = import_react.useRef(null);
	const pendingSwitchRef = import_react.useRef(null);
	const runOnceAnimationsFinish = useAnimationsFinished(positionerElement);
	useIsoLayoutEffect(() => {
		if (open) return;
		pendingSwitchRef.current?.abort();
		pendingSwitchRef.current = null;
		if (store.state.instantType === "trigger-change") store.set("instantType", void 0);
	}, [open, store]);
	useIsoLayoutEffect(() => {
		const currentTrigger = domReference;
		const previousTrigger = previousTriggerRef.current;
		if (currentTrigger) previousTriggerRef.current = currentTrigger;
		if (!previousTrigger || !currentTrigger || currentTrigger === previousTrigger) return;
		if (!store.select("open")) return;
		store.set("instantType", void 0);
		const abortController = new AbortController();
		pendingSwitchRef.current = abortController;
		runOnceAnimationsFinish(() => {
			if (store.select("open")) store.set("instantType", "trigger-change");
		}, abortController.signal);
		return () => {
			abortController.abort();
		};
	}, [
		domReference,
		runOnceAnimationsFinish,
		store
	]);
}
// node_modules/@base-ui/react/menu/positioner/MenuPositioner.mjs
/**
* Positions the menu popup against the trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
var MenuPositioner = /*#__PURE__*/ import_react.forwardRef(function MenuPositioner(componentProps, forwardedRef) {
	const { store, virtualFocus, syncHighlightedItem } = useMenuRootContext();
	const keepMounted = useMenuPortalContext();
	const contextMenuContext = useContextMenuRootContext(true);
	const parent = store.useState("parent");
	const menuEvents = getMenuTreeEvents(store.useState("popupTree"));
	const modal = store.useState("modal");
	const openMethod = store.useState("openMethod");
	const triggerElement = store.useState("activeTriggerElement");
	const positionerElement = store.useState("positionerElement");
	const lastOpenChangeReason = store.useState("lastOpenChangeReason");
	const floatingNodeId = store.useState("popupNodeId");
	const floatingParentNodeId = store.useState("popupParentNodeId");
	const domReference = store.useState("anchorElement");
	let { anchor, side, sideOffset, align, alignOffset } = componentProps;
	if (parent.type !== void 0) align ??= "start";
	if (parent.type === "context-menu") {
		anchor ??= parent.context?.anchor;
		if (!side && align !== "center") {
			alignOffset ??= 2;
			sideOffset ??= -5;
		}
	} else if (parent.type === "menu") side ??= "inline-end";
	else if (parent.type === "menubar") side ??= parent.context.orientation === "vertical" ? "inline-end" : "bottom";
	const defaultCollisionAvoidance = parent.type === "menu" ? POPUP_COLLISION_AVOIDANCE : DROPDOWN_COLLISION_AVOIDANCE;
	const collisionAvoidance = componentProps.collisionAvoidance ?? defaultCollisionAvoidance;
	const contextMenu = parent.type === "context-menu";
	const { element, positioning: positioner, open, mounted } = usePopupPositioner(store, componentProps, {
		forwardedRef,
		keepMounted,
		positioning: {
			anchor,
			collisionAvoidance,
			positionMethod: contextMenuContext ? "fixed" : componentProps.positionMethod,
			side,
			sideOffset,
			align,
			alignOffset,
			arrowPadding: contextMenu ? 0 : componentProps.arrowPadding,
			shift: contextMenu ? {
				crossAxis: !("side" in collisionAvoidance && collisionAvoidance.side === "flip"),
				rootBoundary: "layoutViewport"
			} : void 0,
			lazyFlip: virtualFocus ? "placement" : false
		},
		state: { nested: parent.type === "menu" }
	});
	import_react.useEffect(() => {
		function onMenuOpenChange(details) {
			if (details.open) {
				if (details.parentNodeId === floatingNodeId) store.set("hoverEnabled", false);
				if (details.nodeId !== floatingNodeId && details.parentNodeId === store.select("popupParentNodeId") && (store.state.open || store.state.openProp)) store.setOpen(false, createChangeEventDetails(siblingOpen));
			}
		}
		menuEvents.on("nodeOpenChange", onMenuOpenChange);
		return () => {
			menuEvents.off("nodeOpenChange", onMenuOpenChange);
		};
	}, [
		store,
		menuEvents,
		floatingNodeId
	]);
	import_react.useEffect(() => {
		if (store.select("popupParentNodeId") == null) return;
		function onParentClose(details) {
			if (details.open || details.nodeId !== store.select("popupParentNodeId")) return;
			const reason = details.reason ?? "sibling-open";
			store.setOpen(false, createChangeEventDetails(reason));
		}
		menuEvents.on("nodeOpenChange", onParentClose);
		return () => {
			menuEvents.off("nodeOpenChange", onParentClose);
		};
	}, [menuEvents, store]);
	const closeTimeout = useTimeout();
	import_react.useEffect(() => {
		if (!open) closeTimeout.clear();
	}, [open, closeTimeout]);
	import_react.useEffect(() => {
		function onItemHover(event) {
			if (!open || event.nodeId !== store.select("popupParentNodeId")) return;
			if (event.target && triggerElement && triggerElement !== event.target) {
				const delay = store.select("closeDelay");
				if (delay > 0) {
					if (!closeTimeout.isStarted()) closeTimeout.start(delay, () => {
						store.setOpen(false, createChangeEventDetails(siblingOpen));
					});
				} else store.setOpen(false, createChangeEventDetails(siblingOpen));
			} else closeTimeout.clear();
		}
		menuEvents.on("nodeItemHover", onItemHover);
		return () => {
			menuEvents.off("nodeItemHover", onItemHover);
		};
	}, [
		menuEvents,
		open,
		triggerElement,
		store,
		closeTimeout
	]);
	import_react.useEffect(() => {
		const eventDetails = {
			open,
			nodeId: floatingNodeId,
			parentNodeId: floatingParentNodeId,
			reason: store.select("lastOpenChangeReason")
		};
		menuEvents.emit("nodeOpenChange", eventDetails);
	}, [
		menuEvents,
		open,
		store,
		floatingNodeId,
		floatingParentNodeId
	]);
	useTriggerSwitchTransition({
		store,
		domReference,
		positionerElement,
		open
	});
	const isModal = parent.type === "menubar" && parent.context.modal || modal && lastOpenChangeReason !== "trigger-hover";
	useAnchoredPopupScrollLock(open && isModal, openMethod === "touch", positionerElement, triggerElement);
	let backdropCutout = null;
	if (parent.type === "menubar") backdropCutout = parent.context.contentElement;
	else if (parent.type === void 0) backdropCutout = triggerElement;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(MenuPositionerContext.Provider, {
		value: positioner,
		children: [mounted && isModal && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(InternalBackdrop, {
			ref: parent.type === "context-menu" ? parent.context.internalBackdropRef : null,
			inert: inertValue(!open),
			cutout: backdropCutout
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopupTreeNode, {
			id: floatingNodeId,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CompositeList, {
				elementsRef: store.context.itemDomElements,
				labelsRef: store.context.itemLabels,
				onMapChange: syncHighlightedItem,
				children: element
			})
		})]
	});
});
// node_modules/@base-ui/react/menubar/MenubarContext.mjs
var MenubarContext = /*#__PURE__*/ import_react.createContext(null);
// node_modules/@base-ui/react/utils/isKeyboardOpen.mjs
/**
* Whether a popup opens from the keyboard, which lands focus in the popup. Arrow keys report
* `list-navigation`; Enter and Space dispatch a click carrying no pointer detail.
*/
function isKeyboardOpen(reason, event) {
	return reason === "list-navigation" || isKeyboardClick(reason, event);
}
// node_modules/@base-ui/react/menu/store/MenuStore.mjs
/**
* The open state a `Menu.Root` last committed.
*/
var selectors$1 = {
	...popupStoreSelectors,
	disabled: (state) => state.parent.type === "menubar" ? state.parent.context.disabled || state.disabled : state.disabled,
	modal: (state) => (state.parent.type === void 0 || state.parent.type === "context-menu") && (state.modal ?? true),
	openMethod: (state) => state.openMethod,
	keyboardOpen: (state) => state.keyboardOpen,
	allowMouseEnter: (state) => state.allowMouseEnter,
	highlightItemOnHover: (state) => state.highlightItemOnHover,
	parent: (state) => state.parent,
	rootId: (state) => {
		if (state.parent.type === "menu") return state.parent.store.select("rootId");
		return state.parent.type !== void 0 ? state.parent.context.rootId : state.rootId;
	},
	activeIndex: (state) => state.activeIndex,
	listElement: (state) => state.listElement,
	/** The trigger's `aria-controls`: the list when one holds the `menu` role, else the popup. */
	triggerControlsId: (state, triggerId) => {
		const popupId = popupStoreSelectors.triggerPopupId(state, triggerId);
		return popupId ? state.listElement?.id || popupId : void 0;
	},
	filterTriggerProps: (state) => state.filterTriggerProps,
	inputProps: (state) => state.inputProps,
	webkitAriaSelected: (state, highlighted) => webkit && state.inputFocused && highlighted ? true : void 0,
	highlightedItemId: (state) => state.highlightedItem?.id || void 0,
	isActive: (state, itemIndex) => state.activeIndex === itemIndex,
	highlightedWhileOpen: (state, highlighted) => highlighted && popupStoreSelectors.open(state),
	hoverEnabled: (state) => state.hoverEnabled,
	instantType: (state) => state.instantType === "trigger-change" && !popupStoreSelectors.open(state) ? void 0 : state.instantType,
	lastOpenChangeReason: (state) => state.openChangeReason,
	popupTree: (state) => {
		if (state.parent.type === "menu") return state.parent.store.select("popupTree");
		return state.activeTriggerElement && state.triggerTree || state.ownTree;
	},
	popupParentNodeId: (state) => state.activeTriggerElement && state.triggerParentNodeId !== void 0 ? state.triggerParentNodeId : state.popupParentNodeId,
	itemProps: (state) => state.itemProps,
	closeDelay: (state) => state.closeDelay,
	adaptiveOrigin: (state) => state.adaptiveOrigin,
	keyboardEventRelay: (state) => {
		if (state.keyboardEventRelay) return state.keyboardEventRelay;
		if (state.parent.type === "menu") return state.parent.store.select("keyboardEventRelay");
	}
};
/**
* The store view that detached handle-backed triggers read from. Both the real `MenuStore` and the
* inert fallback store satisfy it, so a trigger can read from whichever store the handle currently
* exposes. Narrowed to the members a trigger actually uses — the trigger-data members plus `setOpen`
* (called by the focus guards) — so the exposed surface can't bypass the open-change pipeline; on
* the detached fallback store every one of these mutations is a no-op.
*/
var MenuStore = class extends BasePopupStore {
	constructor(initialState, defaultPopupId) {
		const state = createInitialState$1(defaultPopupId, initialState);
		super(state, createInitialContext$1(), selectors$1);
		this.observe("parent", (parent) => {
			if (parent.type === "menu") this.context.allowMouseUpTriggerRef = parent.store.context.allowMouseUpTriggerRef;
			else if (parent.type !== void 0) this.context.allowMouseUpTriggerRef = parent.context.allowMouseUpTriggerRef;
		});
	}
	/**
	* Registers the menu's node in the popup tree its location names, and moves the same node
	* whenever the location changes, so its snapshot follows it.
	* @returns A function that removes the node and stops following the location.
	*/
	registerTreeNode(id) {
		const node = {
			id,
			parentId: null
		};
		let tree = null;
		const sync = () => {
			node.parentId = this.select("popupParentNodeId");
			const nextTree = this.select("popupTree");
			if (nextTree !== tree) {
				tree?.removeNode(node);
				nextTree.addNode(node);
				tree = nextTree;
			}
		};
		sync();
		const unsubscribe = this.subscribe(sync);
		return () => {
			unsubscribe();
			tree?.removeNode(node);
		};
	}
	/**
	* Propagates changes of the parent menu's shared tree state to this store's subscribers.
	* The owning `Menu.Root` calls it from an effect so the parent store subscription is released
	* when the submenu unmounts.
	* @returns A function that removes the parent store subscription.
	*/
	subscribeToParentMenu() {
		const parent = this.state.parent;
		if (parent.type !== "menu") return;
		let rootId = parent.store.select("rootId");
		let floatingTreeRoot = parent.store.select("popupTree");
		let keyboardEventRelay = parent.store.select("keyboardEventRelay");
		return parent.store.subscribe(() => {
			const nextRootId = parent.store.select("rootId");
			const nextFloatingTreeRoot = parent.store.select("popupTree");
			const nextKeyboardEventRelay = parent.store.select("keyboardEventRelay");
			if (rootId === nextRootId && floatingTreeRoot === nextFloatingTreeRoot && keyboardEventRelay === nextKeyboardEventRelay) return;
			rootId = nextRootId;
			floatingTreeRoot = nextFloatingTreeRoot;
			keyboardEventRelay = nextKeyboardEventRelay;
			this.notifyAll();
		});
	}
	isOpenChangeIgnored(nextOpen, eventDetails) {
		const getCommittedOpenState = this.context.getCommittedOpenState;
		if (!getCommittedOpenState) return true;
		const nativeEvent = eventDetails.event;
		if (!nextOpen && eventDetails.reason !== "item-press" && nativeEvent?.type === "click" && nativeEvent.pointerType === "touch" && !this.context.allowTouchToClose) return true;
		const committed = getCommittedOpenState();
		return committed.open === nextOpen && eventDetails.trigger === committed.activeTriggerElement && committed.openChangeReason === eventDetails.reason;
	}
	getCloseTrigger() {
		return this.context.getCommittedOpenState().activeTriggerElement;
	}
	isCommittedSynchronously() {
		return false;
	}
	prepareOpenChange(nextOpen, eventDetails) {
		const reason = eventDetails.reason;
		const nativeEvent = eventDetails.event;
		if (nextOpen && reason === "trigger-focus") {
			this.context.allowTouchToClose = false;
			this.context.allowTouchToCloseTimeout.start(300, () => {
				this.context.allowTouchToClose = true;
			});
		} else {
			this.context.allowTouchToClose = true;
			this.context.allowTouchToCloseTimeout.clear();
		}
		this.context.lastOpenChangeEvent = eventDetails.event;
		let instantType;
		if (this.state.parent.type === "menubar" && (reason === "trigger-focus" || reason === "focus-out" || reason === "trigger-hover" || reason === "list-navigation" || reason === "sibling-open")) instantType = "group";
		else instantType = getPressPopupInstantType(nextOpen, reason, nativeEvent);
		return {
			keyboardOpen: nextOpen && isKeyboardOpen(reason, nativeEvent),
			instantType
		};
	}
	prepareOpenPropChange() {
		return { instantType: void 0 };
	}
	prepareUnmount() {
		return { allowMouseEnter: false };
	}
	setActiveIndex(activeIndex, reason, event) {
		if (this.state.activeIndex !== activeIndex) {
			const isWriteBack = (activeIndex === null ? void 0 : this.context.itemDomElements.current[activeIndex]) === this.context.reportedItem;
			this.context.highlightReason = isWriteBack ? "none" : reason;
			this.context.highlightEvent = isWriteBack ? void 0 : event;
		}
		this.set("activeIndex", activeIndex);
	}
	highlightItem(element, reason, event) {
		const index = this.context.itemDomElements.current.indexOf(element);
		if (index > -1) this.setActiveIndex(index, reason, event);
	}
};
function createInitialContext$1() {
	return {
		...createPopupStoreContext(),
		positionerRef: /*#__PURE__*/ import_react.createRef(),
		typingRef: { current: false },
		itemDomElements: { current: [] },
		itemLabels: { current: [] },
		highlightReason: "none",
		highlightEvent: void 0,
		reportedItem: void 0,
		allowMouseUpTriggerRef: { current: false },
		virtualFocusRef: void 0,
		triggerFocusTargetRef: /*#__PURE__*/ import_react.createRef(),
		beforeTriggerFocusGuardRef: /*#__PURE__*/ import_react.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ import_react.createRef(),
		lastOpenChangeEvent: void 0,
		allowTouchToClose: true,
		allowTouchToCloseTimeout: new Timeout(),
		getCommittedOpenState: void 0
	};
}
function createInitialState$1(defaultPopupId, initialState) {
	return {
		...createInitialPopupStoreState(defaultPopupId),
		disabled: false,
		modal: true,
		openMethod: null,
		keyboardOpen: false,
		allowMouseEnter: false,
		highlightItemOnHover: true,
		parent: { type: void 0 },
		rootId: void 0,
		activeIndex: null,
		listElement: null,
		filterTriggerProps: EMPTY_OBJECT,
		inputProps: EMPTY_OBJECT,
		inputFocused: false,
		highlightedItem: void 0,
		hoverEnabled: true,
		instantType: void 0,
		openChangeReason: null,
		ownTree: new PopupTreeRegistry(),
		triggerTree: void 0,
		triggerParentNodeId: void 0,
		itemProps: EMPTY_OBJECT,
		keyboardEventRelay: void 0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...initialState
	};
}
// node_modules/@base-ui/react/menu/filter-provider/MenuFilterProviderContext.mjs
/**
* What `Menu.FilterProvider` hands to the root directly inside it: the filterable root
* implementations (the provider is their only importer) and the filter props.
*/
/**
* Non-null only directly below a provider. The root that consumes it resets it, so a plain
* `Menu.SubmenuRoot` inside a filterable menu stays plain.
*/
var MenuFilterProviderContext = /*#__PURE__*/ import_react.createContext(null);
// node_modules/@base-ui/react/menu/root/MenuRoot.mjs
/**
* @internal
*/
var MenuRootInternal = fastComponent(function MenuRootInternal(props) {
	const { children, open: openProp, onItemHighlighted: onItemHighlightedProp, defaultOpen = false, disabled: disabledProp = false, modal: modalProp, loopFocus = true, orientation = "vertical", closeParentOnEsc = false, handle, highlightItemOnHover = true, isSubmenu = false, virtualFocus = false, virtualFocusRef, allowEscape = true, resetOnPointerLeave = true } = props;
	const contextMenuContext = useContextMenuRootContext(true);
	const parentMenuRootContext = useMenuRootContext(true);
	const menubarContext = import_react.useContext(MenubarContext);
	const enclosingMenuStore = parentMenuRootContext?.store;
	const parentVirtualFocus = parentMenuRootContext?.virtualFocus ?? false;
	const parentFromContext = import_react.useMemo(() => {
		if (isSubmenu && enclosingMenuStore) return {
			type: "menu",
			store: enclosingMenuStore
		};
		if (menubarContext) return menubarContext.parent;
		if (contextMenuContext && !enclosingMenuStore) return {
			type: "context-menu",
			context: contextMenuContext
		};
		return { type: void 0 };
	}, [
		contextMenuContext,
		enclosingMenuStore,
		menubarContext,
		isSubmenu
	]);
	const rootId = useBaseUiId();
	const generatedPopupId = useBaseUiId();
	const [renderedPopupId, setRenderedPopupId] = import_react.useState(void 0);
	const defaultPopupId = (renderedPopupId ?? generatedPopupId) || void 0;
	const parentMenuStore = parentFromContext.type === "menu" ? parentFromContext.store : void 0;
	const animateInitialOpen = (openProp ?? defaultOpen) && parentMenuStore?.state.transitionStatus === "starting";
	const seededInstantType = useRefWithInit(() => animateInitialOpen ? parentMenuStore?.state.instantType : void 0).current;
	const { store, open, payload, transitionStatus } = usePopupRootWithPopupId(props, (initialState, initialPopupId) => {
		const menuStore = new MenuStore({
			...initialState,
			parent: parentFromContext,
			disabled: disabledProp,
			highlightItemOnHover,
			modal: parentFromContext.type === void 0 ? modalProp : void 0,
			rootId,
			instantType: seededInstantType
		}, initialPopupId);
		menuStore.context.virtualFocusRef = virtualFocusRef;
		return menuStore;
	}, defaultPopupId, {
		animateInitialOpen,
		ownsTreeNode: true
	});
	const floatingTreeRoot = store.useState("popupTree");
	const activeTriggerElement = store.useState("activeTriggerElement");
	const positionerElement = store.useState("positionerElement");
	const hoverEnabled = store.useState("hoverEnabled");
	const disabled = store.useState("disabled");
	const parent = store.useState("parent");
	const activeIndex = store.useState("activeIndex");
	const keyboardOpen = store.useState("keyboardOpen");
	const allowOutsidePressDismissalRef = import_react.useRef(parent.type !== "context-menu");
	const allowOutsidePressDismissalTimeout = useTimeout();
	const { openMethod, triggerProps: interactionTypeProps } = useOpenInteractionType(open);
	store.useSyncedValues({
		disabled: disabledProp,
		highlightItemOnHover,
		modal: parent.type === void 0 ? modalProp : void 0,
		openMethod,
		rootId
	});
	const popupNodeId = store.useState("popupNodeId");
	useIsoLayoutEffect(() => {
		if (!popupNodeId) return;
		return store.registerTreeNode(popupNodeId);
	}, [store, popupNodeId]);
	const runOnceAnimationsFinish = useAnimationsFinished(store.context.popupRef);
	import_react.useEffect(() => {
		if (seededInstantType === void 0) return;
		const clearSeededInstantType = () => {
			if (store.state.instantType === seededInstantType) store.set("instantType", void 0);
		};
		if (!open) {
			clearSeededInstantType();
			return;
		}
		if (transitionStatus !== void 0) return;
		if (store.context.popupRef.current == null) {
			clearSeededInstantType();
			return;
		}
		const abortController = new AbortController();
		runOnceAnimationsFinish(clearSeededInstantType, abortController.signal);
		return () => {
			abortController.abort();
		};
	}, [
		seededInstantType,
		open,
		transitionStatus,
		runOnceAnimationsFinish,
		store
	]);
	useIsoLayoutEffect(() => {
		if (contextMenuContext && !parentMenuRootContext) store.set("parent", {
			type: "context-menu",
			context: contextMenuContext
		});
	}, [
		contextMenuContext,
		parentMenuRootContext,
		store
	]);
	import_react.useEffect(() => {
		if (!open) store.context.lastOpenChangeEvent = void 0;
		if (parent.type !== "context-menu") return;
		if (!open) {
			allowOutsidePressDismissalTimeout.clear();
			allowOutsidePressDismissalRef.current = false;
			return;
		}
		allowOutsidePressDismissalTimeout.start(500, () => {
			allowOutsidePressDismissalRef.current = true;
		});
	}, [
		allowOutsidePressDismissalTimeout,
		open,
		parent.type,
		store
	]);
	import_react.useEffect(() => store.context.allowTouchToCloseTimeout.disposeEffect(), [store]);
	useIsoLayoutEffect(() => {
		if (!open && !hoverEnabled) store.set("hoverEnabled", true);
	}, [
		open,
		hoverEnabled,
		store
	]);
	useIsoLayoutEffect(() => store.subscribeToParentMenu(), [store]);
	const lastOpenChangeReason = store.useState("lastOpenChangeReason");
	const getCommittedOpenState = useStableCallback(() => ({
		open,
		activeTriggerElement,
		openChangeReason: lastOpenChangeReason
	}));
	useIsoLayoutEffect(() => {
		store.context.getCommittedOpenState = getCommittedOpenState;
		return () => {
			store.context.getCommittedOpenState = void 0;
		};
	}, [store, getCommittedOpenState]);
	const ctx = parent.type === "context-menu" ? parent.context : void 0;
	import_react.useImperativeHandle(ctx?.positionerRef, () => positionerElement, [positionerElement]);
	import_react.useImperativeHandle(ctx?.actionsRef, () => ({ setOpen: store.setOpen }), [store]);
	const dismiss = useDismiss(store, {
		enabled: !disabled,
		bubbles: { escapeKey: closeParentOnEsc && parent.type === "menu" },
		outsidePress() {
			if (parent.type !== "context-menu" || store.context.lastOpenChangeEvent?.type === "contextmenu") return true;
			return allowOutsidePressDismissalRef.current;
		}
	});
	const direction = useDirection();
	const hasParentList = parent.type === "menubar" || !virtualFocus && parent.type === "menu";
	const listNavigation = useListNavigation(store, {
		enabled: !disabled,
		listRef: store.context.itemDomElements,
		activeIndex,
		virtual: virtualFocus,
		nested: hasParentList,
		parentOrientation: parent.type === "menubar" ? parent.context.orientation : void 0,
		loopFocus,
		focusItemOnOpen: virtualFocus ? keyboardOpen : void 0,
		allowEscape: virtualFocus && loopFocus && allowEscape,
		orientation,
		triggerOrientation: virtualFocus ? "vertical" : orientation,
		rtl: direction === "rtl",
		disabledIndices: EMPTY_ARRAY,
		onNavigate(nextActiveIndex, event) {
			store.setActiveIndex(nextActiveIndex, getHighlightReason(event), event?.nativeEvent);
		},
		openOnArrowKeyDown: parent.type !== "context-menu" && !(virtualFocus && isSubmenu),
		closeOnTab: parent.type === "context-menu",
		nestedReturnFocusRef: parentMenuStore?.context.virtualFocusRef,
		focusItemOnHover: highlightItemOnHover,
		resetOnPointerLeave
	});
	const onTyping = import_react.useCallback((nextTyping) => {
		store.context.typingRef.current = nextTyping;
	}, [store]);
	const typeahead = usePopupTypeahead(store, {
		enabled: !disabled && !virtualFocus,
		listRef: store.context.itemLabels,
		elementsRef: store.context.itemDomElements,
		activeIndex,
		resetMs: 500,
		onMatch: (index, event) => {
			if (open && index !== activeIndex) store.setActiveIndex(index, keyboard, event.nativeEvent);
		},
		onTyping
	});
	const onItemHighlighted = useStableCallback(onItemHighlightedProp);
	const lastHighlightIndexRef = import_react.useRef(-1);
	const syncHighlightedItem = useStableCallback(() => {
		const index = store.state.activeIndex;
		const item = index === null ? void 0 : store.context.itemDomElements.current[index] ?? void 0;
		if (item?.isConnected === false) return;
		const itemIndex = item === void 0 ? -1 : index;
		if (lastHighlightIndexRef.current === itemIndex && store.context.reportedItem === item) return;
		lastHighlightIndexRef.current = itemIndex;
		store.context.reportedItem = item;
		if (virtualFocus) store.set("highlightedItem", item);
		const { highlightReason, highlightEvent } = store.context;
		store.context.highlightReason = none;
		store.context.highlightEvent = void 0;
		if (!onItemHighlightedProp) return;
		onItemHighlighted(item, createGenericEventDetails(highlightReason, highlightEvent, { label: item === void 0 ? void 0 : store.context.itemLabels.current[itemIndex] ?? void 0 }));
	});
	useIsoLayoutEffect(() => {
		syncHighlightedItem();
	}, [activeIndex, syncHighlightedItem]);
	const openTriggerProps = import_react.useMemo(() => {
		if (!virtualFocus) return listNavigation.reference;
		if (!listNavigation.trigger) return EMPTY_OBJECT;
		const { onFocus, ...rest } = listNavigation.trigger;
		return rest;
	}, [
		virtualFocus,
		listNavigation.reference,
		listNavigation.trigger
	]);
	store.useSyncedValue("inputProps", virtualFocus ? listNavigation.reference ?? EMPTY_OBJECT : EMPTY_OBJECT);
	const activeTriggerProps = import_react.useMemo(() => {
		const mergedProps = mergeProps(typeahead.reference, openTriggerProps, dismiss.reference, { onMouseMove() {
			store.set("allowMouseEnter", true);
		} }, interactionTypeProps);
		mergedProps["aria-haspopup"] = "menu";
		mergedProps["aria-expanded"] = open;
		return mergedProps;
	}, [
		store,
		typeahead.reference,
		openTriggerProps,
		dismiss.reference,
		interactionTypeProps,
		open
	]);
	const inactiveTriggerProps = import_react.useMemo(() => {
		const mergedProps = mergeProps(listNavigation.trigger, dismiss.trigger, interactionTypeProps);
		mergedProps["aria-haspopup"] = "menu";
		mergedProps["aria-expanded"] = false;
		return mergedProps;
	}, [
		listNavigation.trigger,
		dismiss.trigger,
		interactionTypeProps
	]);
	useRefWithInit(() => {
		store.update({ inactiveTriggerProps });
		return null;
	});
	usePopupInteractionProps(store, {
		activeTriggerProps,
		inactiveTriggerProps,
		popupProps: import_react.useMemo(() => mergeProps(FOCUSABLE_POPUP_PROPS, {
			onMouseMove() {
				store.set("allowMouseEnter", true);
				if (parent.type === "menu") store.set("hoverEnabled", false);
			},
			onClick() {
				if (store.select("hoverEnabled")) store.set("hoverEnabled", false);
			},
			onKeyDown(event) {
				const relay = store.select("keyboardEventRelay");
				if (relay && !event.isPropagationStopped()) relay(event);
			}
		}, typeahead.floating, listNavigation.floating, dismiss.floating), [
			parent.type,
			store,
			typeahead.floating,
			listNavigation.floating,
			dismiss.floating
		]),
		itemProps: listNavigation.item ?? EMPTY_OBJECT
	});
	const context = import_react.useMemo(() => ({
		store,
		parent: parentFromContext,
		orientation,
		loopFocus,
		allowEscape,
		generatedPopupId,
		setRenderedPopupId,
		virtualFocus,
		parentVirtualFocus,
		syncHighlightedItem
	}), [
		store,
		parentFromContext,
		orientation,
		loopFocus,
		allowEscape,
		generatedPopupId,
		virtualFocus,
		parentVirtualFocus,
		syncHighlightedItem
	]);
	let content = /*#__PURE__*/ (0, import_jsx_runtime.jsx)(MenuRootContext.Provider, {
		value: context,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(MenuDisabledContext.Provider, {
			value: disabledProp,
			children: renderPopupRootChildren({
				store,
				handle,
				children,
				payload
			})
		})
	});
	if (parent.type === void 0 || parent.type === "context-menu") content = /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopupTreeContext.Provider, {
		value: floatingTreeRoot,
		children: content
	});
	return content;
});
function MenuRoot(props) {
	const filterProvider = import_react.useContext(MenuFilterProviderContext);
	if (filterProvider === null) return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(MenuRootInternal, { ...props });
	const FilterRoot = filterProvider.Root;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(MenuFilterProviderContext.Provider, {
		value: null,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FilterRoot, {
			...filterProvider.options,
			...props
		})
	});
}
// node_modules/@base-ui/react/utils/popups/interactions/safePolygon.mjs
var CURSOR_SPEED_THRESHOLD = .1;
var CURSOR_SPEED_THRESHOLD_SQUARED = CURSOR_SPEED_THRESHOLD * CURSOR_SPEED_THRESHOLD;
var POLYGON_BUFFER = .5;
function hasIntersectingEdge(pointX, pointY, xi, yi, xj, yj) {
	return yi >= pointY !== yj >= pointY && pointX <= (xj - xi) * (pointY - yi) / (yj - yi) + xi;
}
function isPointInQuadrilateral(pointX, pointY, x1, y1, x2, y2, x3, y3, x4, y4) {
	return hasIntersectingEdge(pointX, pointY, x1, y1, x2, y2) !== hasIntersectingEdge(pointX, pointY, x2, y2, x3, y3) !== hasIntersectingEdge(pointX, pointY, x3, y3, x4, y4) !== hasIntersectingEdge(pointX, pointY, x4, y4, x1, y1);
}
function isInsideRect(pointX, pointY, rect) {
	return pointX >= rect.x && pointX <= rect.x + rect.width && pointY >= rect.y && pointY <= rect.y + rect.height;
}
function isInsideAxisAlignedRect(pointX, pointY, x1, y1, x2, y2) {
	return pointX >= Math.min(x1, x2) && pointX <= Math.max(x1, x2) && pointY >= Math.min(y1, y2) && pointY <= Math.max(y1, y2);
}
/**
* Generates a safe polygon area that the user can traverse without closing the
* floating element once leaving the reference element.
* @see https://floating-ui.com/docs/useHover#safepolygon
*/
function safePolygon(options = {}) {
	const { blockPointerEvents = false } = options;
	const timeout = new Timeout();
	const fn = ({ x, y, placement, elements, onClose, nodeId, tree }) => {
		const side = placement?.split("-")[0];
		let hasLanded = false;
		let lastX = null;
		let lastY = null;
		let lastCursorTime = typeof performance !== "undefined" ? performance.now() : 0;
		function isCursorMovingSlowly(nextX, nextY) {
			const currentTime = performance.now();
			const elapsedTime = currentTime - lastCursorTime;
			if (lastX === null || lastY === null || elapsedTime === 0) {
				lastX = nextX;
				lastY = nextY;
				lastCursorTime = currentTime;
				return false;
			}
			const deltaX = nextX - lastX;
			const deltaY = nextY - lastY;
			const distanceSquared = deltaX * deltaX + deltaY * deltaY;
			const thresholdSquared = elapsedTime * elapsedTime * CURSOR_SPEED_THRESHOLD_SQUARED;
			lastX = nextX;
			lastY = nextY;
			lastCursorTime = currentTime;
			return distanceSquared < thresholdSquared;
		}
		return function onMouseMove(event) {
			timeout.clear();
			const domReference = elements.domReference;
			const floating = elements.floating;
			if (!domReference || !floating || side == null || x == null || y == null) return;
			const { clientX, clientY } = event;
			const target = getTarget(event);
			const isLeave = event.type === "mouseleave";
			const isOverFloatingEl = contains(floating, target);
			const isOverReferenceEl = contains(domReference, target);
			if (isOverFloatingEl) {
				hasLanded = true;
				if (!isLeave) return;
			}
			if (isOverReferenceEl) {
				hasLanded = false;
				if (!isLeave) {
					hasLanded = true;
					return;
				}
			}
			if (isLeave && isElement(event.relatedTarget) && contains(floating, event.relatedTarget)) return;
			function hasOpenChildNode() {
				return !!tree?.descendants(nodeId).length;
			}
			function closeIfNoOpenChild() {
				if (!hasOpenChildNode()) {
					timeout.clear();
					onClose();
				}
			}
			if (hasOpenChildNode()) return;
			const refRect = domReference.getBoundingClientRect();
			const rect = floating.getBoundingClientRect();
			const cursorLeaveFromRight = x > rect.right - rect.width / 2;
			const cursorLeaveFromBottom = y > rect.bottom - rect.height / 2;
			const isFloatingWider = rect.width > refRect.width;
			const isFloatingTaller = rect.height > refRect.height;
			const left = (isFloatingWider ? refRect : rect).left;
			const right = (isFloatingWider ? refRect : rect).right;
			const top = (isFloatingTaller ? refRect : rect).top;
			const bottom = (isFloatingTaller ? refRect : rect).bottom;
			if (side === "top" && y >= refRect.bottom - 1 || side === "bottom" && y <= refRect.top + 1 || side === "left" && x >= refRect.right - 1 || side === "right" && x <= refRect.left + 1) {
				closeIfNoOpenChild();
				return;
			}
			let isInsideTroughRect = false;
			switch (side) {
				case "top":
					isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, left, refRect.top + 1, right, rect.bottom - 1);
					break;
				case "bottom":
					isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, left, rect.top + 1, right, refRect.bottom - 1);
					break;
				case "left":
					isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, rect.right - 1, bottom, refRect.left + 1, top);
					break;
				case "right": isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, refRect.right - 1, bottom, rect.left + 1, top);
			}
			if (isInsideTroughRect) return;
			if (hasLanded && !isInsideRect(clientX, clientY, refRect)) {
				closeIfNoOpenChild();
				return;
			}
			if (!isLeave && isCursorMovingSlowly(clientX, clientY)) {
				closeIfNoOpenChild();
				return;
			}
			const isVertical = side === "top" || side === "bottom";
			const isBefore = side === "top" || side === "left";
			const isFloatingLarger = isVertical ? isFloatingWider : isFloatingTaller;
			const cursorLeaveFromEnd = isVertical ? cursorLeaveFromRight : cursorLeaveFromBottom;
			const cursorCross = isVertical ? x : y;
			const cursorMain = isVertical ? y : x;
			const cursorOffset = isFloatingLarger ? POLYGON_BUFFER / 2 : POLYGON_BUFFER * 4;
			const cursorPointOne = isFloatingLarger || cursorLeaveFromEnd ? cursorCross + cursorOffset : cursorCross - cursorOffset;
			const cursorPointTwo = !isFloatingLarger && cursorLeaveFromEnd ? cursorCross + cursorOffset : cursorCross - cursorOffset;
			const cursorPoint = isBefore ? cursorMain + POLYGON_BUFFER + 1 : cursorMain - POLYGON_BUFFER;
			const rectStart = isVertical ? rect.top : rect.left;
			const rectEnd = isVertical ? rect.bottom : rect.right;
			const nearEdge = isBefore ? rectEnd - POLYGON_BUFFER : rectStart + POLYGON_BUFFER;
			const farEdge = isBefore ? rectStart : rectEnd;
			const commonStart = cursorLeaveFromEnd || isFloatingLarger ? nearEdge : farEdge;
			const commonEnd = cursorLeaveFromEnd && !isFloatingLarger ? farEdge : nearEdge;
			if (!(isVertical ? isPointInQuadrilateral(clientX, clientY, cursorPointOne, cursorPoint, cursorPointTwo, cursorPoint, rect.left, commonStart, rect.right, commonEnd) : isPointInQuadrilateral(clientX, clientY, cursorPoint, cursorPointOne, cursorPoint, cursorPointTwo, commonStart, rect.top, commonEnd, rect.bottom))) closeIfNoOpenChild();
			else if (!hasLanded) timeout.start(40, closeIfNoOpenChild);
		};
	};
	fn.__options = {
		...options,
		blockPointerEvents
	};
	return fn;
}
// node_modules/@base-ui/react/utils/popups/interactions/useHoverTriggerInteraction.mjs
var EMPTY_REF = { current: null };
/**
* Provides hover interactions that should be attached to trigger elements.
*/
function useHoverTriggerInteraction(store, props = {}) {
	const { enabled = true, delay = 0, handleClose = null, mouseOnly = false, restMs = 0, move = true, triggerElementRef = EMPTY_REF, isActiveTrigger = true, getHandleCloseContext, shouldOpen: shouldOpenProp, guardStaleOpen = false } = props;
	const { events } = store.context;
	const intent = getHoverIntent(store);
	const isHoverCloseActiveRef = import_react.useRef(false);
	const handleCloseRef = useValueAsRef(handleClose);
	const delayRef = useValueAsRef(delay);
	const restMsRef = useValueAsRef(restMs);
	const enabledRef = useValueAsRef(enabled);
	const shouldOpenRef = useValueAsRef(shouldOpenProp);
	const checkShouldOpen = useStableCallback(() => {
		return shouldOpenRef.current?.() !== false;
	});
	if (isActiveTrigger) intent.handleCloseOptions = handleClose?.__options;
	import_react.useEffect(() => () => {
		intent.cancelPendingOpen();
		intent.stopSafePolygon();
	}, [intent]);
	import_react.useEffect(() => {
		if (!enabled) return;
		function onOpenChangeLocal(details) {
			if (!details.open) {
				isHoverCloseActiveRef.current = details.reason === triggerHover;
				intent.cancel();
			} else isHoverCloseActiveRef.current = false;
		}
		events.on("openChange", onOpenChangeLocal);
		return () => {
			events.off("openChange", onOpenChangeLocal);
		};
	}, [
		enabled,
		events,
		intent
	]);
	import_react.useEffect(() => {
		if (!enabled) return;
		const trigger = triggerElementRef.current ?? (isActiveTrigger ? store.select("anchorElement") : null);
		if (!isElement(trigger)) return;
		const options = {
			delay: delayRef,
			restMs: restMsRef,
			handleClose: handleCloseRef,
			enabled: enabledRef,
			isHoverCloseActive: isHoverCloseActiveRef,
			triggerElementRef,
			mouseOnly,
			shouldOpen: checkShouldOpen,
			getHandleCloseContext
		};
		function onMouseEnter(event) {
			intent.onTriggerMouseEnter(event, options);
		}
		function onMouseLeave(event) {
			intent.onTriggerMouseLeave(event, options);
		}
		function onMouseOut(event) {
			if (contains(trigger, event.relatedTarget)) return;
			intent.cancelPendingOpen();
		}
		return mergeCleanups(move && addEventListener(trigger, "mousemove", onMouseEnter, { once: true }), addEventListener(trigger, "mouseenter", onMouseEnter), addEventListener(trigger, "mouseleave", onMouseLeave), guardStaleOpen && addEventListener(trigger, "mouseout", onMouseOut));
	}, [
		delayRef,
		store,
		enabled,
		handleCloseRef,
		intent,
		isActiveTrigger,
		mouseOnly,
		move,
		restMsRef,
		triggerElementRef,
		enabledRef,
		getHandleCloseContext,
		checkShouldOpen,
		guardStaleOpen
	]);
	return import_react.useMemo(() => {
		if (!enabled) return;
		function setPointerRef(event) {
			intent.pointerType = event.pointerType;
		}
		return {
			onPointerDown: setPointerRef,
			onPointerEnter: setPointerRef,
			onMouseMove(event) {
				intent.onTriggerMouseMove(event, {
					restMs: restMsRef,
					mouseOnly,
					shouldOpen: checkShouldOpen
				});
			}
		};
	}, [
		enabled,
		intent,
		mouseOnly,
		restMsRef,
		checkShouldOpen
	]);
}
// node_modules/@base-ui/react/menu/utils/findRootOwnerId.mjs
function findRootOwnerId(node) {
	if (isHTMLElement(node) && node.hasAttribute("data-rootownerid")) return node.getAttribute("data-rootownerid");
	if (isLastTraversableNode(node)) return;
	return findRootOwnerId(getParentNode(node));
}
// node_modules/@base-ui/react/utils/popups/useTriggerFocusGuards.mjs
/**
* Minimal store interface required by the focus guard hook.
* Both PopoverStore and MenuStore satisfy this interface.
*/
/**
* Provides focus guard handlers for popup triggers (Popover, Menu).
*
* When the popup is open, invisible focus guard elements are placed before and after
* the trigger. These handlers close the popup and move focus to the appropriate
* tabbable element when the guards receive focus (i.e. when the user tabs out).
*/
function useTriggerFocusGuards(store, triggerElementRef) {
	function closeAndFocus(event, direction, positionerElement) {
		const guard = event.currentTarget;
		import_react_dom.flushSync(() => {
			store.setOpen(false, createChangeEventDetails(focusOut, event.nativeEvent, guard));
		});
		getTabbableNearElement(guard.isConnected ? guard : triggerElementRef.current, direction, positionerElement)?.focus();
	}
	function handlePreFocusGuardFocus(event) {
		closeAndFocus(event, -1, store.select("positionerElement"));
	}
	function handleFocusTargetFocus(event) {
		const positionerElement = store.select("positionerElement");
		if (positionerElement && isOutsideEvent(event, positionerElement)) store.context.beforeContentFocusGuardRef.current?.focus();
		else closeAndFocus(event, 1, positionerElement);
	}
	return {
		handlePreFocusGuardFocus,
		handleFocusTargetFocus
	};
}
// node_modules/@base-ui/react/menu/trigger/MenuTrigger.mjs
var NO_PARENT = { type: void 0 };
/**
* A button that opens the menu.
* Renders a `<button>` element.
*
* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
*/
var MenuTrigger = fastComponentRef(function MenuTrigger(componentProps, forwardedRef) {
	const { render, className, style, disabled: disabledProp = false, nativeButton = true, id: idProp, openOnHover: openOnHoverProp, delay = 100, closeDelay = 0, handle, payload, ...elementProps } = componentProps;
	const rootContext = useMenuRootContext(true);
	const store = usePopupHandleStore(handle) ?? rootContext?.store;
	if (!store) throw new Error(formatErrorMessage(85));
	const thisTriggerId = useBaseUiId(idProp);
	const isTriggerActive = store.useState("isTriggerActive", thisTriggerId);
	const isOpenedByThisTrigger = store.useState("isOpenedByTrigger", thisTriggerId);
	const controlsId = store.useState("triggerControlsId", thisTriggerId);
	const triggerElementRef = import_react.useRef(null);
	const menubar = import_react.useContext(MenubarContext);
	const parent = menubar?.parent ?? NO_PARENT;
	const isInMenubar = parent.type === "menubar";
	const compositeRootContext = useCompositeRootContext(true);
	const { registerTrigger, isMountedByThisTrigger } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
		payload,
		closeDelay,
		parent,
		triggerTree: usePopupTree(),
		triggerParentNodeId: usePopupParentNodeId(),
		keyboardEventRelay: isInMenubar ? compositeRootContext?.relayKeyboardEvent : void 0
	});
	const storeDisabled = store.useState("disabled");
	const contextDisabled = import_react.useContext(MenuDisabledContext);
	const rootDisabled = rootContext?.store === store ? contextDisabled : storeDisabled;
	const disabled = disabledProp || rootDisabled || isInMenubar && parent.context.disabled;
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	import_react.useEffect(() => {
		if (!isOpenedByThisTrigger && parent.type === void 0) store.context.allowMouseUpTriggerRef.current = false;
	}, [
		store,
		isOpenedByThisTrigger,
		parent.type
	]);
	const allowMouseUpTriggerTimeout = useTimeout();
	const handleDocumentMouseUp = useStableCallback((mouseEvent) => {
		if (!triggerElementRef.current) return;
		allowMouseUpTriggerTimeout.clear();
		store.context.allowMouseUpTriggerRef.current = false;
		const mouseUpTarget = getTarget(mouseEvent);
		if (contains(triggerElementRef.current, mouseUpTarget) || contains(store.select("positionerElement"), mouseUpTarget) || mouseUpTarget === triggerElementRef.current) return;
		if (mouseUpTarget != null && findRootOwnerId(mouseUpTarget) === store.select("rootId")) return;
		if (isMouseWithinBounds(mouseEvent, triggerElementRef.current)) return;
		getMenuTreeEvents(store.select("popupTree")).emit("treeClose", {
			domEvent: mouseEvent,
			reason: cancelOpen
		});
	});
	import_react.useEffect(() => {
		const doc = ownerDocument(triggerElementRef.current);
		if (isOpenedByThisTrigger && store.select("lastOpenChangeReason") === "trigger-hover") {
			doc.addEventListener("mouseup", handleDocumentMouseUp, { once: true });
			return () => {
				doc.removeEventListener("mouseup", handleDocumentMouseUp);
			};
		}
	}, [
		isOpenedByThisTrigger,
		handleDocumentMouseUp,
		store
	]);
	const parentMenubarHasSubmenuOpen = isInMenubar && parent.context.hasSubmenuOpen;
	const hoverProps = useHoverTriggerInteraction(store, {
		enabled: (openOnHoverProp ?? parentMenubarHasSubmenuOpen) && !disabled && (!isInMenubar || parentMenubarHasSubmenuOpen && !isMountedByThisTrigger),
		handleClose: safePolygon({ blockPointerEvents: !isInMenubar }),
		mouseOnly: true,
		move: false,
		restMs: parent.type === void 0 ? delay : void 0,
		delay: { close: closeDelay },
		triggerElementRef,
		isActiveTrigger: isTriggerActive
	});
	const stickIfOpen = useStickIfOpen(isOpenedByThisTrigger, store.select("lastOpenChangeReason"));
	const click = useClick(store, {
		enabled: !disabled,
		event: isOpenedByThisTrigger && isInMenubar ? "click" : "mousedown",
		toggle: true,
		ignoreMouse: false,
		stickIfOpen: parent.type === void 0 ? stickIfOpen : false
	});
	const rootTriggerProps = store.useState("triggerProps", isMountedByThisTrigger);
	const filterTriggerProps = store.useState("filterTriggerProps");
	const { handlePreFocusGuardFocus, handleFocusTargetFocus } = useTriggerFocusGuards(store, triggerElementRef);
	const state = {
		disabled,
		open: isOpenedByThisTrigger
	};
	const ref = [
		forwardedRef,
		buttonRef,
		registerTrigger,
		triggerElementRef
	];
	const getProps = (menubarProps) => [
		click.reference,
		hoverProps ?? EMPTY_OBJECT,
		rootTriggerProps,
		{
			"aria-haspopup": "menu",
			"aria-controls": controlsId,
			id: thisTriggerId,
			onMouseDown: (event) => {
				if (store.select("open")) return;
				allowMouseUpTriggerTimeout.start(200, () => {
					store.context.allowMouseUpTriggerRef.current = true;
				});
				ownerDocument(event.currentTarget).addEventListener("mouseup", handleDocumentMouseUp, { once: true });
			}
		},
		filterTriggerProps,
		menubarProps,
		elementProps,
		getButtonProps
	];
	const element = useRenderElement("button", componentProps, {
		enabled: !isInMenubar,
		stateAttributesMapping: pressableTriggerOpenStateMapping,
		state,
		ref,
		props: isInMenubar ? void 0 : getProps()
	});
	if (menubar) return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(menubar.Trigger, {
		store,
		focusEnabled: !disabled && parentMenubarHasSubmenuOpen,
		render,
		className,
		style,
		state,
		refs: ref,
		getProps
	});
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
		isOpenedByThisTrigger && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FocusGuard, {
			ref: store.context.beforeTriggerFocusGuardRef,
			onFocus: handlePreFocusGuardFocus
		}),
		element,
		isOpenedByThisTrigger && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FocusGuard, {
			ref: store.context.triggerFocusTargetRef,
			onFocus: handleFocusTargetFocus
		})
	] });
});
/**
* Determines whether to ignore clicks after a hover-open.
*/
function useStickIfOpen(open, openReason) {
	const stickIfOpenTimeout = useTimeout();
	const [stickIfOpen, setStickIfOpen] = import_react.useState(false);
	useIsoLayoutEffect(() => {
		if (open && openReason === "trigger-hover") {
			setStickIfOpen(true);
			stickIfOpenTimeout.start(500, () => {
				setStickIfOpen(false);
			});
		} else if (!open) {
			stickIfOpenTimeout.clear();
			setStickIfOpen(false);
		}
	}, [
		open,
		openReason,
		stickIfOpenTimeout
	]);
	return stickIfOpen;
}
// node_modules/@base-ui/utils/clamp.mjs
function clamp(val, min = Number.MIN_SAFE_INTEGER, max = Number.MAX_SAFE_INTEGER) {
	return Math.max(min, Math.min(val, max));
}
// node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
function useCompositeItem(params = {}) {
	const { highlightItemOnHover, highlightedIndex, onHighlightedIndexChange } = useCompositeRootContext();
	const { ref, index } = useCompositeListItem(params);
	const isHighlighted = highlightedIndex === index;
	const itemRef = import_react.useRef(null);
	const mergedRef = useMergedRefs(ref, itemRef);
	return {
		compositeProps: {
			tabIndex: isHighlighted ? 0 : -1,
			onFocus() {
				onHighlightedIndexChange(index);
			},
			onMouseMove() {
				const item = itemRef.current;
				if (!highlightItemOnHover || !item) return;
				if (!isHighlighted && !isElementDisabled(item)) item.focus();
			}
		},
		compositeRef: mergedRef,
		index
	};
}
// node_modules/@base-ui/react/internals/composite/root/useCompositeRoot.mjs
function useCompositeRoot(params) {
	const { loopFocus = true, orientation = "both", grid, onLoop, direction, highlightedIndex: externalHighlightedIndex, onHighlightedIndexChange: externalSetHighlightedIndex, rootRef: externalRef, enableHomeAndEndKeys, stopEventPropagation, disabledIndices, modifierKeys = EMPTY_ARRAY } = params;
	const [internalHighlightedIndex, internalSetHighlightedIndex] = import_react.useState(0);
	const rootRef = import_react.useRef(null);
	const mergedRef = useMergedRefs(rootRef, externalRef);
	const elementsRef = import_react.useRef([]);
	const hasSetDefaultIndexRef = import_react.useRef(false);
	const highlightedElementRef = import_react.useRef(null);
	const highlightedIndex = externalHighlightedIndex ?? internalHighlightedIndex;
	const onHighlightedIndexChange = useStableCallback((index, shouldScrollIntoView) => {
		highlightedElementRef.current = elementsRef.current[index] ?? null;
		(externalSetHighlightedIndex ?? internalSetHighlightedIndex)(index);
		if (shouldScrollIntoView) {
			const newActiveItem = elementsRef.current[index];
			scrollIntoViewIfNeeded(rootRef.current, newActiveItem, direction, orientation);
		}
	});
	const syncTabStop = useStableCallback(() => {
		const elements = elementsRef.current;
		if (elements[highlightedIndex]?.isConnected === false) return null;
		const focusedElement = activeElement(ownerDocument(rootRef.current));
		const activeItem = elements.find((compositeElement) => compositeElement === focusedElement) ?? elements.find((compositeElement) => compositeElement?.hasAttribute("data-composite-item-active")) ?? null;
		const activeIndex = activeItem ? elements.indexOf(activeItem) : -1;
		let nextIndex = activeIndex;
		if ((!activeItem || activeItem !== focusedElement) && isListIndexDisabled(elements, activeIndex === -1 ? highlightedIndex : activeIndex, disabledIndices)) {
			nextIndex = getFallbackIndex(elements, disabledIndices, -1);
			if (nextIndex === -1) nextIndex = isElementVisible(rootRef.current) ? activeIndex : getFallbackIndex(elements, disabledIndices, activeIndex, true);
		}
		if (nextIndex !== -1) onHighlightedIndexChange(nextIndex);
		return activeItem;
	});
	const onMapChange = useStableCallback((map) => {
		if (map.size === 0) return;
		const focusedElement = activeElement(ownerDocument(rootRef.current));
		if (hasSetDefaultIndexRef.current) {
			const elements = elementsRef.current;
			const nextIndex = elements.indexOf(highlightedElementRef.current);
			const focusedIndex = focusedElement ? elements.indexOf(focusedElement) : -1;
			if (nextIndex === -1 && focusedIndex !== -1) onHighlightedIndexChange(focusedIndex);
			else if (nextIndex === -1) {
				const replacement = elements[highlightedIndex];
				if (!replacement || isListIndexDisabled(elements, highlightedIndex, disabledIndices)) onHighlightedIndexChange(getFallbackIndex(elements, disabledIndices));
				else highlightedElementRef.current = replacement;
			} else if (nextIndex !== highlightedIndex) onHighlightedIndexChange(nextIndex);
			return;
		}
		hasSetDefaultIndexRef.current = true;
		scrollIntoViewIfNeeded(rootRef.current, syncTabStop(), direction, orientation);
	});
	useIsoLayoutEffect(() => {
		if (disabledIndices == null || externalHighlightedIndex != null || !hasSetDefaultIndexRef.current) return;
		const elements = elementsRef.current;
		if (isListIndexDisabled(elements, highlightedIndex, disabledIndices)) {
			const firstEnabledIndex = findNonDisabledListIndex(elements, { disabledIndices });
			if (!isIndexOutOfListBounds(elements, firstEnabledIndex)) onHighlightedIndexChange(firstEnabledIndex);
		}
	}, [
		disabledIndices,
		externalHighlightedIndex,
		highlightedIndex,
		elementsRef,
		onHighlightedIndexChange
	]);
	const wrappedOnLoop = useStableCallback((event, prevIndex, nextIndex) => {
		if (!onLoop) return nextIndex;
		return onLoop(event, prevIndex, nextIndex, elementsRef);
	});
	const onKeyDown = useStableCallback((event) => {
		const isHomeOrEnd = event.key === "Home" || event.key === "End";
		if (!COMPOSITE_KEYS.has(event.key) || !enableHomeAndEndKeys && isHomeOrEnd) return;
		if (isModifierKeySet(event, modifierKeys)) return;
		if (!rootRef.current) return;
		const isRtl = direction === "rtl";
		const horizontalForwardKey = isRtl ? ARROW_LEFT : ARROW_RIGHT;
		const horizontalBackwardKey = isRtl ? ARROW_RIGHT : ARROW_LEFT;
		const forwardKey = orientation === "vertical" ? ARROW_DOWN : horizontalForwardKey;
		const backwardKey = orientation === "vertical" ? ARROW_UP : horizontalBackwardKey;
		const target = getTarget(event.nativeEvent);
		if (target != null && isNativeInput(target) && !isElementDisabled(target)) {
			const selectionStart = target.selectionStart;
			const selectionEnd = target.selectionEnd;
			const textContent = target.value;
			if (selectionStart == null || event.shiftKey || selectionStart !== selectionEnd) return;
			if (event.key !== backwardKey && selectionStart < textContent.length) return;
			if (event.key !== forwardKey && selectionStart > 0) return;
		}
		let nextIndex = highlightedIndex;
		const minIndex = getMinListIndex(elementsRef, disabledIndices);
		const maxIndex = getMaxListIndex(elementsRef, disabledIndices);
		if (grid) nextIndex = grid({
			disabledIndices,
			elementsRef,
			event,
			highlightedIndex,
			loopFocus,
			maxIndex,
			minIndex,
			onLoop: wrappedOnLoop,
			orientation,
			rtl: isRtl
		});
		const isForwardKey = orientation !== "vertical" && event.key === horizontalForwardKey || orientation !== "horizontal" && event.key === "ArrowDown";
		const isBackwardKey = orientation !== "vertical" && event.key === horizontalBackwardKey || orientation !== "horizontal" && event.key === "ArrowUp";
		if (enableHomeAndEndKeys) {
			if (event.key === "Home") nextIndex = minIndex;
			else if (event.key === "End") nextIndex = maxIndex;
		}
		if (nextIndex === highlightedIndex && (isForwardKey || isBackwardKey)) {
			if (loopFocus && nextIndex === (isForwardKey ? maxIndex : minIndex)) {
				nextIndex = isForwardKey ? minIndex : maxIndex;
				if (onLoop) nextIndex = onLoop(event, highlightedIndex, nextIndex, elementsRef);
			} else nextIndex = findNonDisabledListIndex(elementsRef.current, {
				startingIndex: nextIndex,
				decrement: isBackwardKey,
				disabledIndices
			});
		}
		if (nextIndex !== highlightedIndex && !isIndexOutOfListBounds(elementsRef.current, nextIndex)) {
			if (stopEventPropagation) event.stopPropagation();
			if (grid || isHomeOrEnd || isForwardKey || isBackwardKey) event.preventDefault();
			onHighlightedIndexChange(nextIndex, true);
			queueMicrotask(() => {
				elementsRef.current[nextIndex]?.focus();
			});
		}
	});
	function isFromOutsideRoot(event) {
		return !contains(rootRef.current, event.target);
	}
	return {
		props: {
			[COMPOSITE_ROOT_ATTRIBUTE]: "",
			ref: mergedRef,
			onFocus(event) {
				if (isFromOutsideRoot(event)) return;
				const target = getTarget(event.nativeEvent);
				const focusedIndex = elementsRef.current.indexOf(target);
				if (focusedIndex !== -1) onHighlightedIndexChange(focusedIndex);
				if (target == null || !isNativeInput(target)) return;
				target.setSelectionRange(0, target.value.length);
			},
			onKeyDown(event) {
				if (isFromOutsideRoot(event)) return;
				onKeyDown(event);
			}
		},
		highlightedIndex,
		onHighlightedIndexChange,
		elementsRef,
		onMapChange,
		relayKeyboardEvent: onKeyDown,
		syncTabStop
	};
}
function getFallbackIndex(elements, disabledIndices, defaultIndex = 0, ignoreAncestorVisibility = false) {
	let fallbackIndex = -1;
	for (let index = 0; index < elements.length; index += 1) {
		const element = elements[index];
		if (!element || isListIndexDisabled(elements, index, disabledIndices, ignoreAncestorVisibility)) continue;
		if (element.hasAttribute("data-composite-item-active")) return index;
		if (fallbackIndex === -1) fallbackIndex = index;
	}
	return fallbackIndex === -1 ? defaultIndex : fallbackIndex;
}
function isModifierKeySet(event, ignoredModifierKeys) {
	for (const key of MODIFIER_KEYS) {
		if (ignoredModifierKeys.includes(key)) continue;
		if (event.getModifierState(key)) return true;
	}
	return false;
}
// node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
function CompositeRoot(componentProps) {
	const { render, className, style, refs = EMPTY_ARRAY, props = EMPTY_ARRAY, state, stateAttributesMapping, highlightedIndex: highlightedIndexProp, onHighlightedIndexChange: onHighlightedIndexChangeProp, orientation, grid, loopFocus, onLoop, enableHomeAndEndKeys, onMapChange: onMapChangeProp, stopEventPropagation = true, rootRef, disabledIndices, modifierKeys, highlightItemOnHover = false, tag = "div", ...elementProps } = componentProps;
	const { props: defaultProps, highlightedIndex, onHighlightedIndexChange, elementsRef, onMapChange: onMapChangeUnwrapped, relayKeyboardEvent, syncTabStop } = useCompositeRoot({
		grid,
		loopFocus,
		onLoop,
		orientation,
		highlightedIndex: highlightedIndexProp,
		onHighlightedIndexChange: onHighlightedIndexChangeProp,
		rootRef,
		stopEventPropagation,
		enableHomeAndEndKeys,
		direction: useDirection(),
		disabledIndices,
		modifierKeys
	});
	const element = useRenderElement(tag, componentProps, {
		state,
		ref: refs,
		props: [
			defaultProps,
			...props,
			elementProps
		],
		stateAttributesMapping
	});
	const contextValue = import_react.useMemo(() => ({
		highlightedIndex,
		onHighlightedIndexChange,
		highlightItemOnHover,
		relayKeyboardEvent,
		syncTabStop
	}), [
		highlightedIndex,
		onHighlightedIndexChange,
		highlightItemOnHover,
		relayKeyboardEvent,
		syncTabStop
	]);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CompositeRootContext.Provider, {
		value: contextValue,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CompositeList, {
			elementsRef,
			onMapChange: (newMap) => {
				onMapChangeProp?.(newMap);
				onMapChangeUnwrapped(newMap);
			},
			children: element
		})
	});
}
// node_modules/@base-ui/utils/formatNumber.mjs
var cache = /* @__PURE__ */ new Map();
function getFormatter(locale, options) {
	const optionsString = JSON.stringify({
		locale: stringifyLocale(locale),
		options
	});
	const cachedFormatter = cache.get(optionsString);
	if (cachedFormatter) return cachedFormatter;
	const formatter = new Intl.NumberFormat(locale, options);
	cache.set(optionsString, formatter);
	return formatter;
}
function formatNumber(value, locale, options) {
	if (value == null) return "";
	return getFormatter(locale, options).format(value);
}
// node_modules/@base-ui/react/utils/formatRangeValue.mjs
/**
* Formats the value with `format` when provided, otherwise as a percentage of the range.
* Returns an empty string while the value is unknown.
*/
function formatRangeValue(value, percentageValue, locale, format) {
	if (value == null || percentageValue == null) return "";
	return format ? formatNumber(value, locale, format) : formatNumber(percentageValue / 100, locale, { style: "percent" });
}
// node_modules/@base-ui/react/utils/valueToPercent.mjs
function valueToPercent(value, min, max) {
	return (value - min) * 100 / (max - min);
}
// node_modules/@base-ui/utils/hydration.mjs
var emptySubscribe = () => () => {};
var getTrue = () => true;
var getFalse = () => false;
function useIsHydratedModern() {
	return SafeReact.useSyncExternalStore(emptySubscribe, getTrue, getFalse);
}
/**
* React 17 path. The shim only forwards to React's own implementation when
* there is one; its fallback takes `(subscribe, getSnapshot)` and drops
* `getServerSnapshot`, so a shim-based hook would report `true` on the server —
* the opposite of what this exists for.
*
* `useState` cannot tell hydration from a client-only mount, so both report
* "not hydrated" for one render before settling.
*/
function useIsHydratedLegacy() {
	const [hydrated, setHydrated] = import_react.useState(false);
	import_react.useEffect(() => {
		setHydrated(true);
	}, []);
	return hydrated;
}
/** Returns `true` once React has taken over on the client. */
var useIsHydrated = isReactVersionAtLeast(18) ? useIsHydratedModern : useIsHydratedLegacy;
/**
* Returns `true` while React is hydrating server-rendered markup and `false`
* for fresh client-only mounts — the exact inverse of {@link useIsHydrated}.
*/
function useIsHydrating() {
	return !useIsHydrated();
}
// node_modules/@base-ui/react/utils/useFormatLocale.mjs
function useFormatLocaleModern(locale) {
	const isHydrating = useIsHydrating();
	return locale ?? (isHydrating ? "en-US" : void 0);
}
function useFormatLocaleLegacy(locale) {
	return locale;
}
/**
* The server can't know the visitor's locale, so format with a fixed one until hydration finishes.
* The server markup then matches the hydration render, and the visitor's locale is applied after.
* React 17 can't tell hydration from a client-only mount, so it keeps the runtime locale.
*/
var useFormatLocale = isReactVersionAtLeast(18) ? useFormatLocaleModern : useFormatLocaleLegacy;
// node_modules/@base-ui/react/internals/composite/item/CompositeItem.mjs
function CompositeItem(componentProps) {
	const { render, className, style, state, props = EMPTY_ARRAY, refs = EMPTY_ARRAY, metadata, stateAttributesMapping, tag = "div", ...elementProps } = componentProps;
	const { compositeProps, compositeRef } = useCompositeItem({ metadata });
	return useRenderElement(tag, componentProps, {
		state,
		ref: [compositeRef, ...refs],
		props: [
			compositeProps,
			...props,
			elementProps
		],
		stateAttributesMapping
	});
}
// node_modules/@base-ui/react/popover/root/PopoverRootContext.mjs
var PopoverRootContext = /*#__PURE__*/ import_react.createContext(void 0);
function usePopoverRootContext(optional) {
	const context = import_react.useContext(PopoverRootContext);
	if (context === void 0 && !optional) throw new Error(formatErrorMessage(47));
	return context;
}
// node_modules/@base-ui/react/popover/store/PopoverStore.mjs
var selectors = {
	...popupStoreSelectors,
	disabled: (state) => state.disabled,
	instantType: (state) => state.instantType === "trigger-change" && !popupStoreSelectors.open(state) ? void 0 : state.instantType,
	openMethod: (state) => state.openMethod,
	openChangeReason: (state) => state.openChangeReason,
	isPressOpenedByTrigger: (state, triggerId) => state.openChangeReason === "trigger-press" && popupStoreSelectors.isOpenedByTrigger(state, triggerId),
	isTouchPressOpen: (state, openOnHover) => openOnHover && state.openMethod === "touch" && state.openChangeReason === "trigger-press",
	hasTriggerFocusGuards: (state, triggerId) => popupStoreSelectors.isOpenedByTrigger(state, triggerId) && !state.focusManagerModal && state.openChangeReason !== "trigger-hover",
	modal: (state) => state.modal,
	titleElementId: (state) => state.titleElementId,
	descriptionElementId: (state) => state.descriptionElementId,
	openOnHover: (state) => state.openOnHover,
	closeDelay: (state) => state.closeDelay,
	adaptiveOrigin: (state) => state.adaptiveOrigin
};
/**
* The store view that detached handle-backed triggers read from. Both the real `PopoverStore` and
* the inert fallback store satisfy it, so a trigger can read from whichever store the handle
* currently exposes. Narrowed to the members a trigger actually uses — the trigger-data members plus
* `setOpen` (called by the focus guards) — so the exposed surface can't bypass the open-change
* pipeline; on the detached fallback store every one of these mutations is a no-op.
*/
var PopoverStore = class extends BasePopupStore {
	constructor(initialState, defaultPopupId) {
		super(createInitialState(initialState, defaultPopupId), createInitialContext(), selectors);
	}
	prepareOpenChange(nextOpen, eventDetails) {
		const reason = eventDetails.reason;
		if (reason === "trigger-hover") {
			this.context.stickIfOpen = true;
			this.context.stickIfOpenTimeout.start(500, () => {
				this.context.stickIfOpen = false;
			});
		}
		return { instantType: reason === "focus-out" ? "focus" : getPressPopupInstantType(nextOpen, reason, eventDetails.event) };
	}
	prepareOpenPropChange() {
		return { instantType: void 0 };
	}
	prepareUnmount() {
		this.context.stickIfOpen = true;
		return { openChangeReason: null };
	}
};
function createInitialState(initialState, defaultPopupId) {
	const state = {
		...createInitialPopupStoreState(defaultPopupId),
		disabled: false,
		modal: false,
		focusManagerModal: false,
		instantType: void 0,
		openMethod: null,
		openChangeReason: null,
		titleElementId: void 0,
		descriptionElementId: void 0,
		openOnHover: false,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...initialState
	};
	if (state.open && initialState?.mounted === void 0) state.mounted = true;
	return state;
}
function createInitialContext() {
	return {
		...createPopupStoreContext(),
		triggerFocusTargetRef: /*#__PURE__*/ import_react.createRef(),
		beforeTriggerFocusGuardRef: /*#__PURE__*/ import_react.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ import_react.createRef(),
		stickIfOpenTimeout: new Timeout(),
		stickIfOpen: true
	};
}
// node_modules/@base-ui/react/popover/root/PopoverRoot.mjs
var PopoverRootComponent = fastComponent(function PopoverRootComponent({ props }) {
	const { children, modal = false, handle } = props;
	const { store, open, mounted, payload } = usePopupRoot(props, (initialState, defaultPopupId) => new PopoverStore({
		...initialState,
		modal
	}, defaultPopupId), { ownsTreeNode: true });
	import_react.useEffect(() => store.context.stickIfOpenTimeout.disposeEffect(), [store]);
	usePopupRootSync(store, open);
	store.useSyncedValues({ modal });
	import_react.useEffect(() => {
		if (!open) store.context.stickIfOpenTimeout.clear();
	}, [store, open]);
	const shouldRenderInteractions = open || mounted || handle != null;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopoverRootContext.Provider, {
		value: store,
		children: renderPopupRootChildren({
			store,
			handle,
			interactions: shouldRenderInteractions && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopoverInteractions, {
				store,
				modal
			}),
			children,
			payload
		})
	});
});
function PopoverRoot(props) {
	if (usePopoverRootContext(true)) return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopoverRootComponent, { props });
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopupTree, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopoverRootComponent, { props }) });
}
function PopoverInteractions({ store, modal }) {
	const dismiss = useDismiss(store, { outsidePressEvent: {
		mouse: modal === "trap-focus" ? "sloppy" : "intentional",
		touch: "sloppy"
	} });
	const triggerProps = dismiss.reference;
	usePopupInteractionProps(store, {
		activeTriggerProps: triggerProps,
		inactiveTriggerProps: triggerProps,
		popupProps: dismiss.floating
	});
	return null;
}
// node_modules/@base-ui/react/popover/trigger/PopoverTrigger.mjs
/**
* A button that opens the popover.
* Renders a `<button>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
var PopoverTrigger = fastComponentRef(function PopoverTrigger(componentProps, forwardedRef) {
	const { render, className, style, disabled = false, nativeButton = true, handle, payload, openOnHover = false, delay = 300, closeDelay = 0, id: idProp, ...elementProps } = componentProps;
	const rootStore = usePopoverRootContext(true);
	const store = usePopupHandleStore(handle) ?? rootStore;
	if (!store) throw new Error(formatErrorMessage(74));
	const thisTriggerId = useBaseUiId(idProp);
	const isTriggerActive = store.useState("isTriggerActive", thisTriggerId);
	const isOpenedByThisTrigger = store.useState("isOpenedByTrigger", thisTriggerId);
	const popupId = store.useState("triggerPopupId", thisTriggerId);
	const triggerElementRef = import_react.useRef(null);
	const { registerTrigger, isMountedByThisTrigger } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
		payload,
		disabled,
		openOnHover,
		closeDelay
	});
	const isPressOpenedByThisTrigger = store.useState("isPressOpenedByTrigger", thisTriggerId);
	const isTouchPressOpen = store.useState("isTouchPressOpen", openOnHover);
	const hasFocusGuards = store.useState("hasTriggerFocusGuards", thisTriggerId);
	const hoverProps = useHoverTriggerInteraction(store, {
		enabled: !disabled && openOnHover && !isTouchPressOpen,
		mouseOnly: true,
		move: false,
		handleClose: safePolygon(),
		restMs: delay,
		delay: { close: closeDelay },
		triggerElementRef,
		isActiveTrigger: isTriggerActive
	});
	const click = useClick(store, { stickIfOpen: useStableCallback(() => store.context.stickIfOpen) });
	const interactionTypeProps = useOpenMethodTriggerProps(() => store.select("open"), (interactionType) => {
		store.set("openMethod", interactionType);
	});
	const rootTriggerProps = store.useState("triggerProps", isMountedByThisTrigger);
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	const { handlePreFocusGuardFocus, handleFocusTargetFocus } = useTriggerFocusGuards(store, triggerElementRef);
	const element = useRenderElement("button", componentProps, {
		state: {
			disabled,
			open: isOpenedByThisTrigger
		},
		ref: [
			buttonRef,
			forwardedRef,
			registerTrigger,
			triggerElementRef
		],
		props: [
			click.reference,
			hoverProps,
			rootTriggerProps,
			interactionTypeProps,
			{
				[CLICK_TRIGGER_IDENTIFIER]: "",
				id: thisTriggerId,
				"aria-haspopup": "dialog",
				"aria-expanded": isOpenedByThisTrigger,
				"aria-controls": popupId
			},
			elementProps,
			getButtonProps
		],
		stateAttributesMapping: isPressOpenedByThisTrigger ? pressableTriggerOpenStateMapping : triggerOpenStateMapping
	});
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
		hasFocusGuards && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FocusGuard, {
			ref: store.context.beforeTriggerFocusGuardRef,
			onFocus: handlePreFocusGuardFocus
		}),
		element,
		hasFocusGuards && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FocusGuard, {
			ref: store.context.triggerFocusTargetRef,
			onFocus: handleFocusTargetFocus
		})
	] });
});
// node_modules/@base-ui/react/popover/portal/PopoverPortalContext.mjs
var PopoverPortalContext = /*#__PURE__*/ import_react.createContext(void 0);
function usePopoverPortalContext() {
	const value = import_react.useContext(PopoverPortalContext);
	if (value === void 0) throw new Error(formatErrorMessage(45));
	return value;
}
// node_modules/@base-ui/react/popover/portal/PopoverPortal.mjs
/**
* A portal element that moves the popup to a different part of the DOM.
* By default, the portal element is appended to `<body>`.
* Renders a `<div>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
var PopoverPortal = /*#__PURE__*/ import_react.forwardRef(function PopoverPortal(props, forwardedRef) {
	const { keepMounted = false, ...portalProps } = props;
	if (!usePopoverRootContext().useState("mounted") && !keepMounted) return null;
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopoverPortalContext.Provider, {
		value: keepMounted,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FloatingPortal, {
			ref: forwardedRef,
			...portalProps
		})
	});
});
// node_modules/@base-ui/react/popover/positioner/PopoverPositionerContext.mjs
var PopoverPositionerContext = /*#__PURE__*/ import_react.createContext(void 0);
function usePopoverPositionerContext() {
	const context = import_react.useContext(PopoverPositionerContext);
	if (!context) throw new Error(formatErrorMessage(46));
	return context;
}
// node_modules/@base-ui/react/popover/positioner/PopoverPositioner.mjs
/**
* Positions the popover against the trigger.
* Renders a `<div>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
var PopoverPositioner = /*#__PURE__*/ import_react.forwardRef(function PopoverPositioner(componentProps, forwardedRef) {
	const store = usePopoverRootContext();
	const keepMounted = usePopoverPortalContext();
	const nodeId = store.useState("popupNodeId");
	useRegisterPopupNode(nodeId);
	const { element, positioning, open, mounted } = usePopupPositioner(store, componentProps, {
		forwardedRef,
		keepMounted
	});
	const openReason = store.useState("openChangeReason");
	const triggerElement = store.useState("activeTriggerElement");
	const modal = store.useState("modal");
	const openMethod = store.useState("openMethod");
	const positionerElement = store.useState("positionerElement");
	useTriggerSwitchTransition({
		store,
		domReference: store.useState("anchorElement"),
		positionerElement,
		open
	});
	const trueModalNonHover = modal === true && openReason !== "trigger-hover";
	useAnchoredPopupScrollLock(open && trueModalNonHover, openMethod === "touch", positionerElement, triggerElement);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(PopoverPositionerContext.Provider, {
		value: positioning,
		children: [mounted && trueModalNonHover && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(InternalBackdrop, {
			inert: inertValue(!open),
			cutout: triggerElement
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(PopupTreeNode, {
			id: nodeId,
			children: element
		})]
	});
});
// node_modules/@base-ui/react/popover/utils/closePart.mjs
var ClosePartContext = /*#__PURE__*/ import_react.createContext(void 0);
function useClosePartCount() {
	const [closePartCount, setClosePartCount] = import_react.useState(0);
	return {
		register: useStableCallback(() => {
			setClosePartCount((count) => count + 1);
			return () => setClosePartCount((count) => count - 1);
		}),
		hasClosePart: closePartCount > 0
	};
}
// node_modules/@base-ui/react/popover/popup/PopoverPopup.mjs
/**
* A container for the popover contents.
* Renders a `<div>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
var PopoverPopup = /*#__PURE__*/ import_react.forwardRef(function PopoverPopup(componentProps, forwardedRef) {
	const { render, className, style, initialFocus, finalFocus, id: idProp, ...elementProps } = componentProps;
	const store = usePopoverRootContext();
	const positioner = usePopoverPositionerContext();
	const insideToolbar = useToolbarRootContext(true) != null;
	const { register: registerClosePart, hasClosePart } = useClosePartCount();
	const open = store.useState("open");
	const openMethod = store.useState("openMethod");
	const instantType = store.useState("instantType");
	const transitionStatus = store.useState("transitionStatus");
	const popupProps = store.useState("popupProps");
	const titleId = store.useState("titleElementId");
	const descriptionId = store.useState("descriptionElementId");
	const modal = store.useState("modal");
	const mounted = store.useState("mounted");
	const openReason = store.useState("openChangeReason");
	const activeTriggerElement = store.useState("activeTriggerElement");
	const defaultPopupId = store.useState("defaultPopupId");
	const disabled = store.useState("disabled");
	const openOnHover = store.useState("openOnHover");
	const closeDelay = store.useState("closeDelay");
	useOpenChangeComplete({
		open,
		ref: store.context.popupRef,
		onComplete() {
			if (open) store.context.onOpenChangeComplete?.(true);
		}
	});
	useHoverPopupInteraction(store, {
		enabled: openOnHover && !disabled,
		closeDelay
	});
	const resolvedInitialFocus = initialFocus === void 0 ? createDefaultInitialFocus(store.context.popupRef) : initialFocus;
	const focusManagerModal = modal !== false && hasClosePart;
	store.useSyncedValue("focusManagerModal", focusManagerModal);
	const setPopupElement = store.useStateSetter("popupElement");
	const element = useRenderElement("div", componentProps, {
		state: {
			open,
			side: positioner.side,
			align: positioner.align,
			instant: instantType,
			transitionStatus
		},
		ref: [
			forwardedRef,
			store.context.popupRef,
			setPopupElement
		],
		props: [
			popupProps,
			{
				id: idProp ?? defaultPopupId,
				role: "dialog",
				...FOCUSABLE_POPUP_PROPS,
				"aria-labelledby": titleId,
				"aria-describedby": descriptionId,
				onKeyDown(event) {
					if (insideToolbar && COMPOSITE_KEYS.has(event.key)) event.stopPropagation();
				}
			},
			getDisabledMountTransitionStyles(transitionStatus),
			elementProps
		],
		stateAttributesMapping: popupTransitionStateMapping
	});
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FloatingFocusManager, {
		store,
		openInteractionType: openMethod,
		modal: focusManagerModal,
		disabled: !mounted || openReason === "trigger-hover",
		initialFocus: resolvedInitialFocus,
		returnFocus: finalFocus,
		restoreFocus: "popup",
		getInsideElements: () => [store.context.beforeTriggerFocusGuardRef.current],
		previousFocusableElement: isHTMLElement(activeTriggerElement) ? activeTriggerElement : void 0,
		nextFocusableElement: store.context.triggerFocusTargetRef,
		beforeContentFocusGuardRef: store.context.beforeContentFocusGuardRef,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ClosePartContext.Provider, {
			value: registerClosePart,
			children: element
		})
	});
});
// node_modules/@base-ui/react/popover/title/PopoverTitle.mjs
/**
* A heading that labels the popover.
* Renders an `<h2>` element.
*
* Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
*/
var PopoverTitle = /*#__PURE__*/ import_react.forwardRef(function PopoverTitle(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	return useRenderElement("h2", componentProps, {
		ref: forwardedRef,
		props: [{ id: useRegisteredLabelId(componentProps, useStoreIdSetter(usePopoverRootContext(), "titleElementId")) }, elementProps]
	});
});
// node_modules/@base-ui/react/progress/root/ProgressRootContext.mjs
/**
* @internal
*/
var ProgressRootContext = /*#__PURE__*/ import_react.createContext(void 0);
function useProgressRootContext() {
	const context = import_react.useContext(ProgressRootContext);
	if (context === void 0) throw new Error(formatErrorMessage(51));
	return context;
}
// node_modules/@base-ui/react/progress/root/ProgressRootDataAttributes.mjs
/**
* Present when the progress has completed.
*/
var complete = "data-complete";
/**
* Present when the progress is in indeterminate state.
*/
var indeterminate = "data-indeterminate";
/**
* Present while the progress is progressing.
*/
var progressing = "data-progressing";
// node_modules/@base-ui/react/progress/root/stateAttributesMapping.mjs
var progressStateAttributesMapping = { status(value) {
	if (value === "progressing") return { [progressing]: "" };
	if (value === "complete") return { [complete]: "" };
	if (value === "indeterminate") return { [indeterminate]: "" };
	return null;
} };
// node_modules/@base-ui/react/progress/root/ProgressRoot.mjs
/**
* Groups all parts of the progress bar and provides the task completion status to screen readers.
* Renders a `<div>` element.
*
* Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
*/
var ProgressRoot = /*#__PURE__*/ import_react.forwardRef(function ProgressRoot(componentProps, forwardedRef) {
	const { format, getAriaValueText, locale, max = 100, min = 0, value, render, className, children, style, ...elementProps } = componentProps;
	const [labelId, setLabelId] = import_react.useState();
	const formatLocale = useFormatLocale(locale);
	let status = "indeterminate";
	let percentageValue = null;
	let clampedValue = null;
	let formattedValue = "";
	let defaultAriaValueText = "indeterminate progress";
	if (value != null && Number.isFinite(value)) {
		const rawPercentage = valueToPercent(value, min, max);
		percentageValue = clamp(Number.isNaN(rawPercentage) ? 0 : rawPercentage, 0, 100);
		clampedValue = clamp(value, min, max);
		status = clampedValue === max ? "complete" : "progressing";
		formattedValue = formatRangeValue(clampedValue, percentageValue, formatLocale, format);
		defaultAriaValueText = formattedValue;
	}
	const state = import_react.useMemo(() => ({ status }), [status]);
	const defaultProps = {
		"aria-labelledby": labelId,
		"aria-valuemax": max,
		"aria-valuemin": min,
		"aria-valuenow": clampedValue ?? void 0,
		"aria-valuetext": getAriaValueText ? getAriaValueText(formattedValue, value) : defaultAriaValueText,
		role: "progressbar",
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [children, /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {
			role: "presentation",
			style: visuallyHidden,
			children: "x"
		})] })
	};
	const contextValue = import_react.useMemo(() => ({
		clampedValue,
		format,
		locale,
		percentageValue,
		setLabelId,
		state,
		value
	}), [
		clampedValue,
		format,
		locale,
		percentageValue,
		setLabelId,
		state,
		value
	]);
	const element = useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: [defaultProps, elementProps],
		stateAttributesMapping: progressStateAttributesMapping
	});
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ProgressRootContext.Provider, {
		value: contextValue,
		children: element
	});
});
// node_modules/@base-ui/react/progress/track/ProgressTrack.mjs
/**
* Contains the progress bar indicator.
* Renders a `<div>` element.
*
* Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
*/
var ProgressTrack = /*#__PURE__*/ import_react.forwardRef(function ProgressTrack(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { state } = useProgressRootContext();
	return useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: elementProps,
		stateAttributesMapping: progressStateAttributesMapping
	});
});
// node_modules/@base-ui/react/progress/indicator/ProgressIndicator.mjs
/**
* Visualizes the completion status of the task.
* Renders a `<div>` element.
*
* Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
*/
var ProgressIndicator = /*#__PURE__*/ import_react.forwardRef(function ProgressIndicator(componentProps, forwardedRef) {
	const { render, className, style, ...elementProps } = componentProps;
	const { percentageValue, state } = useProgressRootContext();
	return useRenderElement("div", componentProps, {
		state,
		ref: forwardedRef,
		props: [{ style: percentageValue == null ? {} : {
			insetInlineStart: 0,
			height: "inherit",
			width: `${percentageValue}%`
		} }, elementProps],
		stateAttributesMapping: progressStateAttributesMapping
	});
});
// node_modules/@base-ui/react/progress/value/ProgressValue.mjs
/**
* A text element displaying the current value.
* Renders a `<span>` element.
*
* Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
*/
var ProgressValue = /*#__PURE__*/ import_react.forwardRef(function ProgressValue(componentProps, forwardedRef) {
	const { className, render, children, style, ...elementProps } = componentProps;
	const { clampedValue, format, locale, percentageValue, value, state } = useProgressRootContext();
	const formattedValue = formatRangeValue(clampedValue, percentageValue, useFormatLocale(locale), format);
	const indeterminate = state.status === "indeterminate";
	return useRenderElement("span", componentProps, {
		state,
		ref: forwardedRef,
		props: [{
			"aria-hidden": true,
			children: typeof children === "function" ? children(indeterminate ? "indeterminate" : formattedValue, value) : indeterminate ? null : formattedValue
		}, elementProps],
		stateAttributesMapping: progressStateAttributesMapping
	});
});
// node_modules/@base-ui/react/progress/label/ProgressLabel.mjs
/**
* An accessible label for the progress bar.
* Renders a `<span>` element.
*
* Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
*/
var ProgressLabel = /*#__PURE__*/ import_react.forwardRef(function ProgressLabel(componentProps, forwardedRef) {
	const { render, className, style, id: idProp, ...elementProps } = componentProps;
	const { setLabelId, state } = useProgressRootContext();
	return useRenderElement("span", componentProps, {
		state,
		ref: forwardedRef,
		props: [{
			id: useRegisteredLabelId(componentProps, setLabelId),
			role: "presentation"
		}, elementProps],
		stateAttributesMapping: progressStateAttributesMapping
	});
});
// node_modules/@base-ui/react/toggle-group/ToggleGroupContext.mjs
var ToggleGroupContext = /*#__PURE__*/ import_react.createContext(void 0);
function useToggleGroupContext() {
	return import_react.useContext(ToggleGroupContext);
}
// node_modules/@base-ui/react/toggle/Toggle.mjs
/**
* A two-state button that can be on or off.
* Renders a `<button>` element.
*
* Documentation: [Base UI Toggle](https://base-ui.com/react/components/toggle)
*/
var Toggle = /*#__PURE__*/ import_react.forwardRef(function Toggle(componentProps, forwardedRef) {
	const { className, defaultPressed = false, disabled: disabledProp = false, form, onPressedChange, pressed: pressedProp, render, type, value: valueProp, nativeButton = true, style, ...elementProps } = componentProps;
	const value = useBaseUiId(valueProp || void 0);
	const groupContext = useToggleGroupContext();
	const disabled = (disabledProp || groupContext?.disabled) ?? false;
	const [pressed, setPressedState] = useControlled({
		controlled: groupContext ? value !== void 0 && groupContext.value?.includes(value) === true : pressedProp,
		default: defaultPressed,
		name: "Toggle",
		state: "pressed"
	});
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		native: nativeButton
	});
	const state = {
		disabled,
		pressed
	};
	const refs = [buttonRef, forwardedRef];
	const props = [
		{
			"aria-pressed": pressed,
			onClick(event) {
				const nextPressed = !pressed;
				const details = createChangeEventDetails(none, event.nativeEvent);
				onPressedChange?.(nextPressed, details);
				if (details.isCanceled) return;
				if (value) groupContext?.setGroupValue?.(value, nextPressed, details);
				if (details.isCanceled) return;
				setPressedState(nextPressed);
			}
		},
		elementProps,
		getButtonProps
	];
	const element = useRenderElement("button", componentProps, {
		enabled: !groupContext,
		state,
		ref: refs,
		props
	});
	const itemMetadata = import_react.useMemo(() => ({
		disabled,
		focusableWhenDisabled: false
	}), [disabled]);
	if (groupContext) return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CompositeItem, {
		tag: "button",
		render,
		className,
		style,
		metadata: itemMetadata,
		state,
		refs,
		props
	});
	return element;
});
// node_modules/@base-ui/react/toolbar/group/ToolbarGroupContext.mjs
var ToolbarGroupContext = /*#__PURE__*/ import_react.createContext(void 0);
function useToolbarGroupContext() {
	return import_react.useContext(ToolbarGroupContext);
}
// node_modules/@base-ui/react/toggle-group/ToggleGroup.mjs
/**
* Provides a shared state to a series of toggle buttons.
*
* Documentation: [Base UI Toggle Group](https://base-ui.com/react/components/toggle-group)
*/
var ToggleGroup = /*#__PURE__*/ import_react.forwardRef(function ToggleGroup(componentProps, forwardedRef) {
	const { defaultValue: defaultValueProp, disabled: disabledProp = false, loopFocus = true, onValueChange, orientation = "horizontal", multiple = false, value: valueProp, className, render, style, ...elementProps } = componentProps;
	const toolbarContext = useToolbarRootContext(true);
	const toolbarGroupContext = useToolbarGroupContext();
	const isValueInitialized = valueProp !== void 0 || defaultValueProp !== void 0;
	const disabled = toolbarContext?.disabled || toolbarGroupContext?.disabled || disabledProp;
	const [groupValue, setValueState] = useControlled({
		controlled: valueProp,
		default: defaultValueProp ?? EMPTY_ARRAY,
		name: "ToggleGroup",
		state: "value"
	});
	const setGroupValue = useStableCallback((newValue, nextPressed, eventDetails) => {
		let newGroupValue;
		if (multiple) {
			newGroupValue = groupValue.slice();
			if (nextPressed) newGroupValue.push(newValue);
			else newGroupValue.splice(groupValue.indexOf(newValue), 1);
		} else newGroupValue = nextPressed ? [newValue] : [];
		onValueChange?.(newGroupValue, eventDetails);
		if (eventDetails.isCanceled) return;
		setValueState(newGroupValue);
	});
	const state = {
		disabled,
		multiple,
		orientation
	};
	const contextValue = import_react.useMemo(() => ({
		disabled,
		setGroupValue,
		value: groupValue,
		isValueInitialized
	}), [
		disabled,
		setGroupValue,
		groupValue,
		isValueInitialized
	]);
	const defaultProps = { role: "group" };
	const element = useRenderElement("div", componentProps, {
		enabled: Boolean(toolbarContext),
		state,
		ref: forwardedRef,
		props: [defaultProps, elementProps]
	});
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ToggleGroupContext.Provider, {
		value: contextValue,
		children: toolbarContext ? element : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CompositeRoot, {
			render,
			className,
			style,
			state,
			refs: [forwardedRef],
			props: [defaultProps, elementProps],
			loopFocus,
			enableHomeAndEndKeys: true,
			orientation
		})
	});
});
export { ComboboxTrigger as A, useRender as B, ComboboxItem as C, ComboboxList as D, ComboboxPortal as E, offset as F, require_react as G, require_react_dom as H, shift as I, size as L, flip as M, hide$2 as N, ComboboxClear as O, limitShift as P, useFloating as R, ComboboxEmpty as S, ComboboxPositioner as T, require_with_selector as U, mergeProps as V, require_jsx_runtime as W, MenuPortal as _, ProgressIndicator as a, ComboboxItemIndicator as b, PopoverTitle as c, PopoverPortal as d, PopoverTrigger as f, MenuPositioner as g, MenuRoot as h, ProgressValue as i, arrow$3 as j, ComboboxInput as k, PopoverPopup as l, MenuTrigger as m, Toggle as n, ProgressTrack as o, PopoverRoot as p, ProgressLabel as r, ProgressRoot as s, ToggleGroup as t, PopoverPositioner as u, MenuPopup as v, ComboboxPopup as w, ComboboxRoot as x, MenuItem as y, autoUpdate as z };
