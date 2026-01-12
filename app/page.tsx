// Image URLs from Figma
// 背景图片使用本地路径，请确保图片已放置在 public/images/backgrounds/ 目录
const img1 = "/images/backgrounds/hero-background.png";
const imgJimeng2025101656911 = "https://www.figma.com/api/mcp/asset/8f31a257-e806-4ffc-ba24-a8c209b3ae06";
const imgJimeng2025101614101 = "https://www.figma.com/api/mcp/asset/e4d554be-32b0-466b-b196-ddba10d1112b";
const imgJimeng2025101643441 = "https://www.figma.com/api/mcp/asset/27d71f3f-312b-4159-9f6d-034b5c46a6b6";
const img2 = "https://www.figma.com/api/mcp/asset/b1bf4c5c-819d-4ab3-a6ae-1dc335c4a422";
const imgBackground = "/images/backgrounds/footer-background.png";
// Logo - 使用最新的 Figma 设计
const imgNavbarLogo = "https://www.figma.com/api/mcp/asset/d91606b6-8eff-4c22-a0fd-6ba39780bea5";
// 汉堡菜单图标 - 中等屏幕尺寸使用
const imgHamburgerMenu = "https://www.figma.com/api/mcp/asset/719a5d75-887f-46df-9f66-0efa4e70d04e";
const imgVector = "https://www.figma.com/api/mcp/asset/a8a16a71-0d81-4966-aa29-3a26fae46be7";
const imgUnion = "https://www.figma.com/api/mcp/asset/6112f104-b25e-41bd-89af-d329a0a7b0d7";
const imgVector1 = "https://www.figma.com/api/mcp/asset/8fcf9e08-32fc-4256-a586-16d0a2e005de";
const imgGroup = "https://www.figma.com/api/mcp/asset/f0886d57-8290-4c27-8f99-070d63000c77";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/ae0dc695-8170-480f-9043-43c07b1c20b0";
const imgGroup2 = "https://www.figma.com/api/mcp/asset/a6014201-784a-4e30-86d2-1054da7e7d92";
const imgGroup3 = "https://www.figma.com/api/mcp/asset/75435f52-77ad-41b6-8dca-54435c16dc58";
const img = "https://www.figma.com/api/mcp/asset/89efb790-4fae-4f62-a430-d4c358ed3ba4";
const imgLogo = "https://www.figma.com/api/mcp/asset/4d10fd7e-9532-4dd0-9518-6c84b68df3c8";
const imgFrame = "https://www.figma.com/api/mcp/asset/d47b7e9b-ca37-4357-a0d3-65c21a74ed71";
const imgFrame1 = "https://www.figma.com/api/mcp/asset/93402670-4e2a-4e79-a652-4c5bc435066a";
const imgFrame2 = "https://www.figma.com/api/mcp/asset/d50254a8-c328-409d-9aae-d68d9ed69d24";
const imgFrame3 = "https://www.figma.com/api/mcp/asset/637d7f9f-ca3a-4f2e-9325-e20faadeee30";
const imgLeft = "https://www.figma.com/api/mcp/asset/f9804cb4-5a06-47ad-bb7e-09c9ececf588";
const imgRight = "https://www.figma.com/api/mcp/asset/c2453e14-47e7-4963-9dd4-71088ce4a572";
const imgLogo1 = "https://www.figma.com/api/mcp/asset/b2a8d7f0-ae0e-4911-9352-5617e8aa82e1";
const imgBiu = "https://www.figma.com/api/mcp/asset/6ceb4867-0580-4748-8029-97e8695ecc5d";
const img3 = "https://www.figma.com/api/mcp/asset/285825ee-b594-4928-ad83-bd180bde155c";
const imgFrame4 = "https://www.figma.com/api/mcp/asset/611d3126-2459-4d87-b80f-f05ceff4c17f";

export default function Home() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative w-full min-h-screen" data-name="biutech" data-node-id="609:891">
      {/* Navbar */}
      <div className="content-stretch flex h-[84px] items-center justify-center px-4 md:px-8 lg:px-[60px] 2xl:px-[300px] py-0 relative shrink-0 w-full bg-white" data-name="Navbar" data-node-id="609:892">
        <div className="content-stretch flex flex-1 h-[84px] items-center gap-4 lg:gap-8 2xl:gap-0 min-h-px min-w-px relative shrink-0">
          <div className="flex items-center justify-center relative shrink-0" data-name="logo" data-node-id="609:894">
            <div className="h-9 relative shrink-0 w-[121.83px]" data-name="logo" data-node-id="609:895">
              <img alt="BiúTech 比优科技" className="block max-w-none w-full h-full object-contain" src={imgNavbarLogo} />
            </div>
          </div>
          {/* 导航菜单 - 在大屏幕显示，中等屏幕隐藏 */}
          <div className="hidden 2xl:flex h-[84px] items-center pb-0 pt-4 px-0 relative shrink-0">
            <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(39,68,242,0)] h-full items-center justify-between pb-0 pt-4 px-[38px] relative shrink-0 to-[rgba(39,68,242,0.06)] w-[156px]" data-name="home" data-node-id="609:928">
              <p className="font-semibold leading-6 not-italic relative shrink-0 text-[#1d2129] text-base" data-node-id="609:929">
                首页
              </p>
              <div className="bg-[#2744f2] h-0.5 shrink-0 w-[156px]" data-node-id="609:930" />
            </div>
            <div className="bg-[rgba(255,255,255,0.01)] content-stretch flex flex-col gap-[10px] h-full items-center justify-center pb-0 pt-4 px-[38px] relative shrink-0 w-[156px]" data-name="solutions" data-node-id="609:931">
              <p className="flex-1 font-normal leading-6 min-h-px min-w-px not-italic relative shrink-0 text-[#4e5969] text-base w-20 whitespace-pre-wrap" data-node-id="609:932">
                产品与服务
              </p>
              <div className="bg-[#2744f2] h-0.5 opacity-0 shrink-0 w-[156px]" data-node-id="609:933" />
            </div>
            <div className="bg-[rgba(255,255,255,0.01)] content-stretch flex flex-col gap-[10px] h-full items-center justify-center pb-0 pt-4 px-[38px] relative shrink-0 w-[156px]" data-name="about Us" data-node-id="609:934">
              <p className="flex-1 font-normal leading-6 min-h-px min-w-px not-italic relative shrink-0 text-[#4e5969] text-base w-16 whitespace-pre-wrap" data-node-id="609:935">
                关于我们
              </p>
              <div className="bg-[#2744f2] h-0.5 opacity-0 shrink-0 w-[156px]" data-node-id="609:936" />
            </div>
            <div className="bg-[rgba(255,255,255,0.01)] content-stretch flex flex-col gap-[10px] h-full items-center justify-center pb-0 pt-4 px-[38px] relative shrink-0 w-[156px]" data-name="join us" data-node-id="609:937">
              <p className="flex-1 font-normal leading-6 min-h-px min-w-px not-italic relative shrink-0 text-[#4e5969] text-base w-16 whitespace-pre-wrap" data-node-id="609:938">
                加入我们
              </p>
              <div className="bg-[#2744f2] h-0.5 opacity-0 shrink-0 w-[156px]" data-node-id="609:939" />
            </div>
            <div className="bg-[rgba(255,255,255,0.01)] content-stretch flex flex-col gap-[10px] h-full items-center justify-center pb-0 pt-4 px-[38px] relative shrink-0 w-[156px]" data-name="group website" data-node-id="609:940">
              <p className="flex-1 font-normal leading-6 min-h-px min-w-px not-italic relative shrink-0 text-[#4e5969] text-base text-center w-16 whitespace-pre-wrap" data-node-id="609:941">
                集团官网
              </p>
              <div className="bg-[#2744f2] h-0.5 opacity-0 shrink-0 w-[156px]" data-node-id="609:942" />
            </div>
          </div>
          {/* 语言选择器 */}
          <div className="bg-[#f7f8fa] content-stretch flex gap-2 items-center px-2 py-[5px] relative rounded-sm shrink-0 w-[122px]" data-name="language select" data-node-id="609:943">
            <div className="flex flex-1 flex-col font-normal justify-center leading-none min-h-px min-w-px not-italic relative shrink-0 text-[#1d2129] text-sm" data-node-id="609:944">
              <p className="leading-[22px] whitespace-pre-wrap">中文</p>
            </div>
            <div className="relative shrink-0 w-4 h-4" data-name="chevron-down" data-node-id="609:945">
              <div className="absolute inset-[34.63%_22.13%_31.75%_22.13%]" data-name="chevron-down" data-node-id="I609:945;2851:465">
                <div className="absolute inset-0" style={{ "--fill-0": "rgba(78, 89, 105, 1)" } as React.CSSProperties}>
                  <img alt="" className="block max-w-none w-full h-full" src={img} />
                </div>
              </div>
            </div>
          </div>
          {/* 空白区域 - 在中等屏幕显示，大屏幕隐藏 */}
          <div className="flex-1 hidden lg:block 2xl:hidden" data-node-id="641:738"></div>
          {/* 汉堡菜单 - 在中等屏幕显示，大屏幕隐藏 */}
          <div className="hidden lg:flex 2xl:hidden flex-col h-full items-end justify-center relative shrink-0" data-node-id="641:729">
            <div className="relative shrink-0 w-6 h-6" data-node-id="641:732">
              <img alt="菜单" className="block max-w-none w-full h-full" src={imgHamburgerMenu} />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="content-stretch flex flex-col gap-[120px] items-start overflow-hidden px-4 md:px-8 lg:px-[60px] 2xl:px-[300px] py-[160px] relative shrink-0 w-full" data-name="top Poster" data-node-id="609:946" style={{ backgroundImage: `url(${img1})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: '#070707' }}>
        <div className="flex flex-col items-start relative shrink-0 w-full max-w-[1121px] z-10" data-name="文案" data-node-id="609:948">
          <div className="flex flex-col gap-4 md:gap-6 items-start not-italic relative shrink-0 w-full text-white" data-node-id="609:957">
            <p className="font-semibold leading-[1.6] relative shrink-0 text-3xl md:text-4xl lg:text-5xl xl:text-[64px] w-full" data-node-id="609:958">
              专注于为海外市场提供产品设计、开发、落地及技术支持等服务
            </p>
            <p className="font-normal leading-[1.3] relative shrink-0 text-base md:text-lg lg:text-xl xl:text-2xl w-full" data-node-id="609:959">
              在比优科技，我们通过创新的互联网咨询、智能IT解决方案和尖端的软件设计帮助公司释放其全部潜力——所有服务均量身定制，助力您的业务增长。
            </p>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <div className="bg-white content-stretch flex flex-col items-center justify-center px-4 md:px-8 lg:px-[60px] 2xl:px-[300px] py-20 relative shrink-0 w-full" data-name="about us" data-node-id="609:964">
        <div className="content-stretch flex flex-col gap-10 items-center relative shrink-0 w-full" data-name="content" data-node-id="609:965">
          <div className="content-stretch flex flex-col gap-2 items-center relative shrink-0 w-full" data-name="title" data-node-id="609:966">
            <div className="content-stretch flex gap-2 items-center justify-center relative shrink-0 w-full" data-node-id="609:967">
              <div className="relative shrink-0 w-10 h-10" data-name="logo" data-node-id="609:968">
                <img alt="" className="block max-w-none w-full h-full" src={imgLogo} />
              </div>
              <div className="content-stretch flex flex-col items-center justify-center relative shrink-0">
                <p className="font-semibold leading-[44px] not-italic relative shrink-0 text-[#1d2129] text-[36px] tracking-[-1.8px]" data-node-id="609:971">
                  关于我们
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-10 items-start relative shrink-0 w-full" data-name="card" data-node-id="609:973">
            <div
              className="content-stretch flex flex-1 flex-col gap-4 items-center min-h-px min-w-px px-6 py-12 relative self-stretch shrink-0 bg-white rounded-lg transition-transform duration-300 hover:scale-[1.05] hover:shadow-[0_8px_20px_rgba(29,33,41,0.10)]"
              data-name="SkyLink"
              data-node-id="609:974"
            >
              <div className="content-stretch flex gap-4 items-center relative shrink-0 w-full" data-node-id="609:975">
                <div className="bg-[#2744f2] h-7 shrink-0 w-1" data-node-id="609:976" />
                <p className="flex-1 font-semibold leading-7 min-h-px min-w-px not-italic relative shrink-0 text-[#1d2129] text-xl tracking-[-1px] whitespace-pre-wrap" data-node-id="609:977">
                  SkyLink 集团
                </p>
              </div>
              <div className="content-stretch flex flex-col font-normal gap-2 items-start leading-[22px] not-italic relative shrink-0 text-[#4e5969] text-sm w-full whitespace-pre-wrap" data-node-id="609:978">
                <p className="relative shrink-0 w-full" data-node-id="609:979">
                  SkyLink 是非洲互联网科技领域的领跑者，在多个国家持有金融、支付、游戏及电商等合规牌照。我们以创新商业模式和前沿技术为核心驱动力，积极构建并推动新兴市场的数字生态发展，致力于成为非洲数字化转型的关键力量。
                </p>
                <p className="relative shrink-0 w-full" data-node-id="609:980">
                  集团创始团队为连续创业者与资深互联网专家，具备卓越的战略执行力，已在非洲多国及中国的上海、广州、杭州、合肥等地设立分支机构，持续推动业务高速增长，稳居区域领先地位。
                </p>
              </div>
            </div>
            <div
              className="content-stretch flex flex-1 flex-col gap-4 items-center min-h-px min-w-px px-6 py-12 relative self-stretch shrink-0 bg-white rounded-lg transition-transform duration-300 hover:scale-[1.05] hover:shadow-[0_8px_20px_rgba(29,33,41,0.10)]"
              data-name="biutech"
              data-node-id="609:981"
            >
              <div className="content-stretch flex gap-4 items-center relative shrink-0 w-full" data-node-id="609:982">
                <div className="bg-[#2744f2] h-7 shrink-0 w-1" data-node-id="609:983" />
                <p className="flex-1 font-semibold leading-7 min-h-px min-w-px not-italic relative shrink-0 text-[#1d2129] text-xl tracking-[-1px] whitespace-pre-wrap" data-node-id="609:984">
                  广州比优科技
                </p>
              </div>
              <p className="font-normal leading-[22px] not-italic relative shrink-0 text-[#4e5969] text-sm w-full whitespace-pre-wrap" data-node-id="609:985">
                作为 SkyLink 集团的核心研发中心与产品创新引擎，广州比优科技汇聚专业产研人才，覆盖系统开发、智能风控、数据挖掘及用户体验等领域。我们专注于将前沿技术转化为可落地的商业解决方案，负责产品-开发-落地-运维的全链路管理，确保技术创新与用户体验的完美融合。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Business Philosophy Section */}
      <div className="bg-[#f7f8fa] content-stretch flex flex-col items-start overflow-hidden px-4 md:px-8 lg:px-[60px] 2xl:px-[300px] py-20 relative shrink-0 w-full" data-name="business philosphy" data-node-id="609:986">
        <div className="content-stretch flex flex-col gap-10 items-start relative shrink-0 w-full" data-name="content" data-node-id="609:987">
          <div className="content-stretch flex flex-col gap-2 items-start relative shrink-0 w-full" data-name="title" data-node-id="609:988">
            <div className="content-stretch flex gap-2 items-center justify-center relative shrink-0 w-full" data-node-id="609:989">
              <div className="relative shrink-0 w-10 h-10" data-name="logo" data-node-id="609:993">
                <img alt="" className="block max-w-none w-full h-full" src={imgLogo} />
              </div>
              <p className="font-semibold leading-[44px] not-italic relative shrink-0 text-[#1d2129] text-[36px] tracking-[-1.8px]" data-node-id="609:995">
                业务理念
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-6 items-center relative shrink-0" data-name="card" data-node-id="609:997">
            <div className="flex flex-row items-center self-stretch">
              <div className="bg-white content-stretch flex flex-col gap-8 h-full items-start px-4 py-6 relative rounded-lg shrink-0 w-[306px]" data-name="Card-1" data-node-id="609:998">
                <div className="relative shrink-0 w-12 h-12" data-name="Frame" data-node-id="609:1006">
                  <img alt="" className="block max-w-none w-full h-full" src={imgFrame} />
                </div>
                <div className="content-stretch flex flex-col gap-4 items-start not-italic relative shrink-0 w-full whitespace-pre-wrap" data-node-id="609:1015">
                  <p className="font-semibold leading-7 relative shrink-0 text-[#1d2129] text-xl tracking-[-1px] w-full" data-node-id="609:1016">
                    科技创新
                  </p>
                  <p className="font-normal leading-[22px] relative shrink-0 text-[#4e5969] text-sm w-full" data-node-id="609:1017">
                    我们以金融科技为核心，依托智能风控与高效服务平台，为用户提供安全、便捷的信贷与支付解决方案，致力于推动普惠金融健康发展。
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-row items-center self-stretch">
              <div className="bg-white content-stretch flex flex-col gap-8 h-full items-start px-4 py-6 relative rounded-lg shrink-0 w-[306px]" data-name="Card-2" data-node-id="609:1018">
                <div className="relative shrink-0 w-12 h-12" data-name="Frame" data-node-id="609:1019">
                  <img alt="" className="block max-w-none w-full h-full" src={imgFrame1} />
                </div>
                <div className="content-stretch flex flex-col gap-4 items-start not-italic relative shrink-0 w-full whitespace-pre-wrap" data-node-id="609:1024">
                  <p className="font-semibold leading-7 relative shrink-0 text-[#1d2129] text-xl tracking-[-1px] w-full" data-node-id="609:1025">
                    协同生态
                  </p>
                  <p className="font-normal leading-[22px] relative shrink-0 text-[#4e5969] text-sm w-full" data-node-id="609:1026">
                    通过整合金融、支付、游戏与电商等业务，我们构建了多元共生的互联网生态系统，为用户提供一站式数字生活体验，持续创造协同价值。
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-row items-center self-stretch">
              <div className="bg-white content-stretch flex flex-col gap-8 h-full items-start px-4 py-6 relative rounded-lg shrink-0 w-[306px]" data-name="Card-3" data-node-id="609:1027">
                <div className="relative shrink-0 w-12 h-12" data-name="Frame" data-node-id="609:1028">
                  <img alt="" className="block max-w-none w-full h-full" src={imgFrame2} />
                </div>
                <div className="content-stretch flex flex-col gap-4 items-start not-italic relative shrink-0 w-full whitespace-pre-wrap" data-node-id="609:1033">
                  <p className="font-semibold leading-7 relative shrink-0 text-[#1d2129] text-xl tracking-[-1px] w-full" data-node-id="609:1034">
                    价值赋能
                  </p>
                  <p className="font-normal leading-[22px] relative shrink-0 text-[#4e5969] text-sm w-full" data-node-id="609:1035">
                    我们积极履行社会责任，为非洲社区及中国区创造大量就业岗位，推动技术转移与人才培育，助力区域经济可持续发展与数字化转型。
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-row items-center self-stretch">
              <div className="bg-white content-stretch flex flex-col gap-8 h-full items-start overflow-hidden px-4 py-6 relative rounded-lg shrink-0 w-[306px]" data-name="Card-3" data-node-id="609:1036">
                <div className="relative shrink-0 w-12 h-12" data-name="Frame" data-node-id="609:1037">
                  <img alt="" className="block max-w-none w-full h-full" src={imgFrame3} />
                </div>
                <div className="content-stretch flex flex-col gap-4 items-start not-italic relative shrink-0 w-full whitespace-pre-wrap" data-node-id="609:1044">
                  <p className="font-semibold leading-7 relative shrink-0 text-[#1d2129] text-xl tracking-[-1px] w-full" data-node-id="609:1045">
                    布局增长
                  </p>
                  <p className="font-normal leading-[22px] relative shrink-0 text-[#4e5969] text-sm w-full" data-node-id="609:1046">
                    凭借对市场的精准洞察与高效执行，我们连续三年实现年均超100%的复合增长，展现出强大的商业模式生命力与发展潜力。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Business Section */}
      <div className="content-stretch flex flex-col gap-10 items-center overflow-hidden px-4 md:px-8 lg:px-[60px] 2xl:px-[300px] py-20 relative shrink-0 w-full" data-name="main business" data-node-id="609:1047">
        <div className="content-stretch flex flex-col gap-10 items-start relative shrink-0 w-full" data-name="content" data-node-id="609:1048">
          <div className="content-stretch flex flex-col gap-2 items-start relative shrink-0 w-full" data-name="title" data-node-id="609:1049">
            <div className="content-stretch flex gap-2 items-center justify-center relative shrink-0 w-full" data-node-id="609:1050">
              <div className="relative shrink-0 w-10 h-10" data-name="logo" data-node-id="609:1054">
                <img alt="" className="block max-w-none w-full h-full" src={imgLogo} />
              </div>
              <p className="font-semibold leading-[44px] not-italic relative shrink-0 text-[#1d2129] text-[36px] tracking-[-1.8px]" data-node-id="609:1056">
                主要业务
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-6 items-center justify-center overflow-hidden relative shrink-0 w-full" data-name="card" data-node-id="609:1058">
            <div className="bg-[#f2f3f5] content-stretch flex flex-col gap-[18px] h-[441px] items-center opacity-60 overflow-hidden pb-6 pt-0 px-0 relative rounded-lg shrink-0 w-[503px]" data-name="E-commerce" data-node-id="609:1059">
              <div className="aspect-[503/260] relative shrink-0 w-full" data-name="jimeng-2025-10-16-5691-一个人对着公司桌面上的屏幕上的电商网站，镜头聚焦在放在鼠标和键盘的手上，侧视图，... 1" data-node-id="609:1060">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.04%] left-[-19.66%] max-w-none top-[-0.02%] w-[120.46%]" src={imgJimeng2025101656911} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-2 items-start leading-none not-italic px-4 py-0 relative shrink-0 w-full" data-node-id="609:1061">
                <div className="flex flex-col font-semibold h-[31px] justify-center relative shrink-0 text-[#1d2129] text-xl tracking-[-1px] w-[464.6px]" data-node-id="609:1062">
                  <p className="leading-7 whitespace-pre-wrap">电子商务</p>
                </div>
                <div className="flex flex-col font-normal justify-center min-w-full relative shrink-0 text-[#4e5969] text-xs w-[min-content]" data-node-id="609:1063">
                  <p className="leading-5 whitespace-pre-wrap">我们倾力构建一个深度本地化的新零售电商平台，精准对接本地商家与消费者的多样化需求。通过技术赋能供应链、优化物流与用户体验，我们不仅为消费者带来丰富、便捷、可信赖的购物选择，也为广大本地商家开辟了全新的增长渠道，旨在重塑区域市场的消费生态，激发商业活力。</p>
                </div>
              </div>
            </div>
            <div className="bg-[#f2f3f5] content-stretch flex flex-col gap-6 items-center overflow-hidden pb-10 pt-0 px-0 relative rounded-lg shrink-0 w-[630px]" data-name="Finance" data-node-id="609:1064">
              <div className="h-[320px] relative shrink-0 w-[630px]" data-name="jimeng-2025-10-16-1410-一个人对着公司桌面上的笔记本在敲代码，镜头聚焦在笔记本和手上，侧视图，阴天 1" data-node-id="609:1065">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.04%] left-[-18.57%] max-w-none top-[-0.02%] w-[118.57%]" src={imgJimeng2025101614101} />
                </div>
              </div>
              <div className="content-stretch flex flex-col items-center px-6 py-0 relative shrink-0 w-full" data-node-id="609:1066">
                <div className="content-stretch flex flex-col gap-[11px] items-start leading-none not-italic relative shrink-0 w-full" data-node-id="609:1067">
                  <div className="flex flex-col font-semibold h-[39px] justify-center relative shrink-0 text-[#1d2129] text-2xl w-[582px]" data-node-id="609:1068">
                    <p className="leading-8 whitespace-pre-wrap">金融科技</p>
                  </div>
                  <div className="flex flex-col font-normal justify-center min-w-full relative shrink-0 text-[#4e5969] text-sm w-[min-content]" data-node-id="609:1069">
                    <p className="leading-[22px] whitespace-pre-wrap">我们致力于成为金融变革的引领者，通过大数据、人工智能等前沿科技创新，推动金融业的深度数字化转型。核心是为广大海外用户提供高度个性化、审批高效的全线上信贷服务，解决他们日常发展和消费升级中的资金需求。我们构建的智能风控体系，不仅能精准评估信用，更确保了业务的稳健与安全，最终助力当地金融业实现可持续、高质量的发展。</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#f2f3f5] content-stretch flex flex-col gap-[18px] h-[441px] items-center opacity-60 overflow-hidden pb-6 pt-0 px-0 relative rounded-lg shrink-0 w-[503px]" data-name="Payment" data-node-id="609:1070">
              <div className="aspect-[503/260] relative shrink-0 w-full" data-name="jimeng-2025-10-16-4344-一个人正在柜台付款，镜头聚焦在手机和手上，侧视图，阴天 1" data-node-id="609:1071">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[100.04%] left-[-19.66%] max-w-none top-[-0.02%] w-[120.46%]" src={imgJimeng2025101643441} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-2 items-start leading-none not-italic px-4 py-0 relative shrink-0 w-full" data-node-id="609:1072">
                <div className="flex flex-col font-semibold h-[31px] justify-center relative shrink-0 text-[#1d2129] text-xl tracking-[-1px] w-[464.6px]" data-node-id="609:1073">
                  <p className="leading-7 whitespace-pre-wrap">数字支付</p>
                </div>
                <div className="flex flex-col font-normal justify-center min-w-full relative shrink-0 text-[#4e5969] text-xs w-[min-content]" data-node-id="609:1074">
                  <p className="leading-5 whitespace-pre-wrap">我们构建了一套高效、稳定且安全的支付基础设施，为海外用户提供无缝的收款与付款体验。我们的服务深入日常生活多种场景，显著提升个人与小微商户的资金流转效率，让价值传递更顺畅。这不仅是业务的需要，更是我们为构建区域数字经济生态所提供的核心基础服务。</p>
                </div>
              </div>
            </div>
            <div className="absolute flex items-center justify-center left-[31px] w-12 h-12 top-[268px]">
              <div className="flex-none rotate-180 scale-y-[-100%]">
                <div className="relative w-12 h-12" data-name="Left" data-node-id="609:1075">
                  <div className="absolute inset-0" style={{ "--fill-0": "rgba(39, 68, 242, 1)" } as React.CSSProperties}>
                    <img alt="" className="block max-w-none w-full h-full" src={imgLeft} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute left-[1212.22px] w-12 h-12 top-[268px]" data-name="Right" data-node-id="609:1079">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(39, 68, 242, 1)" } as React.CSSProperties}>
                <img alt="" className="block max-w-none w-full h-full" src={imgRight} />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[11.953px] items-center relative shrink-0" data-name="Slider" data-node-id="609:1083">
          <div className="bg-[#c9cdd4] h-[5.977px] rounded-[2.988px] shrink-0 w-[35.859px]" data-node-id="609:1084" />
          <div className="bg-[#1d2129] h-[5.977px] rounded-[2.988px] shrink-0 w-[71.718px]" data-node-id="609:1085" />
          <div className="bg-[#c9cdd4] h-[5.977px] rounded-[2.988px] shrink-0 w-[35.859px]" data-node-id="609:1086" />
          <div className="bg-[#c9cdd4] h-[5.977px] rounded-[2.988px] shrink-0 w-[35.859px]" data-node-id="609:1087" />
        </div>
      </div>

      {/* Work Location Section */}
      <div className="bg-[#f7f8fa] content-stretch flex flex-col items-center px-4 md:px-8 lg:px-[60px] 2xl:px-[300px] py-20 relative shrink-0 w-full" data-name="Work location" data-node-id="609:1088">
        <div className="content-stretch flex flex-col gap-10 items-start relative shrink-0 w-full" data-name="content" data-node-id="609:1089">
          <div className="content-stretch flex flex-col gap-2 items-center relative shrink-0 w-full" data-name="title" data-node-id="609:1090">
            <div className="content-stretch flex gap-2 items-center justify-center relative shrink-0 w-full" data-node-id="609:1091">
              <div className="relative shrink-0 w-10 h-10" data-name="logo" data-node-id="609:1092">
                <img alt="" className="block max-w-none w-full h-full" src={imgLogo} />
              </div>
              <p className="font-semibold leading-[44px] not-italic relative shrink-0 text-[#1d2129] text-[36px] tracking-[-1.8px]" data-node-id="609:1094">
                集团业务分布
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="card" data-node-id="609:1096">
            <div className="border-[#e5e6eb] border-b border-l-0 border-r-0 border-t-0 border-solid content-stretch flex h-[84px] items-center pb-0 pt-4 px-0 relative rounded-tl-xl rounded-tr-xl shrink-0 w-full" data-name="tab" data-node-id="609:1097">
              <div className="bg-[rgba(255,255,255,0.01)] content-stretch flex flex-col gap-[10px] h-full items-center justify-center pb-0 pt-4 px-[38px] relative shrink-0 w-[156px]" data-name="Africa" data-node-id="609:1098">
                <p className="flex-1 font-normal leading-normal min-h-px min-w-px not-italic relative shrink-0 text-[#4e5969] text-base text-center w-16 whitespace-pre-wrap" data-node-id="609:1099">
                  非洲
                </p>
                <div className="bg-[#2744f2] h-0.5 opacity-0 shrink-0 w-[156px]" data-node-id="609:1100" />
              </div>
              <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(39,68,242,0)] h-full items-center justify-between pb-0 pt-4 px-[38px] relative shrink-0 to-[rgba(39,68,242,0.06)] w-[156px]" data-name="Guangzhou" data-node-id="609:1104">
                <p className="font-semibold leading-normal not-italic relative shrink-0 text-[#1d2129] text-base" data-node-id="609:1105"> 广州</p>
                <div className="bg-[#2744f2] h-0.5 shrink-0 w-[156px]" data-node-id="609:1106" />
              </div>
              <div className="bg-[rgba(255,255,255,0.01)] content-stretch flex flex-col gap-[10px] h-full items-center justify-center pb-0 pt-4 px-[38px] relative shrink-0 w-[156px]" data-name="Shanghai" data-node-id="609:1107">
                <p className="flex-1 font-normal leading-normal min-h-px min-w-px not-italic relative shrink-0 text-[#4e5969] text-base text-center w-20 whitespace-pre-wrap" data-node-id="609:1108">
                  上海
                </p>
                <div className="bg-[#2744f2] h-0.5 opacity-0 shrink-0 w-[156px]" data-node-id="609:1109" />
              </div>
              <div className="bg-[rgba(255,255,255,0.01)] content-stretch flex flex-col gap-[10px] h-full items-center justify-center pb-0 pt-4 px-[38px] relative shrink-0 w-[156px]" data-name="Hefei" data-node-id="609:1110">
                <p className="flex-1 font-normal leading-normal min-h-px min-w-px not-italic relative shrink-0 text-[#4e5969] text-base text-center w-16 whitespace-pre-wrap" data-node-id="609:1111">
                  合肥
                </p>
                <div className="bg-[#2744f2] h-0.5 opacity-0 shrink-0 w-[156px]" data-node-id="609:1112" />
              </div>
              <div className="bg-[rgba(255,255,255,0.01)] content-stretch flex flex-col gap-[10px] h-full items-center justify-center pb-0 pt-4 px-[38px] relative shrink-0 w-[156px]" data-name="Hangzhou" data-node-id="609:1113">
                <p className="flex-1 font-normal leading-normal min-h-px min-w-px not-italic relative shrink-0 text-[#4e5969] text-base text-center w-16 whitespace-pre-wrap" data-node-id="609:1114">
                  杭州
                </p>
                <div className="bg-[#2744f2] h-0.5 opacity-0 shrink-0 w-[156px]" data-node-id="609:1115" />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start px-0 py-6 relative rounded-bl-xl rounded-br-xl shrink-0 w-full overflow-hidden" data-name="photo" data-node-id="609:1116">
              <div className="flex h-[580px] items-center justify-center relative shrink-0 w-full overflow-hidden">
                <div className="flex-none rotate-[270deg]">
                  <div className="h-[1320px] relative w-[580px]" data-name="广州" data-node-id="609:1117">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute h-full left-1/2 top-0 -translate-x-1/2 max-w-none w-[151.37%] object-cover" src={img2} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="content-stretch flex flex-col gap-20 h-[400px] items-start justify-end pb-10 pt-20 px-4 md:px-8 lg:px-[60px] 2xl:px-[300px] relative shrink-0 w-full overflow-hidden" data-name="Footer" data-node-id="609:1118" style={{ backgroundImage: `url(${imgBackground})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: '#3491fa' }}>
        <div className="absolute inset-0 backdrop-blur-sm backdrop-filter bg-[rgba(1,27,47,0.04)] z-[1]" data-name="mask" data-node-id="609:1120" />
        <div className="content-stretch flex flex-col gap-[120px] items-center relative shrink-0 w-full z-10" data-name="Content" data-node-id="609:1121">
          <div className="content-stretch flex gap-20 items-center relative shrink-0 w-full" data-name="tab" data-node-id="609:1122">
            <div className="content-stretch flex flex-col gap-4 items-start relative shrink-0 w-[138px]" data-node-id="609:1123">
              <div className="content-stretch flex gap-2 items-center overflow-clip px-0 py-[2px] relative shrink-0" data-name="logo" data-node-id="609:1124">
                <div className="relative shrink-0 w-9 h-9" data-name="logo" data-node-id="609:1125">
                  <img alt="" className="block max-w-none w-full h-full" src={imgLogo1} />
                </div>
                <div className="h-9 relative shrink-0 w-[92px]" data-name="biu" data-node-id="609:1127">
                  <div className="absolute inset-[0_-0.06%_0_0]">
                    <img alt="" className="block max-w-none w-full h-full" src={imgBiu} />
                  </div>
                </div>
              </div>
              <p className="font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-base text-white w-[min-content] whitespace-pre-wrap" data-node-id="609:1158">
                进取无执 互信长赢
              </p>
            </div>
            <div className="flex flex-1 flex-row items-center self-stretch">
              <div className="content-stretch flex flex-1 font-semibold h-full items-center justify-between leading-5 min-h-px min-w-px not-italic relative shrink-0 text-base text-center text-white whitespace-pre-wrap" data-name="tab" data-node-id="609:1159">
                <p className="flex-1 min-h-px min-w-px relative shrink-0">
                  首页
                </p>
                <p className="flex-1 min-h-px min-w-px relative shrink-0">
                  产品与服务
                </p>
                <p className="flex-1 min-h-px min-w-px relative shrink-0">
                  关于我们
                </p>
                <p className="flex-1 min-h-px min-w-px relative shrink-0">
                  加入我们
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-4 items-start opacity-0 relative shrink-0" data-name="Placeholder" data-node-id="609:1164">
              <div className="h-12 relative shrink-0 w-[146px]" data-node-id="609:1165">
                <div className="absolute h-[42.37px] left-0 top-0 w-[146px]" data-name="_图层_1" data-node-id="609:1166">
                  <img alt="" className="block max-w-none w-full h-full" src={img3} />
                </div>
              </div>
              <p className="font-normal leading-[1.5] min-w-full relative shrink-0 text-base text-white w-[min-content] whitespace-pre-wrap" data-node-id="609:1196">
                进取无执 互信长赢
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-4 items-center relative shrink-0 w-full" data-name="information" data-node-id="609:1197">
            <div className="bg-[#c9cdd4] h-px shrink-0 w-full" data-name="Divider" data-node-id="609:1198" />
            <div className="content-stretch flex gap-4 items-center relative shrink-0">
              <p className="font-normal leading-normal not-italic relative shrink-0 text-sm text-center text-white" data-node-id="609:1200">
                Copyright ©2023-2025 广州比优科技有限公司
              </p>
              <div className="bg-white h-4 shrink-0 w-px" data-node-id="609:1201" />
              <p className="font-normal leading-normal not-italic relative shrink-0 text-sm text-center text-white" data-node-id="609:1202">
                简历投递：hr@biucn.com 18026270906
              </p>
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center left-[1620px] w-12 h-12 top-[197.53px]">
          <div className="flex-none rotate-[270deg]">
            <div className="bg-[#2744f2] relative rounded-full shadow-[0px_8px_20px_0px_rgba(29,33,41,0.46)] w-12 h-12" data-name="back top" data-node-id="609:1206">
              <div className="absolute flex items-center justify-center left-1/2 w-6 h-6 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="flex-none rotate-90">
                  <div className="relative w-6 h-6" data-name="Frame" data-node-id="609:1207">
                    <img alt="" className="block max-w-none w-full h-full" src={imgFrame4} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
