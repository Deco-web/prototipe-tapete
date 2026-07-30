import { CollectionForm } from "../collection-form";
import { createCollection } from "../actions";

export default function NewCollectionPage() {
  return (
    <div>
      <h1 className="font-display text-3xl">Nova coleção</h1>
      <CollectionForm action={createCollection} />
    </div>
  );
}
