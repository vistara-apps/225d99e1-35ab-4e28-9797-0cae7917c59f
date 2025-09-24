import { AppShell } from '../components/AppShell';
import { SampleDiscovery } from '../components/SampleDiscovery';
import { RecipePanel } from '../components/RecipePanel';

export default function HomePage() {
  return (
    <AppShell>
      <div className="flex flex-col lg:flex-row gap-6 h-full">
        {/* Main Content */}
        <div className="flex-1">
          <SampleDiscovery />
        </div>
        
        {/* Side Panel */}
        <div className="lg:w-80">
          <RecipePanel />
        </div>
      </div>
    </AppShell>
  );
}
