import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'zh';

interface LanguageContextType {
  language: Language;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<Language, Record<string, string>> = {
  zh: {
    'nav.home': '大赛首页',
    'nav.rules': '赛制与分组',
    'nav.awards': '荣誉与奖励',
    'nav.news': '赛事动态',
    'nav.about': '关于我们',
    'nav.status': '状态查询',
    'nav.register': '立即报名',
    'nav.admin': '管理后台',
    'hero.title.1': '科研发现',
    'hero.title.2': '探索未至之境',
    'hero.subtitle': 'AI 赋能科研新世界 · 探索医学边界',
    'hero.badge': '2026 赛季启动',
    'hero.countdown': '距离报名截止仅剩',
    'time.days': '天',
    'time.hours': '时',
    'time.mins': '分',
    'time.secs': '秒',
    'stats.title': '实时数据监控',
    'stats.teams': '已报名队伍',
    'stats.orgs': '覆盖机构',
    'stats.student': '学生组',
    'stats.doctor': '医生组',
    'stats.team': '团队',
    'news.title': '赛事动态',
    'news.view_all': '浏览全部动态',
    'rules.title': '赛制与分组',
    'rules.subtitle': '选择适合你的赛道，利用先进AI工具突破科研瓶颈',
    'rules.view_details': '查看完整赛制详情',
    'group.student': '学生组',
    'group.doctor': '医生组',
    'timeline.title': '赛程时间轴',
    'prizes.title': '荣誉与奖励',
    'faq.title': '常见问题',
    'footer.desc': '"科研发现"AI工具应用大赛致力于推动AI技术在医学科研领域的应用，挖掘科研人才。',
    'footer.links': '快速链接',
    'footer.contact': '联系我们',
    'reg.title': '大赛报名通道',
    'reg.step.1': '赛道',
    'reg.step.2': '基本',
    'reg.step.3': '专业',
    'reg.step.4': '确认',
    'status.title': '报名状态查询',
    'status.login': '立即查询',
    
    // Register Form - Titles
    'reg.section.track': '选择赛道',
    'reg.section.basic': '基本信息',
    'reg.section.profile.student': '学术资料',
    'reg.section.profile.doctor': '职业资料',
    'reg.section.confirm': '信息确认',
    'reg.badge.academic': '学术',
    'reg.badge.professional': '专业',

    // Register Form - Labels
    'reg.label.name': '姓名',
    'reg.label.gender': '性别',
    'reg.label.age': '年龄',
    'reg.label.id': '身份证号',
    'reg.label.phone': '手机号码',
    'reg.label.email': '电子邮箱',
    'reg.label.school': '就读院校',
    'reg.label.degree': '学历',
    'reg.label.major': '专业',
    'reg.label.grade': '年级',
    'reg.label.team_apply': '团队报名',
    'reg.label.team_name': '团队名称',
    'reg.label.members': '团队成员 (最多2人)',
    'reg.label.hospital': '所属医院',
    'reg.label.dept': '所在科室',
    'reg.label.title': '职称',
    'reg.label.years': '从业年限',
    'reg.label.cert': '资格证上传',
    'reg.label.ai_level': '菁易AI工具熟悉度',
    'reg.label.source': '获知渠道',
    'reg.label.agree': '我已阅读并同意《参赛条款与条件》。',

    // Register Form - Options/Placeholders
    'reg.option.select': '请选择...',
    'reg.option.male': '男',
    'reg.option.female': '女',
    'reg.option.undergrad': '本科',
    'reg.option.master': '硕士',
    'reg.option.phd': '博士',
    'reg.option.novice': '零基础',
    'reg.option.beginner': '初学者',
    'reg.option.experienced': '熟练使用',
    'reg.upload.click': '点击上传文件',
    'reg.upload.file': '文件',
    'reg.ph.name': '姓名',
    'reg.ph.contact': '联系方式',
    'reg.ph.school': '学校',
    'reg.ph.major': '专业',

    // Register Form - Buttons
    'reg.btn.back': '上一步',
    'reg.btn.next': '下一步',
    'reg.btn.submit': '提交报名',
    'reg.btn.processing': '提交中...',
    'reg.btn.add': '添加',

    // Register Success
    'reg.success.title': '报名提交成功！',
    'reg.success.desc': '感谢您的参与。您的报名信息已录入系统。\n体验账号已发送至您的手机，请查收。',

    // Jury Section
    'jury.title': '专家评审团',
    'jury.subtitle': '权威阵容 · 公平公正',
    'jury.role.1': '学术委员会',
    'jury.count.1': '12位顶尖学者',
    'jury.desc.1': '来自清华、北大、协和等高校与医院的学科带头人，负责制定学术标准。',
    'jury.role.2': '评审专家组',
    'jury.count.2': '40位评审专家',
    'jury.desc.2': '覆盖临床各专科的一线专家，负责初赛与复赛的具体评审工作。',
    'jury.role.3': '监审委员会',
    'jury.count.3': '全程公证',
    'jury.desc.3': '引入第三方公证机构，确保赛事全程公开、透明、无争议。',

    // Rules Page General
    'rules.page.title': '赛制与规则',
    'rules.page.subtitle': '详细阅读比赛规则，确保您的参赛资格',
    'rules.tab.student': '学生组',
    'rules.tab.doctor': '医生组',

    // Rules - Student
    'rules.student.req.title': '参赛资格',
    'rules.student.req.desc': '仅限在校生参与。赛事流程第一步为PPT生成。',
    'rules.student.mech.title': '核心机制',
    'rules.student.mech.desc': '参赛者需利用指定AI工具完成文献阅读、假设生成及方案设计。',
    'rules.level.1.title': '关卡 1: PPT 生成',
    'rules.level.1.sub': '智能生成与展示',
    'rules.level.1.desc': '利用AI工具快速生成高质量PPT，展示科研思路。',
    'rules.level.2.title': '关卡 2: 假设生成',
    'rules.level.2.sub': '逻辑推理与创新',
    'rules.level.2.desc': '基于文献提出具有创新性的科研假设。',
    'rules.level.3.title': '关卡 3: 方案设计',
    'rules.level.3.sub': '实验设计与验证',
    'rules.level.3.desc': '设计验证假设的实验方案与预期结果。',
    'rules.case.title': '案例研究',
    'rules.case.desc': '基于《柳叶刀》关于公共卫生的研究，选手成功利用AI工具缩短了80%的调研时间。',
    'rules.case.ex1': '提取论点准确率 98%',
    'rules.case.ex2': '生成假设创新度 A级',

    // Rules - Doctor
    'rules.doctor.req': '面向40周岁以下临床医生。选出全国前八名。',
    'rules.doctor.online.title': '线上初赛',
    'rules.doctor.online.desc': '提交AI辅助生成的科研课题申报书。',
    'rules.doctor.offline.title': '线下决赛',
    'rules.doctor.offline.desc': '现场PPT汇报与专家答辩。',

    // Criteria - General & Student
    'criteria.title': '评分标准',
    'criteria.subtitle': '公平、客观的多维度评分体系',
    'criteria.student.m1.title': '准确性',
    'criteria.student.m1.w': '30%',
    'criteria.student.m1.d1': '信息提取完整度',
    'criteria.student.m1.d2': '逻辑自洽性',
    'criteria.student.m1.d2.sub': '无明显逻辑漏洞',
    'criteria.score.0_20': '较差',
    'criteria.score.21_40': '一般',
    'criteria.score.81_100': '优秀',
    'criteria.student.m2.title': '创新性',
    'criteria.student.m2.w': '50%',
    'criteria.student.m2.d1': '视角新颖',
    'criteria.student.m2.d2': '深度思考',
    'criteria.student.m2.d3': '跨界融合',
    'criteria.student.m2.d4': '应用潜力',
    'criteria.time.title': '速度加成',
    'criteria.time.w': '20%',
    'criteria.time.desc': '在保证质量的前提下，完成速度越快得分越高。',

    // Criteria - Doctor
    'criteria.doctor.m1.title': '临床价值',
    'criteria.doctor.m1.w': '30%',
    'criteria.doctor.m1.desc': '课题是否解决了实际临床痛点，具有推广价值。',
    'criteria.doctor.m2.title': '方案可行性',
    'criteria.doctor.m2.w': '50%',
    'criteria.doctor.m2.d1': '技术路线',
    'criteria.doctor.m2.d1.desc': '路线清晰，方法科学',
    'criteria.doctor.m2.d2': '资源匹配',
    'criteria.doctor.m2.d2.desc': '预算与周期合理',
    'criteria.doctor.level1': '无法落地',
    'criteria.doctor.level3': '理论可行',
    'criteria.doctor.level5': '完全可执行',

    // Prizes
    'prizes.student.title': '学生组奖项',
    'prizes.student.top5': '各区域前五',
    'prizes.student.top5.desc': '送不带气囊手表一枚',
    'prizes.student.top50': '第6-50名',
    'prizes.student.top50.desc': '菁易科研AI工具一季度使用权+4折手表购买券',
    'prizes.student.part': '参与奖',
    'prizes.student.part.desc': '菁易科研AI工具一季度使用权+5折手表购买券',
    'prizes.student.share': '转发报名',
    'prizes.student.share.desc': '转发朋友圈截图上传，领取XX奖品',
    'prizes.student.pop': '作品集赞',
    'prizes.student.pop.desc': '分享作品集齐赞，兑换xxxx奖品',
    'prizes.doctor.title': '医生组奖项',
    'prizes.doctor.top': '一、二等奖',
    'prizes.doctor.top.desc': '送奖品+其他项目',
    'prizes.doctor.third': '三等奖',
    'prizes.doctor.third.desc': '送带气囊手表一枚',
    'prizes.doctor.part': '参与奖',
    'prizes.doctor.part.desc': '菁易科研AI工具一季度使用权+5折手表购买券',
    'prizes.all.title': '报名福利',
    'prizes.all.desc': '报名者送一个季度的旅医账号使用权',

    // Admin Dashboard
    'admin.title': '报名统计指挥中心',
    'admin.subtitle': '实时监控全球报名动态与赛道分布',
    'admin.metric.total': '总报名人数',
    'admin.metric.today': '今日新增',
    'admin.metric.audit': '待审核',
    'admin.chart.trend': '近7日报名趋势',
    'admin.chart.dist': '赛道比例分布',
    'admin.chart.top_orgs': '热门机构排行',
    'admin.table.recent': '最新报名记录',
    'admin.table.list': '报名人员明细表',
    'admin.table.name': '姓名',
    'admin.table.group': '赛道',
    'admin.table.org': '机构',
    'admin.table.phone': '电话',
    'admin.table.email': '邮箱',
    'admin.table.major': '专业/科室',
    'admin.table.time': '时间',
    'admin.table.status': '状态',
    'admin.table.actions': '管理操作',
    'admin.action.approve': '通过',
    'admin.action.reject': '拒绝',
    'admin.action.view': '查看详情',
    'admin.search.placeholder': '搜索姓名、机构 or 邮箱...',
    'admin.filter.all': '全部赛道',
  }
};

export const LanguageProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const language: Language = 'zh';

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};