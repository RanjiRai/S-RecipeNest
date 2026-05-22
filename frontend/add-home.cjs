const fs = require('fs');

const files = [
  "src/pages/UserDashboard.jsx",
  "src/pages/user/SettingsPage.jsx",
  "src/pages/user/SavedRecipes.jsx",
  "src/pages/user/ProfilePage.jsx",
  "src/pages/user/ExplorePage.jsx",
  "src/pages/ChefDashboard.jsx",
  "src/pages/chef/MyRecipes.jsx",
  "src/pages/chef/ChefSettings.jsx",
  "src/pages/chef/ChefProfilePage.jsx",
  "src/pages/chef/Categories.jsx",
  "src/pages/chef/AddRecipe.jsx",
  "src/pages/AdminDashboard.jsx",
  "src/pages/admin/ManageUsers.jsx",
  "src/pages/admin/ManageRecipes.jsx",
  "src/pages/admin/ManageChefs.jsx",
  "src/pages/admin/AdminSettings.jsx"
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');

  // Add Home to lucide-react imports if not already there
  if (!content.includes('Home,') && !content.includes('Home }') && !content.includes('Home\n')) {
    content = content.replace(/import\s+\{([^}]+)\}\s+from\s+['"]lucide-react['"];?/s, (match, imports) => {
      return `import { Home, ${imports.trim()} } from 'lucide-react';`;
    });
  }

  // Add Home to sidebarItems if not already there
  if (!content.includes("label: 'Home'")) {
    content = content.replace(/const sidebarItems = \[/, "const sidebarItems = [\n  { icon: Home, label: 'Home', href: '/', active: false },");
  }

  // Add Home to mobileNavItems if not already there
  if (!content.includes("label: 'Home', href: '/'") && content.includes("const mobileNavItems = [")) {
    content = content.replace(/const mobileNavItems = \[/, "const mobileNavItems = [\n  { icon: Home, label: 'Home', href: '/' },");
  }

  fs.writeFileSync(file, content);
}
console.log("Done updating sidebars.");
