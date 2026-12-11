export const themeFn = (theme: boolean) => {
	const imgObjConfig = {
		home: theme
			? '/asset/image/side/home-b.png'
			: '/asset/image/side/home-g.png',
		statistics: theme
			? '/asset/image/side/tongji-b.png'
			: '/asset/image/side/tongji-g.png',
		comp: theme
			? '/asset/image/side/zujian-b.png'
			: '/asset/image/side/zujian-g.png',
		log: theme ? '/asset/image/side/log-b.png' : '/asset/image/side/log-g.png',
		permission: theme
			? '/asset/image/side/quanxian-b.png'
			: '/asset/image/side/quanxian-g.png',
		example: theme
			? '/asset/image/side/anli-b.png'
			: '/asset/image/side/anli-g.png',
		about: theme
			? '/asset/image/side/quanxian-b.png'
			: '/asset/image/side/quanxian-g.png',
		steer: theme
			? '/asset/image/side/guanli-b.png'
			: '/asset/image/side/guanli-g.png',
		pifu: theme
			? '/asset/image/side/pifu-b.png'
			: '/asset/image/side/pifu-g.png',
		setting: theme
			? '/asset/image/side/setting-b.png'
			: '/asset/image/side/setting-g.png',
		user: theme
			? '/asset/image/side/users-b.png'
			: '/asset/image/side/users-g.png',
		hide: theme
			? '/asset/image/side/eyes-b.png'
			: '/asset/image/side/eyes-g.png',
		sunDown: theme
			? '/asset/image/side/sun-b.png'
			: '/asset/image/side/moon-g.png',
		sunMoon: theme
			? 'bg-primary text-black transition-all'
			: 'bg-black text-primary transition-all',
		bg1: theme ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)',
		bg2: theme ? 'bg-gray-200' : 'bg-gray-700',
		popbg1: theme ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.6)',
		popbg2: theme ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
		hover1: theme ? 'bg-3' : 'bg-black',
	}
	return imgObjConfig
}
