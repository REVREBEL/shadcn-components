import { t as __commonJSMin } from "../_runtime.mjs";
import { G as require_react } from "./@base-ui/react+[...].mjs";
// node_modules/@tabler/icons-react/dist/cjs/tabler-icons-react.cjs
/**
* @license @tabler/icons-react v3.61.0 - MIT
*
* This source code is licensed under the MIT license.
* See the LICENSE file in the root directory of this source tree.
*/
var require_tabler_icons_react = /* @__PURE__ */ __commonJSMin(((exports) => {
	var react = require_react();
	var defaultAttributes = {
		outline: {
			xmlns: "http://www.w3.org/2000/svg",
			width: 24,
			height: 24,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2,
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		filled: {
			xmlns: "http://www.w3.org/2000/svg",
			width: 24,
			height: 24,
			viewBox: "0 0 24 24",
			fill: "currentColor",
			stroke: "none"
		}
	};
	var createReactComponent = (type, iconName, iconNamePascal, iconNode) => {
		const Component = react.forwardRef(({ color = "currentColor", size = 24, stroke = 2, title, className, children, ...rest }, ref) => react.createElement("svg", {
			ref,
			...defaultAttributes[type],
			width: size,
			height: size,
			color: color === "currentColor" ? void 0 : color,
			className: [
				`tabler-icon`,
				`tabler-icon-${iconName}`,
				className
			].filter(Boolean).join(" "),
			...type === "filled" ? { fill: color } : {
				strokeWidth: stroke,
				stroke: color
			},
			...rest
		}, [
			title && react.createElement("title", { key: "svg-title" }, title),
			...iconNode.map(([tag, attrs]) => react.createElement(tag, attrs)),
			...Array.isArray(children) ? children : [children]
		]));
		Component.displayName = `${iconNamePascal}`;
		return Component;
	};
	var IconAdjustmentsHorizontal = /* @__PURE__ */ createReactComponent("outline", "adjustments-horizontal", "AdjustmentsHorizontal", [
		["path", {
			"d": "M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
			"key": "svg-0"
		}],
		["path", {
			"d": "M4 6l8 0",
			"key": "svg-1"
		}],
		["path", {
			"d": "M16 6l4 0",
			"key": "svg-2"
		}],
		["path", {
			"d": "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
			"key": "svg-3"
		}],
		["path", {
			"d": "M4 12l2 0",
			"key": "svg-4"
		}],
		["path", {
			"d": "M10 12l10 0",
			"key": "svg-5"
		}],
		["path", {
			"d": "M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
			"key": "svg-6"
		}],
		["path", {
			"d": "M4 18l11 0",
			"key": "svg-7"
		}],
		["path", {
			"d": "M19 18l1 0",
			"key": "svg-8"
		}]
	]);
	var IconAlertTriangle = /* @__PURE__ */ createReactComponent("outline", "alert-triangle", "AlertTriangle", [
		["path", {
			"d": "M12 9v4",
			"key": "svg-0"
		}],
		["path", {
			"d": "M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0",
			"key": "svg-1"
		}],
		["path", {
			"d": "M12 16h.01",
			"key": "svg-2"
		}]
	]);
	var IconAperture = /* @__PURE__ */ createReactComponent("outline", "aperture", "Aperture", [
		["path", {
			"d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
			"key": "svg-0"
		}],
		["path", {
			"d": "M3.6 15h10.55",
			"key": "svg-1"
		}],
		["path", {
			"d": "M6.551 4.938l3.26 10.034",
			"key": "svg-2"
		}],
		["path", {
			"d": "M17.032 4.636l-8.535 6.201",
			"key": "svg-3"
		}],
		["path", {
			"d": "M20.559 14.51l-8.535 -6.201",
			"key": "svg-4"
		}],
		["path", {
			"d": "M12.257 20.916l3.261 -10.034",
			"key": "svg-5"
		}]
	]);
	var IconArrowRight = /* @__PURE__ */ createReactComponent("outline", "arrow-right", "ArrowRight", [
		["path", {
			"d": "M5 12l14 0",
			"key": "svg-0"
		}],
		["path", {
			"d": "M13 18l6 -6",
			"key": "svg-1"
		}],
		["path", {
			"d": "M13 6l6 6",
			"key": "svg-2"
		}]
	]);
	var IconBell = /* @__PURE__ */ createReactComponent("outline", "bell", "Bell", [["path", {
		"d": "M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6",
		"key": "svg-0"
	}], ["path", {
		"d": "M9 17v1a3 3 0 0 0 6 0v-1",
		"key": "svg-1"
	}]]);
	var IconBolt = /* @__PURE__ */ createReactComponent("outline", "bolt", "Bolt", [["path", {
		"d": "M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11",
		"key": "svg-0"
	}]]);
	var IconBox = /* @__PURE__ */ createReactComponent("outline", "box", "Box", [
		["path", {
			"d": "M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5",
			"key": "svg-0"
		}],
		["path", {
			"d": "M12 12l8 -4.5",
			"key": "svg-1"
		}],
		["path", {
			"d": "M12 12l0 9",
			"key": "svg-2"
		}],
		["path", {
			"d": "M12 12l-8 -4.5",
			"key": "svg-3"
		}]
	]);
	var IconCamera = /* @__PURE__ */ createReactComponent("outline", "camera", "Camera", [["path", {
		"d": "M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2",
		"key": "svg-0"
	}], ["path", {
		"d": "M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0",
		"key": "svg-1"
	}]]);
	var IconCheck = /* @__PURE__ */ createReactComponent("outline", "check", "Check", [["path", {
		"d": "M5 12l5 5l10 -10",
		"key": "svg-0"
	}]]);
	var IconChevronDown = /* @__PURE__ */ createReactComponent("outline", "chevron-down", "ChevronDown", [["path", {
		"d": "M6 9l6 6l6 -6",
		"key": "svg-0"
	}]]);
	var IconChevronLeft = /* @__PURE__ */ createReactComponent("outline", "chevron-left", "ChevronLeft", [["path", {
		"d": "M15 6l-6 6l6 6",
		"key": "svg-0"
	}]]);
	var IconChevronRight = /* @__PURE__ */ createReactComponent("outline", "chevron-right", "ChevronRight", [["path", {
		"d": "M9 6l6 6l-6 6",
		"key": "svg-0"
	}]]);
	var IconChevronUp = /* @__PURE__ */ createReactComponent("outline", "chevron-up", "ChevronUp", [["path", {
		"d": "M6 15l6 -6l6 6",
		"key": "svg-0"
	}]]);
	var IconChevronsLeft = /* @__PURE__ */ createReactComponent("outline", "chevrons-left", "ChevronsLeft", [["path", {
		"d": "M11 7l-5 5l5 5",
		"key": "svg-0"
	}], ["path", {
		"d": "M17 7l-5 5l5 5",
		"key": "svg-1"
	}]]);
	var IconChevronsRight = /* @__PURE__ */ createReactComponent("outline", "chevrons-right", "ChevronsRight", [["path", {
		"d": "M7 7l5 5l-5 5",
		"key": "svg-0"
	}], ["path", {
		"d": "M13 7l5 5l-5 5",
		"key": "svg-1"
	}]]);
	var IconCircle = /* @__PURE__ */ createReactComponent("outline", "circle", "Circle", [["path", {
		"d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
		"key": "svg-0"
	}]]);
	var IconCompass = /* @__PURE__ */ createReactComponent("outline", "compass", "Compass", [
		["path", {
			"d": "M8 16l2 -6l6 -2l-2 6l-6 2",
			"key": "svg-0"
		}],
		["path", {
			"d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
			"key": "svg-1"
		}],
		["path", {
			"d": "M12 3l0 2",
			"key": "svg-2"
		}],
		["path", {
			"d": "M12 19l0 2",
			"key": "svg-3"
		}],
		["path", {
			"d": "M3 12l2 0",
			"key": "svg-4"
		}],
		["path", {
			"d": "M19 12l2 0",
			"key": "svg-5"
		}]
	]);
	var IconCopyPlus = /* @__PURE__ */ createReactComponent("outline", "copy-plus", "CopyPlus", [
		["path", {
			"d": "M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666",
			"key": "svg-0"
		}],
		["path", {
			"d": "M4.012 16.737a2 2 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1",
			"key": "svg-1"
		}],
		["path", {
			"d": "M11 14h6",
			"key": "svg-2"
		}],
		["path", {
			"d": "M14 11v6",
			"key": "svg-3"
		}]
	]);
	var IconCopy = /* @__PURE__ */ createReactComponent("outline", "copy", "Copy", [["path", {
		"d": "M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666",
		"key": "svg-0"
	}], ["path", {
		"d": "M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1",
		"key": "svg-1"
	}]]);
	var IconDeviceDesktop = /* @__PURE__ */ createReactComponent("outline", "device-desktop", "DeviceDesktop", [
		["path", {
			"d": "M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10",
			"key": "svg-0"
		}],
		["path", {
			"d": "M7 20h10",
			"key": "svg-1"
		}],
		["path", {
			"d": "M9 16v4",
			"key": "svg-2"
		}],
		["path", {
			"d": "M15 16v4",
			"key": "svg-3"
		}]
	]);
	var IconDeviceMobile = /* @__PURE__ */ createReactComponent("outline", "device-mobile", "DeviceMobile", [
		["path", {
			"d": "M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14",
			"key": "svg-0"
		}],
		["path", {
			"d": "M11 4h2",
			"key": "svg-1"
		}],
		["path", {
			"d": "M12 17v.01",
			"key": "svg-2"
		}]
	]);
	var IconDeviceTablet = /* @__PURE__ */ createReactComponent("outline", "device-tablet", "DeviceTablet", [["path", {
		"d": "M5 4a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1v-16",
		"key": "svg-0"
	}], ["path", {
		"d": "M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0",
		"key": "svg-1"
	}]]);
	var IconDiamond = /* @__PURE__ */ createReactComponent("outline", "diamond", "Diamond", [["path", {
		"d": "M6 5h12l3 5l-8.5 9.5a.7 .7 0 0 1 -1 0l-8.5 -9.5l3 -5",
		"key": "svg-0"
	}], ["path", {
		"d": "M10 12l-2 -2.2l.6 -1",
		"key": "svg-1"
	}]]);
	var IconDownload = /* @__PURE__ */ createReactComponent("outline", "download", "Download", [
		["path", {
			"d": "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2",
			"key": "svg-0"
		}],
		["path", {
			"d": "M7 11l5 5l5 -5",
			"key": "svg-1"
		}],
		["path", {
			"d": "M12 4l0 12",
			"key": "svg-2"
		}]
	]);
	var IconEye = /* @__PURE__ */ createReactComponent("outline", "eye", "Eye", [["path", {
		"d": "M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0",
		"key": "svg-0"
	}], ["path", {
		"d": "M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6",
		"key": "svg-1"
	}]]);
	var IconFeather = /* @__PURE__ */ createReactComponent("outline", "feather", "Feather", [["path", {
		"d": "M4 20l10 -10m0 -5v5h5m-9 -1v5h5m-9 -1v5h5m-5 -5l4 -4l4 -4",
		"key": "svg-0"
	}], ["path", {
		"d": "M19 10c.638 -.636 1 -1.515 1 -2.486a3.515 3.515 0 0 0 -3.517 -3.514c-.97 0 -1.847 .367 -2.483 1m-3 13l4 -4l4 -4",
		"key": "svg-1"
	}]]);
	var IconFolderOpen = /* @__PURE__ */ createReactComponent("outline", "folder-open", "FolderOpen", [["path", {
		"d": "M5 19l2.757 -7.351a1 1 0 0 1 .936 -.649h12.307a1 1 0 0 1 .986 1.164l-.996 5.211a2 2 0 0 1 -1.964 1.625h-14.026a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v2",
		"key": "svg-0"
	}]]);
	var IconFrame = /* @__PURE__ */ createReactComponent("outline", "frame", "Frame", [
		["path", {
			"d": "M4 7l16 0",
			"key": "svg-0"
		}],
		["path", {
			"d": "M4 17l16 0",
			"key": "svg-1"
		}],
		["path", {
			"d": "M7 4l0 16",
			"key": "svg-2"
		}],
		["path", {
			"d": "M17 4l0 16",
			"key": "svg-3"
		}]
	]);
	var IconGrid3x3 = /* @__PURE__ */ createReactComponent("outline", "grid-3x3", "Grid3x3", [
		["path", {
			"d": "M3 8h18",
			"key": "svg-0"
		}],
		["path", {
			"d": "M3 16h18",
			"key": "svg-1"
		}],
		["path", {
			"d": "M8 3v18",
			"key": "svg-2"
		}],
		["path", {
			"d": "M16 3v18",
			"key": "svg-3"
		}]
	]);
	var IconHeart = /* @__PURE__ */ createReactComponent("outline", "heart", "Heart", [["path", {
		"d": "M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572",
		"key": "svg-0"
	}]]);
	var IconHexagon = /* @__PURE__ */ createReactComponent("outline", "hexagon", "Hexagon", [["path", {
		"d": "M19.875 6.27a2.225 2.225 0 0 1 1.125 1.948v7.284c0 .809 -.443 1.555 -1.158 1.948l-6.75 4.27a2.269 2.269 0 0 1 -2.184 0l-6.75 -4.27a2.225 2.225 0 0 1 -1.158 -1.948v-7.285c0 -.809 .443 -1.554 1.158 -1.947l6.75 -3.98a2.33 2.33 0 0 1 2.25 0l6.75 3.98h-.033",
		"key": "svg-0"
	}]]);
	var IconInbox = /* @__PURE__ */ createReactComponent("outline", "inbox", "Inbox", [["path", {
		"d": "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12",
		"key": "svg-0"
	}], ["path", {
		"d": "M4 13h3l3 3h4l3 -3h3",
		"key": "svg-1"
	}]]);
	var IconLayoutColumns = /* @__PURE__ */ createReactComponent("outline", "layout-columns", "LayoutColumns", [["path", {
		"d": "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12",
		"key": "svg-0"
	}], ["path", {
		"d": "M12 4l0 16",
		"key": "svg-1"
	}]]);
	var IconLayoutGrid = /* @__PURE__ */ createReactComponent("outline", "layout-grid", "LayoutGrid", [
		["path", {
			"d": "M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4",
			"key": "svg-0"
		}],
		["path", {
			"d": "M14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4",
			"key": "svg-1"
		}],
		["path", {
			"d": "M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4",
			"key": "svg-2"
		}],
		["path", {
			"d": "M14 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4",
			"key": "svg-3"
		}]
	]);
	var IconLayoutRows = /* @__PURE__ */ createReactComponent("outline", "layout-rows", "LayoutRows", [["path", {
		"d": "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12",
		"key": "svg-0"
	}], ["path", {
		"d": "M4 12l16 0",
		"key": "svg-1"
	}]]);
	var IconLayoutSidebar = /* @__PURE__ */ createReactComponent("outline", "layout-sidebar", "LayoutSidebar", [["path", {
		"d": "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12",
		"key": "svg-0"
	}], ["path", {
		"d": "M9 4l0 16",
		"key": "svg-1"
	}]]);
	var IconLeaf = /* @__PURE__ */ createReactComponent("outline", "leaf", "Leaf", [["path", {
		"d": "M5 21c.5 -4.5 2.5 -8 7 -10",
		"key": "svg-0"
	}], ["path", {
		"d": "M9 18c6.218 0 10.5 -3.288 11 -12v-2h-4.014c-9 0 -11.986 4 -12 9c0 1 0 3 2 5h3l.014 0",
		"key": "svg-1"
	}]]);
	var IconLibraryPhoto = /* @__PURE__ */ createReactComponent("outline", "library-photo", "LibraryPhoto", [
		["path", {
			"d": "M7 5.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666",
			"key": "svg-0"
		}],
		["path", {
			"d": "M4.012 7.26a2.005 2.005 0 0 0 -1.012 1.737v10c0 1.1 .9 2 2 2h10c.75 0 1.158 -.385 1.5 -1",
			"key": "svg-1"
		}],
		["path", {
			"d": "M17 7h.01",
			"key": "svg-2"
		}],
		["path", {
			"d": "M7 13l3.644 -3.644a1.21 1.21 0 0 1 1.712 0l3.644 3.644",
			"key": "svg-3"
		}],
		["path", {
			"d": "M15 12l1.644 -1.644a1.21 1.21 0 0 1 1.712 0l2.644 2.644",
			"key": "svg-4"
		}]
	]);
	var IconMail = /* @__PURE__ */ createReactComponent("outline", "mail", "Mail", [["path", {
		"d": "M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10",
		"key": "svg-0"
	}], ["path", {
		"d": "M3 7l9 6l9 -6",
		"key": "svg-1"
	}]]);
	var IconMinus = /* @__PURE__ */ createReactComponent("outline", "minus", "Minus", [["path", {
		"d": "M5 12l14 0",
		"key": "svg-0"
	}]]);
	var IconMoon = /* @__PURE__ */ createReactComponent("outline", "moon", "Moon", [["path", {
		"d": "M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008",
		"key": "svg-0"
	}]]);
	var IconMountain = /* @__PURE__ */ createReactComponent("outline", "mountain", "Mountain", [["path", {
		"d": "M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612",
		"key": "svg-0"
	}], ["path", {
		"d": "M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2",
		"key": "svg-1"
	}]]);
	var IconPackage = /* @__PURE__ */ createReactComponent("outline", "package", "Package", [
		["path", {
			"d": "M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5",
			"key": "svg-0"
		}],
		["path", {
			"d": "M12 12l8 -4.5",
			"key": "svg-1"
		}],
		["path", {
			"d": "M12 12l0 9",
			"key": "svg-2"
		}],
		["path", {
			"d": "M12 12l-8 -4.5",
			"key": "svg-3"
		}],
		["path", {
			"d": "M16 5.25l-8 4.5",
			"key": "svg-4"
		}]
	]);
	var IconPalette = /* @__PURE__ */ createReactComponent("outline", "palette", "Palette", [
		["path", {
			"d": "M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25",
			"key": "svg-0"
		}],
		["path", {
			"d": "M7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
			"key": "svg-1"
		}],
		["path", {
			"d": "M11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
			"key": "svg-2"
		}],
		["path", {
			"d": "M15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
			"key": "svg-3"
		}]
	]);
	var IconPhotoPlus = /* @__PURE__ */ createReactComponent("outline", "photo-plus", "PhotoPlus", [
		["path", {
			"d": "M15 8h.01",
			"key": "svg-0"
		}],
		["path", {
			"d": "M12.5 21h-6.5a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v6.5",
			"key": "svg-1"
		}],
		["path", {
			"d": "M3 16l5 -5c.928 -.893 2.072 -.893 3 0l4 4",
			"key": "svg-2"
		}],
		["path", {
			"d": "M14 14l1 -1c.67 -.644 1.45 -.824 2.182 -.54",
			"key": "svg-3"
		}],
		["path", {
			"d": "M16 19h6",
			"key": "svg-4"
		}],
		["path", {
			"d": "M19 16v6",
			"key": "svg-5"
		}]
	]);
	var IconPhoto = /* @__PURE__ */ createReactComponent("outline", "photo", "Photo", [
		["path", {
			"d": "M15 8h.01",
			"key": "svg-0"
		}],
		["path", {
			"d": "M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12",
			"key": "svg-1"
		}],
		["path", {
			"d": "M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5",
			"key": "svg-2"
		}],
		["path", {
			"d": "M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3",
			"key": "svg-3"
		}]
	]);
	var IconPlus = /* @__PURE__ */ createReactComponent("outline", "plus", "Plus", [["path", {
		"d": "M12 5l0 14",
		"key": "svg-0"
	}], ["path", {
		"d": "M5 12l14 0",
		"key": "svg-1"
	}]]);
	var IconPointer = /* @__PURE__ */ createReactComponent("outline", "pointer", "Pointer", [["path", {
		"d": "M7.904 17.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047 -1.047a1.067 1.067 0 0 0 0 -1.509l-4.907 -4.907l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563",
		"key": "svg-0"
	}]]);
	var IconRosetteDiscountCheck = /* @__PURE__ */ createReactComponent("outline", "rosette-discount-check", "RosetteDiscountCheck", [["path", {
		"d": "M5 7.2a2.2 2.2 0 0 1 2.2 -2.2h1a2.2 2.2 0 0 0 1.55 -.64l.7 -.7a2.2 2.2 0 0 1 3.12 0l.7 .7c.412 .41 .97 .64 1.55 .64h1a2.2 2.2 0 0 1 2.2 2.2v1c0 .58 .23 1.138 .64 1.55l.7 .7a2.2 2.2 0 0 1 0 3.12l-.7 .7a2.2 2.2 0 0 0 -.64 1.55v1a2.2 2.2 0 0 1 -2.2 2.2h-1a2.2 2.2 0 0 0 -1.55 .64l-.7 .7a2.2 2.2 0 0 1 -3.12 0l-.7 -.7a2.2 2.2 0 0 0 -1.55 -.64h-1a2.2 2.2 0 0 1 -2.2 -2.2v-1a2.2 2.2 0 0 0 -.64 -1.55l-.7 -.7a2.2 2.2 0 0 1 0 -3.12l.7 -.7a2.2 2.2 0 0 0 .64 -1.55v-1",
		"key": "svg-0"
	}], ["path", {
		"d": "M9 12l2 2l4 -4",
		"key": "svg-1"
	}]]);
	var IconSearch = /* @__PURE__ */ createReactComponent("outline", "search", "Search", [["path", {
		"d": "M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0",
		"key": "svg-0"
	}], ["path", {
		"d": "M21 21l-6 -6",
		"key": "svg-1"
	}]]);
	var IconSeparatorHorizontal = /* @__PURE__ */ createReactComponent("outline", "separator-horizontal", "SeparatorHorizontal", [
		["path", {
			"d": "M4 12l16 0",
			"key": "svg-0"
		}],
		["path", {
			"d": "M8 8l4 -4l4 4",
			"key": "svg-1"
		}],
		["path", {
			"d": "M16 16l-4 4l-4 -4",
			"key": "svg-2"
		}]
	]);
	var IconSettings = /* @__PURE__ */ createReactComponent("outline", "settings", "Settings", [["path", {
		"d": "M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065",
		"key": "svg-0"
	}], ["path", {
		"d": "M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0",
		"key": "svg-1"
	}]]);
	var IconSparkles = /* @__PURE__ */ createReactComponent("outline", "sparkles", "Sparkles", [["path", {
		"d": "M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6",
		"key": "svg-0"
	}]]);
	var IconSquare = /* @__PURE__ */ createReactComponent("outline", "square", "Square", [["path", {
		"d": "M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14",
		"key": "svg-0"
	}]]);
	var IconStack2 = /* @__PURE__ */ createReactComponent("outline", "stack-2", "Stack2", [
		["path", {
			"d": "M12 4l-8 4l8 4l8 -4l-8 -4",
			"key": "svg-0"
		}],
		["path", {
			"d": "M4 12l8 4l8 -4",
			"key": "svg-1"
		}],
		["path", {
			"d": "M4 16l8 4l8 -4",
			"key": "svg-2"
		}]
	]);
	var IconStar = /* @__PURE__ */ createReactComponent("outline", "star", "Star", [["path", {
		"d": "M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245",
		"key": "svg-0"
	}]]);
	var IconSun = /* @__PURE__ */ createReactComponent("outline", "sun", "Sun", [["path", {
		"d": "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
		"key": "svg-0"
	}], ["path", {
		"d": "M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7",
		"key": "svg-1"
	}]]);
	var IconTrash = /* @__PURE__ */ createReactComponent("outline", "trash", "Trash", [
		["path", {
			"d": "M4 7l16 0",
			"key": "svg-0"
		}],
		["path", {
			"d": "M10 11l0 6",
			"key": "svg-1"
		}],
		["path", {
			"d": "M14 11l0 6",
			"key": "svg-2"
		}],
		["path", {
			"d": "M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12",
			"key": "svg-3"
		}],
		["path", {
			"d": "M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3",
			"key": "svg-4"
		}]
	]);
	var IconTypography = /* @__PURE__ */ createReactComponent("outline", "typography", "Typography", [
		["path", {
			"d": "M4 20l3 0",
			"key": "svg-0"
		}],
		["path", {
			"d": "M14 20l7 0",
			"key": "svg-1"
		}],
		["path", {
			"d": "M6.9 15l6.9 0",
			"key": "svg-2"
		}],
		["path", {
			"d": "M10.2 6.3l5.8 13.7",
			"key": "svg-3"
		}],
		["path", {
			"d": "M5 20l6 -16l2 0l7 16",
			"key": "svg-4"
		}]
	]);
	var IconUpload = /* @__PURE__ */ createReactComponent("outline", "upload", "Upload", [
		["path", {
			"d": "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2",
			"key": "svg-0"
		}],
		["path", {
			"d": "M7 9l5 -5l5 5",
			"key": "svg-1"
		}],
		["path", {
			"d": "M12 4l0 12",
			"key": "svg-2"
		}]
	]);
	var IconUserCircle = /* @__PURE__ */ createReactComponent("outline", "user-circle", "UserCircle", [
		["path", {
			"d": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
			"key": "svg-0"
		}],
		["path", {
			"d": "M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
			"key": "svg-1"
		}],
		["path", {
			"d": "M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855",
			"key": "svg-2"
		}]
	]);
	var IconUser = /* @__PURE__ */ createReactComponent("outline", "user", "User", [["path", {
		"d": "M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0",
		"key": "svg-0"
	}], ["path", {
		"d": "M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2",
		"key": "svg-1"
	}]]);
	var IconWand = /* @__PURE__ */ createReactComponent("outline", "wand", "Wand", [
		["path", {
			"d": "M6 21l15 -15l-3 -3l-15 15l3 3",
			"key": "svg-0"
		}],
		["path", {
			"d": "M15 6l3 3",
			"key": "svg-1"
		}],
		["path", {
			"d": "M9 3a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2",
			"key": "svg-2"
		}],
		["path", {
			"d": "M19 13a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2",
			"key": "svg-3"
		}]
	]);
	var IconX = /* @__PURE__ */ createReactComponent("outline", "x", "X", [["path", {
		"d": "M18 6l-12 12",
		"key": "svg-0"
	}], ["path", {
		"d": "M6 6l12 12",
		"key": "svg-1"
	}]]);
	exports.IconAdjustmentsHorizontal = IconAdjustmentsHorizontal;
	exports.IconAlertTriangle = IconAlertTriangle;
	exports.IconAperture = IconAperture;
	exports.IconArrowRight = IconArrowRight;
	exports.IconBell = IconBell;
	exports.IconBolt = IconBolt;
	exports.IconBox = IconBox;
	exports.IconCamera = IconCamera;
	exports.IconCheck = IconCheck;
	exports.IconChevronDown = IconChevronDown;
	exports.IconChevronLeft = IconChevronLeft;
	exports.IconChevronRight = IconChevronRight;
	exports.IconChevronUp = IconChevronUp;
	exports.IconChevronsLeft = IconChevronsLeft;
	exports.IconChevronsRight = IconChevronsRight;
	exports.IconCircle = IconCircle;
	exports.IconCompass = IconCompass;
	exports.IconCopy = IconCopy;
	exports.IconCopyPlus = IconCopyPlus;
	exports.IconDeviceDesktop = IconDeviceDesktop;
	exports.IconDeviceMobile = IconDeviceMobile;
	exports.IconDeviceTablet = IconDeviceTablet;
	exports.IconDiamond = IconDiamond;
	exports.IconDownload = IconDownload;
	exports.IconEye = IconEye;
	exports.IconFeather = IconFeather;
	exports.IconFolderOpen = IconFolderOpen;
	exports.IconFrame = IconFrame;
	exports.IconGrid3x3 = IconGrid3x3;
	exports.IconHeart = IconHeart;
	exports.IconHexagon = IconHexagon;
	exports.IconInbox = IconInbox;
	exports.IconLayoutColumns = IconLayoutColumns;
	exports.IconLayoutGrid = IconLayoutGrid;
	exports.IconLayoutRows = IconLayoutRows;
	exports.IconLayoutSidebar = IconLayoutSidebar;
	exports.IconLeaf = IconLeaf;
	exports.IconLibraryPhoto = IconLibraryPhoto;
	exports.IconMail = IconMail;
	exports.IconMinus = IconMinus;
	exports.IconMoon = IconMoon;
	exports.IconMountain = IconMountain;
	exports.IconPackage = IconPackage;
	exports.IconPalette = IconPalette;
	exports.IconPhoto = IconPhoto;
	exports.IconPhotoPlus = IconPhotoPlus;
	exports.IconPlus = IconPlus;
	exports.IconPointer = IconPointer;
	exports.IconRosetteDiscountCheck = IconRosetteDiscountCheck;
	exports.IconSearch = IconSearch;
	exports.IconSeparatorHorizontal = IconSeparatorHorizontal;
	exports.IconSettings = IconSettings;
	exports.IconSparkles = IconSparkles;
	exports.IconSquare = IconSquare;
	exports.IconStack2 = IconStack2;
	exports.IconStar = IconStar;
	exports.IconSun = IconSun;
	exports.IconTrash = IconTrash;
	exports.IconTypography = IconTypography;
	exports.IconUpload = IconUpload;
	exports.IconUser = IconUser;
	exports.IconUserCircle = IconUserCircle;
	exports.IconWand = IconWand;
	exports.IconX = IconX;
}));
export { require_tabler_icons_react as t };
