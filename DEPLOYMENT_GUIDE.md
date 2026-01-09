# 部署指南 - 获取 HTTPS 外网域名

## 当前状态
- ✅ 前端应用运行在: `http://localhost:3000/`
- ✅ 网络访问地址: `http://10.255.239.28:3000/`
- ✅ 后端 API 运行在: `http://localhost:5000/`

## 部署到 Vercel (推荐方案)

### 步骤 1: 准备 GitHub 仓库

1. **初始化 Git 仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **创建 GitHub 仓库**
   - 访问 https://github.com
   - 创建新的仓库 (例如: `test-case-platform`)
   - 将本地代码推送到 GitHub
   ```bash
   git remote add origin https://github.com/xinlongcheng/main.git
   git branch -M main
   git push -u origin main
   ```

### 步骤 2: 部署到 Vercel

1. **访问 Vercel**
   - 打开 https://vercel.com
   - 使用 GitHub 账号登录

2. **导入项目**
   - 点击 "New Project"
   - 选择你刚刚创建的 GitHub 仓库
   - 配置部署设置:
     - **Framework Preset**: Vite
     - **Root Directory**: `frontend`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **Install Command**: `npm install`

3. **环境变量配置**
   - 在 Vercel 项目设置中添加环境变量:
     - `VITE_API_URL`: `https://你的后端部署地址/api`

4. **部署**
   - 点击 "Deploy"
   - 等待部署完成

### 步骤 3: 部署后端 (可选)

如果需要后端 API 也能外网访问，可以部署到:
- **Vercel** (使用 Serverless Functions)
- **Railway** (推荐)
- **Heroku**
- **DigitalOcean**

## 部署到 Netlify (备选方案)

### 步骤 1: 构建前端
```bash
cd frontend
npm run build
```

### 步骤 2: 部署到 Netlify
1. 访问 https://netlify.com
2. 拖拽 `frontend/dist` 文件夹到部署区域
3. 或连接 GitHub 仓库自动部署

## 部署后的 HTTPS 域名

部署完成后，你将获得类似以下的 HTTPS 域名:
- `https://your-app-name.vercel.app`
- 或 `https://your-app-name.netlify.app`

## 配置说明

### 前端配置
- ✅ 已配置环境变量支持
- ✅ 已配置 Vercel 部署文件
- ✅ API 地址支持环境变量

### 后端配置
- 当前运行在本地端口 5000
- 需要部署到云服务才能外网访问
- 建议使用 Railway 或 Heroku 部署

## 立即测试

当前你可以:
1. **局域网测试**: 使用 `http://10.255.239.28:3000/`
2. **本地测试**: 使用 `http://localhost:3000/`
3. **准备部署**: 按照上述步骤部署到云服务

## 注意事项

1. **后端部署**: 前端部署后需要后端也部署到云服务
2. **数据库**: 如果使用 MongoDB，需要配置云数据库
3. **环境变量**: 确保生产环境的环境变量正确配置
4. **CORS**: 后端需要配置允许前端域名的 CORS

## 技术支持

如需帮助部署，我可以:
- 协助配置 GitHub 仓库
- 指导 Vercel 部署流程
- 帮助解决部署中的问题