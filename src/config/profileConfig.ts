import type { ProfileConfig } from "../types/profileConfig";

export const profileConfig: ProfileConfig = {
	// 头像（本地图片，src 目录下的相对路径）
	avatar: "assets/images/avatar.webp",

	// 名字
	name: "Quincy",

	// 个人签名
	bio: "AI质检员，上班摸鱼，下班碎碎念 🧃\n分享有趣 ✨ 吐槽社会 🗯️ 顺手丢信息差和资源 📦\n欢迎聊天，不保证正经 😌",

	// 链接配置
	// 已预装的图标集：fa7-brands，fa7-regular，fa7-solid，material-symbols，simple-icons
	// 访问 https://icones.js.org/ 获取图标代码
	links: [
		{
			name: "X",
			icon: "fa7-brands:x-twitter",
			url: "https://x.com/XDniwei",
			showName: false,
		},
		{
			name: "YouTube",
			icon: "fa7-brands:youtube",
			url: "https://www.youtube.com/@QUINCY昆西",
			showName: false,
		},
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/Quincy6656",
			showName: false,
		},
		{
			name: "RSS",
			icon: "fa7-solid:rss",
			url: "/rss/",
			showName: false,
		},
	],
};
