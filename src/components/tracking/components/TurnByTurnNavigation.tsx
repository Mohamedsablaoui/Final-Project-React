import React from 'react';
import type { RouteResponse, RouteStep } from '../../../services/routing';

interface TurnByTurnNavigationProps {
  route: RouteResponse | null;
}

const TurnByTurnNavigation: React.FC<TurnByTurnNavigationProps> = ({ route }) => {
  if (!route) return null;
  const steps: RouteStep[] = route.steps || [];

  return (
    <div className="mt-3 bg-white/70 backdrop-blur rounded-lg p-3 shadow text-sm max-h-48 overflow-y-auto">
      <div className="font-semibold mb-2 text-gray-800">Turn-by-turn</div>
      <ol className="list-decimal ml-5 space-y-1 text-gray-700">
        {steps.map((step, idx) => (
          <li key={idx}>
            {step.instruction}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default TurnByTurnNavigation;