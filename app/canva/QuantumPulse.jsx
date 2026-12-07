"use client";

import React, { Children, cloneElement, isValidElement } from "react";
import { Outlines, useGLTF } from "@react-three/drei";

function BoardPart({ selected, children, ...props }) {
  return (
    <group {...props}>
      {Children.map(children, (child) =>
        selected && isValidElement(child) && child.type === "mesh"
          ? cloneElement(
              child,
              undefined,
              <Outlines color="#67e8f9" thickness={2.5} toneMapped={false} />,
            )
          : child,
      )}
    </group>
  );
}

export function QuantumPulse({ onSelect, selection, ...props }) {
  const { nodes, materials } = useGLTF("/quantum-pulse.glb");
  const partProps = (categoryId, modality) => ({
    selected:
      selection?.categoryId === categoryId &&
      (selection.modality || undefined) === modality,
    onClick: onSelect
      ? (event) => {
          event.stopPropagation();
          onSelect({ categoryId, modality });
        }
      : undefined,
  });

  return (
    <group {...props} dispose={null}>
      <group>
        <group name="Quantum_Pulse">
          <BoardPart
            name="cryogenics-cooling"
            position={[-3.1, 0, -2.35]}
            {...partProps("cryogenics-cooling")}
          >
            <mesh
              name="cryogenics-cooling_1"
              geometry={nodes["cryogenics-cooling_1"].geometry}
              material={materials["Anodized black"]}
            />
            <mesh
              name="cryogenics-cooling_2"
              geometry={nodes["cryogenics-cooling_2"].geometry}
              material={materials["Lime light"]}
            />
            <mesh
              name="cryogenics-cooling_3"
              geometry={nodes["cryogenics-cooling_3"].geometry}
              material={materials.Graphite}
            />
            <mesh
              name="cryogenics-cooling_4"
              geometry={nodes["cryogenics-cooling_4"].geometry}
              material={materials["Brushed aluminium"]}
            />
            <mesh
              name="cryogenics-cooling_5"
              geometry={nodes["cryogenics-cooling_5"].geometry}
              material={materials.Brass}
            />
          </BoardPart>
          <BoardPart
            name="cloud-hpc"
            position={[0, 0, -2.66]}
            {...partProps("cloud-hpc")}
          >
            <mesh
              name="cloud-hpc_1"
              geometry={nodes["cloud-hpc_1"].geometry}
              material={materials["Anodized black"]}
            />
            <mesh
              name="cloud-hpc_2"
              geometry={nodes["cloud-hpc_2"].geometry}
              material={materials["Lime light"]}
            />
            <mesh
              name="cloud-hpc_3"
              geometry={nodes["cloud-hpc_3"].geometry}
              material={materials.Graphite}
            />
            <mesh
              name="cloud-hpc_4"
              geometry={nodes["cloud-hpc_4"].geometry}
              material={materials["Brushed aluminium"]}
            />
            <mesh
              name="cloud-hpc_5"
              geometry={nodes["cloud-hpc_5"].geometry}
              material={materials.Brass}
            />
          </BoardPart>
          <BoardPart
            name="photonics-optics"
            position={[3.1, 0, -2.35]}
            {...partProps("photonics-optics")}
          >
            <mesh
              name="photonics-optics_1"
              geometry={nodes["photonics-optics_1"].geometry}
              material={materials["Anodized black"]}
            />
            <mesh
              name="photonics-optics_2"
              geometry={nodes["photonics-optics_2"].geometry}
              material={materials["Lime light"]}
            />
            <mesh
              name="photonics-optics_3"
              geometry={nodes["photonics-optics_3"].geometry}
              material={materials.Graphite}
            />
            <mesh
              name="photonics-optics_4"
              geometry={nodes["photonics-optics_4"].geometry}
              material={materials["Brushed aluminium"]}
            />
            <mesh
              name="photonics-optics_5"
              geometry={nodes["photonics-optics_5"].geometry}
              material={materials["Smoked optical glass"]}
            />
          </BoardPart>
          <BoardPart name="core-hardware" {...partProps("core-hardware")}>
            <mesh
              name="core-hardware_1"
              geometry={nodes["core-hardware_1"].geometry}
              material={materials["Anodized black"]}
            />
            <mesh
              name="core-hardware_2"
              geometry={nodes["core-hardware_2"].geometry}
              material={materials["Lime light"]}
            />
            <mesh
              name="core-hardware_3"
              geometry={nodes["core-hardware_3"].geometry}
              material={materials.Graphite}
            />
            <BoardPart
              name="superconducting"
              position={[-1.17, 0.193, -0.5]}
              {...partProps("core-hardware", "Superconducting")}
            >
              <mesh
                name="superconducting_1"
                geometry={nodes.superconducting_1.geometry}
                material={materials["Anodized black"]}
              />
              <mesh
                name="superconducting_2"
                geometry={nodes.superconducting_2.geometry}
                material={materials.Brass}
              />
              <mesh
                name="superconducting_3"
                geometry={nodes.superconducting_3.geometry}
                material={materials.Graphite}
              />
              <mesh
                name="superconducting_4"
                geometry={nodes.superconducting_4.geometry}
                material={materials["Silicon die"]}
              />
            </BoardPart>
            <BoardPart
              name="trapped-ion"
              position={[0, 0.193, -0.5]}
              {...partProps("core-hardware", "Trapped-Ion")}
            >
              <mesh
                name="trapped-ion_1"
                geometry={nodes["trapped-ion_1"].geometry}
                material={materials["Brushed aluminium"]}
              />
              <mesh
                name="trapped-ion_2"
                geometry={nodes["trapped-ion_2"].geometry}
                material={materials.Brass}
              />
              <mesh
                name="trapped-ion_3"
                geometry={nodes["trapped-ion_3"].geometry}
                material={materials["Smoked optical glass"]}
              />
            </BoardPart>
            <BoardPart
              name="neutral-atom"
              position={[1.17, 0.193, -0.5]}
              {...partProps("core-hardware", "Neutral Atom")}
            >
              <mesh
                name="neutral-atom_1"
                geometry={nodes["neutral-atom_1"].geometry}
                material={materials["Smoked optical glass"]}
              />
              <mesh
                name="neutral-atom_2"
                geometry={nodes["neutral-atom_2"].geometry}
                material={materials["Brushed aluminium"]}
              />
              <mesh
                name="neutral-atom_3"
                geometry={nodes["neutral-atom_3"].geometry}
                material={materials.Brass}
              />
            </BoardPart>
            <BoardPart
              name="photonic"
              position={[-1.17, 0.193, 0.49]}
              {...partProps("core-hardware", "Photonic")}
            >
              <mesh
                name="photonic_1"
                geometry={nodes.photonic_1.geometry}
                material={materials["Brushed aluminium"]}
              />
              <mesh
                name="photonic_2"
                geometry={nodes.photonic_2.geometry}
                material={materials["Smoked optical glass"]}
              />
              <mesh
                name="photonic_3"
                geometry={nodes.photonic_3.geometry}
                material={materials.Brass}
              />
            </BoardPart>
            <BoardPart
              name="silicon-spin"
              position={[0, 0.193, 0.49]}
              {...partProps("core-hardware", "Silicon Spin")}
            >
              <mesh
                name="silicon-spin_1"
                geometry={nodes["silicon-spin_1"].geometry}
                material={materials["Anodized black"]}
              />
              <mesh
                name="silicon-spin_2"
                geometry={nodes["silicon-spin_2"].geometry}
                material={materials.Brass}
              />
              <mesh
                name="silicon-spin_3"
                geometry={nodes["silicon-spin_3"].geometry}
                material={materials.Graphite}
              />
              <mesh
                name="silicon-spin_4"
                geometry={nodes["silicon-spin_4"].geometry}
                material={materials["Silicon die"]}
              />
              <mesh
                name="silicon-spin_5"
                geometry={nodes["silicon-spin_5"].geometry}
                material={materials["Brushed aluminium"]}
              />
            </BoardPart>
            <BoardPart
              name="quantum-annealing"
              position={[1.17, 0.193, 0.49]}
              {...partProps("core-hardware", "Quantum Annealing")}
            >
              <mesh
                name="quantum-annealing_1"
                geometry={nodes["quantum-annealing_1"].geometry}
                material={materials["Anodized black"]}
              />
              <mesh
                name="quantum-annealing_2"
                geometry={nodes["quantum-annealing_2"].geometry}
                material={materials.Brass}
              />
              <mesh
                name="quantum-annealing_3"
                geometry={nodes["quantum-annealing_3"].geometry}
                material={materials.Graphite}
              />
              <mesh
                name="quantum-annealing_4"
                geometry={nodes["quantum-annealing_4"].geometry}
                material={materials["Silicon die"]}
              />
            </BoardPart>
          </BoardPart>
          <BoardPart
            name="software-applications"
            position={[-3.1, 0, 2.24]}
            {...partProps("software-applications")}
          >
            <mesh
              name="software-applications_1"
              geometry={nodes["software-applications_1"].geometry}
              material={materials["Anodized black"]}
            />
            <mesh
              name="software-applications_2"
              geometry={nodes["software-applications_2"].geometry}
              material={materials["Lime light"]}
            />
            <mesh
              name="software-applications_3"
              geometry={nodes["software-applications_3"].geometry}
              material={materials.Graphite}
            />
            <mesh
              name="software-applications_4"
              geometry={nodes["software-applications_4"].geometry}
              material={materials["Brushed aluminium"]}
            />
            <mesh
              name="software-applications_5"
              geometry={nodes["software-applications_5"].geometry}
              material={materials["Smoked optical glass"]}
            />
            <mesh
              name="software-applications_6"
              geometry={nodes["software-applications_6"].geometry}
              material={materials["Screen traces"]}
            />
          </BoardPart>
          <BoardPart
            name="enabling-infrastructure"
            position={[0, 0, 2.42]}
            {...partProps("enabling-infrastructure")}
          >
            <mesh
              name="enabling-infrastructure_1"
              geometry={nodes["enabling-infrastructure_1"].geometry}
              material={materials["Anodized black"]}
            />
            <mesh
              name="enabling-infrastructure_2"
              geometry={nodes["enabling-infrastructure_2"].geometry}
              material={materials["Lime light"]}
            />
            <mesh
              name="enabling-infrastructure_3"
              geometry={nodes["enabling-infrastructure_3"].geometry}
              material={materials.Graphite}
            />
            <mesh
              name="enabling-infrastructure_4"
              geometry={nodes["enabling-infrastructure_4"].geometry}
              material={materials["Brushed aluminium"]}
            />
            <mesh
              name="enabling-infrastructure_5"
              geometry={nodes["enabling-infrastructure_5"].geometry}
              material={materials.Brass}
            />
            <mesh
              name="enabling-infrastructure_6"
              geometry={nodes["enabling-infrastructure_6"].geometry}
              material={materials["Smoked optical glass"]}
            />
            <mesh
              name="enabling-infrastructure_7"
              geometry={nodes["enabling-infrastructure_7"].geometry}
              material={materials["Silicon die"]}
            />
          </BoardPart>
          <BoardPart
            name="security-networking"
            position={[3.1, 0, 2.24]}
            {...partProps("security-networking")}
          >
            <mesh
              name="security-networking_1"
              geometry={nodes["security-networking_1"].geometry}
              material={materials["Anodized black"]}
            />
            <mesh
              name="security-networking_2"
              geometry={nodes["security-networking_2"].geometry}
              material={materials["Lime light"]}
            />
            <mesh
              name="security-networking_3"
              geometry={nodes["security-networking_3"].geometry}
              material={materials.Graphite}
            />
            <mesh
              name="security-networking_4"
              geometry={nodes["security-networking_4"].geometry}
              material={materials["Brushed aluminium"]}
            />
            <mesh
              name="security-networking_5"
              geometry={nodes["security-networking_5"].geometry}
              material={materials.Brass}
            />
          </BoardPart>
          <group name="Signal_routes">
            <mesh
              name="Signal_routes_1"
              geometry={nodes.Signal_routes_1.geometry}
              material={materials["Anodized black"]}
            />
            <mesh
              name="Signal_routes_2"
              geometry={nodes.Signal_routes_2.geometry}
              material={materials["Lime light"]}
            />
          </group>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/quantum-pulse.glb");
