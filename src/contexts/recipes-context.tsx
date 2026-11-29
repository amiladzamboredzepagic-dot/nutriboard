import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
} from 'react';

import type { RecipeLoadStatus } from '@/hooks/use-recipe-actions';
import type { Recipe } from '@/types';
import { loadRecipes } from '@/utils/recipes';

type RecipesContextValue = {
  recipes: Recipe[];
  setRecipes: Dispatch<SetStateAction<Recipe[]>>;
  status: RecipeLoadStatus;
  setStatus: Dispatch<SetStateAction<RecipeLoadStatus>>;
  retry: () => void;
};

const RecipesContext = createContext<RecipesContextValue | null>(null);

export function RecipesProvider({ children }: PropsWithChildren) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [status, setStatus] = useState<RecipeLoadStatus>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    void loadRecipes().then((result) => {
      if (ignore) return;

      if (result.status === 'ready') {
        setRecipes(result.recipes);
      }
      setStatus(result.status);
    });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const retry = () => {
    setStatus('loading');
    setAttempt((currentAttempt) => currentAttempt + 1);
  };

  return (
    <RecipesContext.Provider value={{ recipes, setRecipes, status, setStatus, retry }}>
      {children}
    </RecipesContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipesContext);

  if (!context) {
    throw new Error('useRecipes must be used within a RecipesProvider');
  }

  return context;
}
