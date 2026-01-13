import { useState } from 'react';

const initialList = [
  { id: 0, title: 'Big Bellies', seen: false },
  { id: 1, title: 'Lunar Landscape', seen: false },
  { id: 2, title: 'Terracotta Army', seen: true },
];

export default function BucketList() {
  const [myList, setMyList] = useState(initialList);
  const [yourList, setYourList] = useState(initialList);
  function handleToggleMyList(id, newSeen) {
    setMyList(prevList =>
      prevList.map(artwork =>{
        artwork.id === id ? { ...artwork, seen: newSeen } : artwork
      }
        
      )
    );
  }
  function handleToggleYourList(id, newSeen) {
    setYourList(prevList =>
      prevList.map(artwork =>
        artwork.id === id ? { ...artwork, seen: newSeen } : artwork
      )
    );
  }
  function ItemList({ artworks, onToggle }) {
    return (
      <ul>
        {artworks.map(artwork => (
          <li key={artwork.id}>
            <label>
              <input
                type="checkbox"
                checked={artwork.seen}
                onChange={e => {
                  onToggle(
                    artwork.id,
                    e.target.checked
                  );
                }}
              />
              {artwork.title}
            </label>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      <h1>艺术愿望清单</h1>
      <h2>我想看的艺术清单：</h2>
      <ItemList
        artworks={myList}
        onToggle={handleToggleMyList} />
          <ItemList
        artworks={yourList}
        onToggle={handleToggleYourList} />
      <h2>你想看的艺术清单：</h2>

    </>
  );
}